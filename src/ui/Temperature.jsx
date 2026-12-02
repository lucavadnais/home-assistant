// A room's temperature ({ current, target, mode } from ha/devices.js areaTemperatures): what it is,
// then, when the room has an air conditioner or thermostat, what it is set to, coloured by its
// mode (warm while heating, blue while cooling, grey while off). Once the target is reached, only
// the target shows.
export const MODES = {
  heat: 'Chauffage',
  cool: 'Climatisation',
  heat_cool: 'Auto',
  auto: 'Auto',
  dry: 'Déshumidification',
  fan_only: 'Ventilation',
  off: 'Arrêt',
}

const degrees = (t) => `${t.toLocaleString('fr-CA', { maximumFractionDigits: 1 })}°`

// While the climate runs: a flame when heating, a snowflake when cooling (nothing when off).
function ModeIcon({ mode }) {
  const path = {
    heat: 'M12 2c1 3.5 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2.2 1-3.8 2.3-5 .2 1.6 1 2.7 2.2 3.2C11 8 11.2 5 12 2z',
    cool: 'M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9 4l3 2.5L15 4M9 20l3-2.5 3 2.5M3.5 10.3l3.8.7-1.3 3.6M20.5 13.7l-3.8-.7 1.3-3.6M3.5 13.7l3.8-.7-1.3-3.6M20.5 10.3l-3.8.7 1.3 3.6',
  }[mode]
  if (!path) return null
  return (
    // The flame sits high in its 24×24 box (y 2–17.5): the view box is shifted to centre it.
    <svg className={`temp-icon mode-${mode}`} viewBox={mode === 'heat' ? '0 -2.25 24 24' : '0 0 24 24'} width="12" height="12" aria-hidden="true"
      fill={mode === 'heat' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={mode === 'heat' ? 0 : 1.8}
      strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  )
}

// Whether a running climate has brought the room to its target: at or past it in the direction
// it works (heating: up to it, cooling: down to it), within half a degree otherwise.
function reached({ current, target, mode }) {
  if (current == null || target == null || mode == null || mode === 'off') return false
  if (mode === 'heat') return current >= target
  if (mode === 'cool') return current <= target
  return Math.abs(current - target) < 0.5
}

export default function Temperature({ value }) {
  const { current, target, mode } = value
  const label = MODES[mode] ?? mode
  const title = mode ? `${label}${target != null ? ` · consigne ${degrees(target)}` : ''}` : undefined
  // Target reached: one figure is enough
  if (reached(value)) {
    return (
      <span className="temp" title={`${title} · atteinte`}>
        <ModeIcon mode={mode} />
        <span className="temp-current">{degrees(target)}</span>
      </span>
    )
  }
  return (
    <span className="temp" title={title}>
      <ModeIcon mode={mode} />
      {current != null && <span className="temp-current">{degrees(current)}</span>}
      {target != null && (
        <span className={`temp-target mode-${mode}`} aria-label={title}>
          <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          {degrees(target)}
          {mode === 'off' && <span className="temp-off">arrêt</span>}
        </span>
      )}
    </span>
  )
}

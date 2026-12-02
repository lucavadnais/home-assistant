// A room's temperature ({ current, target, mode } from ha/devices.js areaTemperatures): what it is,
// then, when the room has an air conditioner or thermostat, what it is set to, coloured by its
// mode (warm while heating, blue while cooling, grey while off). Once the target is reached, only
// the target shows.
const MODES = {
  heat: 'Chauffage',
  cool: 'Climatisation',
  heat_cool: 'Auto',
  auto: 'Auto',
  dry: 'Déshumidification',
  fan_only: 'Ventilation',
  off: 'Arrêt',
}

const degrees = (t) => `${t.toLocaleString('fr-CA', { maximumFractionDigits: 1 })}°`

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
        <span className="temp-current">{degrees(target)}</span>
      </span>
    )
  }
  return (
    <span className="temp" title={title}>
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

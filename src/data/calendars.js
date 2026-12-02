// What the agenda shows comes from agenda.json at the project root, kept out of git like
// .env.local (copy agenda.example.json to start). Without it, the agenda stays hidden.
//
//   calendars  Google calendars, through Home Assistant's Google Calendar integration:
//              [{ entity: 'calendar.x', name, color }]; `color` tags their events in the list.
//   taskLists  Google Tasks lists, through Home Assistant's Google Tasks integration (todo.* entities).
//              Tasks with a due date show up on that day; overdue ones stay on today.
//   days       how far ahead the agenda looks (14 by default)
const config = Object.values(import.meta.glob('../../agenda.json', { eager: true, import: 'default' }))[0] ?? {}

export const CALENDARS = config.calendars ?? []
export const TASK_LISTS = config.taskLists ?? []
export const AGENDA_DAYS = config.days ?? 14

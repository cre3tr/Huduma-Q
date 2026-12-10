// Dates for slot lookups are Nairobi calendar dates (EAT, UTC+3, no DST).
// toISOString() gives the UTC date, which is still yesterday from 00:00 to
// 02:59 EAT, so it must not be used to work out "today".
const NAIROBI = 'Africa/Nairobi'

// YYYY-MM-DD for today in Nairobi, plus offsetDays.
export function nairobiDate(offsetDays = 0) {
  const d = new Date(Date.now() + offsetDays * 86400000)
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: NAIROBI, year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(d)
}

// A slot's start as an instant, reading date and HH:MM as Nairobi time
// whatever the device's own time zone is.
export function nairobiSlotTime(date, time) {
  return new Date(`${date}T${time}+03:00`)
}

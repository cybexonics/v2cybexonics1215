const clock = (timeZone: string) => new Intl.DateTimeFormat("en-GB", {
  timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
})
const london = clock("Europe/London")
const india = clock("Asia/Kolkata")

export function currentClocks() {
  const now = new Date()
  const ukTime = london.format(now)
  const indiaTime = india.format(now)
  return { ukTime, indiaTime, ukHour: Number(ukTime.slice(0, 2)), indiaHour: Number(indiaTime.slice(0, 2)) }
}

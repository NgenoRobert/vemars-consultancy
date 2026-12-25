export function appointmentDays(now = Date.now()) {
  const dates: string[] = [];
  for (let day = 1; day <= 30; day++) {
    const date = new Date(now + 3 * 3600000 + day * 86400000);
    if (date.getUTCDay() !== 0) dates.push(date.toISOString().slice(0,10));
  }
  return dates;
}

export function appointmentTimes(day: string, now = Date.now()) {
  if (!appointmentDays(now).includes(day)) return [];
  return Array.from({length:new Date(day).getUTCDay() === 6 ? 8 : 18}, (_,i) =>
    String(8 + Math.floor(i/2)).padStart(2,"0") + (i%2 ? ":30" : ":00"));
}

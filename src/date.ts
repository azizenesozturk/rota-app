// Tarihi cihazın yerel gününe göre YYYY-MM-DD yazar.
// toISOString() UTC'ye çevirdiği için Türkiye'de bir önceki günü verebilir.
export function toDateStr(d: Date) {
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// Bugünden n gün sonrası; 0 bugündür.
export function daysFromToday(n: number) {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + n)
  return toDateStr(d)
}

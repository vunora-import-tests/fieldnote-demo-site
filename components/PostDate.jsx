export default function PostDate({ date }) {
  const day = new Date(date)
  if (Number.isNaN(day.getTime())) return null
  return (
    <time dateTime={day.toISOString().slice(0, 10)}>
      {day.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
    </time>
  )
}

function Forcast({ forecastday, unit }) {
  const formatDay = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', { weekday: 'long' })
  }

  return (
    <div className="forcast">
      <h3>5-Day Forecast</h3>
      {forecastday?.map((d) => {
        const noon = d.hour?.find((h) => h.time.endsWith(' 12:00'))
        const temp = unit === 'C' ? noon?.temp_c : noon?.temp_f
        return (
          <p key={d.date}>
            {formatDay(d.date)}: {Math.round(temp)}°{unit} — {noon?.condition?.text}
          </p>
        )
      })}
    </div>
  )
}
export default Forcast

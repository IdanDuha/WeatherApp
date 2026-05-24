function CurrentWeather({ city, temp, condition, icon, unit }) {
  const displayTemp = unit === 'C' ? Math.round((temp - 32) * 5 / 9) : Math.round(temp)

  return (
    <div className="current-weather">
      <h2>{city}</h2>
      {icon && <img src={`https:${icon}`} alt={condition} />}
      <p>Temperature: {displayTemp}°{unit}</p>
      <p>Condition: {condition}</p>
    </div>
  )
}
export default CurrentWeather
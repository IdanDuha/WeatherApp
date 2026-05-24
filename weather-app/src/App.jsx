import './App.css'
import { useState, useEffect } from 'react'
import Header from './Header'
import SearchBar from './Components/SearchBar'
import CurrentWeather from './Components/CurrentWeather'
import Forcast from './Components/Forcast'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

function App() {
  const [city, setCity] = useState('Tel Aviv')
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [unit, setUnit] = useState('F')

  useEffect(() => {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(city)}&days=5`
    fetch(url)
      .then(res => res.json())
      .then(json => {
        if (json.error) {
          setError(json.error.message)
          setData(null)
        } else {
          setData(json)
          setError(null)
        }
      })
      .catch(err => setError(err.message))
  }, [city])

  const toggleUnit = () => {
    setUnit(unit === 'F' ? 'C' : 'F')
  }

  return (
    <>
      <Header />
      <SearchBar city={city} setCity={setCity} />
      <button onClick={toggleUnit}>Switch to °{unit === 'F' ? 'C' : 'F'}</button>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      <CurrentWeather
        city={data?.location?.name}
        temp={data?.current?.temp_f}
        condition={data?.current?.condition?.text}
        icon={data?.current?.condition?.icon}
        unit={unit}
      />
      <Forcast forecastday={data?.forecast?.forecastday} unit={unit} />
    </>
  )
}

export default App
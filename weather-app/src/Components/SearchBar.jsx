import { useState } from 'react'

function SearchBar({ city, setCity }) {
  const [input, setInput] = useState(city)

  function handleSearch() {
    setCity(input)
  }

  function handleChange(event) {
    setInput(event.target.value)
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search for a city"
        value={input}
        onChange={handleChange}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  )
}
export default SearchBar
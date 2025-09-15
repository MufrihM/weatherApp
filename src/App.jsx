import { useState } from "react"
import Weather from "./Weather"

export default function App() {
  const [city, setCity] = useState("")
  const [search, setSearch] = useState("Mataram")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (city.trim() !== "") {
      setSearch(city)
      setCity("")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-700 to-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-8">🌤️ Weather App</h1>

      {/* Search bar */}
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md mb-8 shadow-lg"
      >
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Cari kota..."
          className="flex-1 px-4 py-2 rounded-l-lg text-gray-900 focus:outline-none"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-r-lg transition"
        >
          Cari
        </button>
      </form>

      {/* Weather info */}
      <Weather city={search} />
    </div>
  )
}

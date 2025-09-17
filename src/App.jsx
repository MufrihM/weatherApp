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
    <div className="min-h-screen bg-gradient-to-br from-sky-300 via-sky-400 to-sky-500 text-gray-900 flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-8 drop-shadow-lg text-white">🌤️ Weather App</h1>

      {/* Search bar */}
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md mb-8"
      >
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Cari kota..."
          className="flex-1 px-4 py-2 rounded-lg border shadow-lg border-sky-200 text-gray-900 focus:outline-none focus:ring-sky-300 w-64"
        />
        <button
          type="submit"
          className="ml-2 px-4 py-2 text-white font-semibold rounded-lg shadow-lg bg-sky-600 hover:bg-sky-500 transition"
        >
          Cari
        </button>
      </form>

      {/* Weather info */}
      <Weather city={search} />
    </div>
  )
}

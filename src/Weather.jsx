import { useEffect, useState } from "react"

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

export default function Weather({ city }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!city) return

    const fetchWeather = async () => {
      setLoading(true)
      setError("")
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=id`
        )
        if (!res.ok) throw new Error("Kota tidak ditemukan")
        const json = await res.json()
        setData(json)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [city])

  if (loading) return <p className="text-lg text-white">⏳ Memuat data...</p>
  if (error) return <p className="text-red-400 font-semibold">❌ {error}</p>
  if (!data) return null

  return (
    <div className="bg-white/30 backdrop-blur-lg p-6 rounded-2xl shadow-lg w-80 max-w-md text-center border border-white/40">
      <h2 className="text-2xl font-bold mb-2">
        {data.name}, {data.sys.country}
      </h2>
      <p className="text-5xl font-extrabold text-sky-800 mb-4">{Math.round(data.main.temp)}°C</p>
      <p className="capitalize text-lg text-gray-700 mb-4">{data.weather[0].description}</p>
      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt="icon cuaca"
        className="mx-auto mb-4"
      />

      <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
        <div className="bg-white/20 p-3 rounded-lg">
          💧 Kelembapan <br />
          <span className="font-bold">{data.main.humidity}%</span>
        </div>
        <div className="bg-white/20 p-3 rounded-lg">
          🌬️ Angin <br />
          <span className="font-bold">{data.wind.speed} m/s</span>
        </div>
      </div>
    </div>
  )
}

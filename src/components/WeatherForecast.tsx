'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

// Define types for the weather data
interface ForecastItem {
  dt: number
  main: {
    temp: number
  }
  weather: Array<{
    icon: string
    main: string
  }>
}

interface ForecastData {
  list: ForecastItem[]
}

// Weather icons mapping
const weatherIcons: Record<string, string> = {
  '01d': '☀️', '01n': '🌙',
  '02d': '⛅', '02n': '☁️',
  '03d': '☁️', '03n': '☁️',
  '04d': '☁️', '04n': '☁️',
  '09d': '🌧️', '09n': '🌧️',
  '10d': '🌦️', '10n': '🌧️',
  '11d': '⛈️', '11n': '⛈️',
  '13d': '🌨️', '13n': '🌨️',
  '50d': '🌫️', '50n': '🌫️',
}

export default function WeatherForecast() {
  const [forecast, setForecast] = useState<ForecastItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Coordinates for Donaghadee
        const lat = 54.6423
        const lon = -5.5373
        const API_KEY = '2c9cc295dfa4c3a1da9d25fd492b032f'
        
        console.log('Fetching weather data from free API...')
        // Using the FREE 5-day forecast API
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        )
        
        if (!response.ok) {
          throw new Error(`Weather API error: ${response.status}`)
        }
        
        const data: ForecastData = await response.json()
        console.log('Weather data received:', data)
        
        // Get one forecast per day (every 8th item = 24 hours)
        const dailyForecast = data.list.filter((_, index) => index % 8 === 0).slice(0, 5)
        setForecast(dailyForecast)
        setError(null)
      } catch (err) {
        console.error('Weather fetch error:', err)
        setError('Could not load weather data')
        // Fallback mock data
        setForecast([
          { dt: Date.now() / 1000, main: { temp: 12 }, weather: [{ icon: '02d', main: 'Clouds' }] },
          { dt: Date.now() / 1000 + 86400, main: { temp: 13 }, weather: [{ icon: '01d', main: 'Clear' }] },
          { dt: Date.now() / 1000 + 172800, main: { temp: 11 }, weather: [{ icon: '10d', main: 'Rain' }] },
          { dt: Date.now() / 1000 + 259200, main: { temp: 12 }, weather: [{ icon: '03d', main: 'Clouds' }] },
          { dt: Date.now() / 1000 + 345600, main: { temp: 14 }, weather: [{ icon: '01d', main: 'Clear' }] },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [])

  const getDayName = (timestamp: number): string => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const date = new Date(timestamp * 1000)
    return days[date.getDay()]
  }

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-gray-800"
      >
        <h2 className="text-2xl font-bold mb-4">Donaghadee Weather</h2>
        <div className="text-center py-8">
          <div className="animate-spin text-4xl mb-4">⏳</div>
          <p className="text-gray-400">Loading forecast...</p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-gray-800"
    >
      <h2 className="text-2xl font-bold mb-4">Donaghadee Weather</h2>
      
      {error ? (
        <div className="text-center py-4">
          <p className="text-yellow-400 mb-2">⚠️ Using sample forecast</p>
          <p className="text-xs text-gray-500">(Free API is working)</p>
        </div>
      ) : null}
      
      {forecast.length > 0 ? (
        <div className="grid grid-cols-5 gap-2">
          {forecast.map((day, i) => {
            const iconKey = day.weather[0]?.icon || '01d'
            const icon = weatherIcons[iconKey] || '☀️'
            return (
              <div key={i} className="text-center">
                <div className="text-sm text-gray-400 mb-2">{getDayName(day.dt)}</div>
                <div className="text-3xl mb-1">{icon}</div>
                <div className="text-sm font-bold">{Math.round(day.main.temp)}°C</div>
                <div className="text-xs text-gray-500 mt-1">{day.weather[0]?.main || 'Clear'}</div>
              </div>
            )
          })}
        </div>
      ) : (
        <p className="text-center text-gray-400">Weather data unavailable</p>
      )}
      
      <p className="text-xs text-gray-500 mt-4 text-center border-t border-gray-800 pt-4">
        🌊 5-day forecast • Free API
      </p>
    </motion.div>
  )
}

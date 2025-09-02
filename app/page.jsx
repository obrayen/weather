"use client"

import { useState, useEffect } from "react"
import { useFetch } from "../hooks/useFetch"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { useToggle } from "../hooks/useToggle"
import { useWindowSize } from "../hooks/useWindowSize"
import { WeatherDisplay } from "../components/WeatherDisplay"
import { SearchBar } from "../components/SearchBar"

export default function WeatherApp() {
  const [lastSearchedCity, setLastSearchedCity] = useLocalStorage("lastSearchedCity", "")
  const [currentCity, setCurrentCity] = useState(lastSearchedCity)
  const [isCelsius, toggleUnit] = useToggle(true)
  const { isMobile, isTablet } = useWindowSize()

  const apiUrl = currentCity ? `/api/weather?city=${encodeURIComponent(currentCity)}` : null

  const { data: weatherData, loading, error } = useFetch(apiUrl)

  const handleSearch = (city) => {
    setCurrentCity(city)
    setLastSearchedCity(city)
  }

  // Load last searched city on mount
  useEffect(() => {
    if (lastSearchedCity && !currentCity) {
      setCurrentCity(lastSearchedCity)
    }
  }, [lastSearchedCity, currentCity])

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 p-4 ${
        isMobile ? "px-2" : "px-4"
      }`}
    >
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <h1 className={`font-bold text-white mb-2 ${isMobile ? "text-3xl" : "text-5xl"}`}>Weather App</h1>
          <p className={`text-blue-100 ${isMobile ? "text-sm" : "text-lg"}`}>
            Get current weather information for any city
          </p>
        </div>

        <div className={`flex flex-col items-center gap-6 ${isMobile ? "gap-4" : "gap-6"}`}>
          <SearchBar onSearch={handleSearch} defaultValue={currentCity} />

          <WeatherDisplay
            weatherData={weatherData}
            isCelsius={isCelsius}
            onToggleUnit={toggleUnit}
            loading={loading}
            error={error}
            isMobile={isMobile}
          />
        </div>

        <div className="mt-8 p-4 bg-blue-100 border border-blue-300 rounded-lg text-blue-800 text-center">
          <p className="font-medium">Setup Instructions</p>
          <p className="text-sm">
            To use real weather data, get a free API key from{" "}
            <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" className="underline">
              OpenWeatherMap
            </a>{" "}
            and add it as OPENWEATHER_API_KEY (without NEXT_PUBLIC_) in your environment variables.
          </p>
        </div>
      </div>
    </div>
  )
}

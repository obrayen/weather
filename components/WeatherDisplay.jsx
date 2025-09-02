"use client"

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"

export function WeatherDisplay({ weatherData, isCelsius, onToggleUnit, loading, error, isMobile }) {
  if (loading) {
    return (
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <div className="text-center">Loading weather data...</div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <div className="text-center text-red-500">Error: {error}</div>
        </CardContent>
      </Card>
    )
  }

  if (!weatherData) {
    return (
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <div className="text-center text-muted-foreground">Search for a city to see weather information</div>
        </CardContent>
      </Card>
    )
  }

  const { name, main, weather } = weatherData
  const temperature = isCelsius ? Math.round(main.temp - 273.15) : Math.round(((main.temp - 273.15) * 9) / 5 + 32)

  const feelsLike = isCelsius
    ? Math.round(main.feels_like - 273.15)
    : Math.round(((main.feels_like - 273.15) * 9) / 5 + 32)

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className={isMobile ? "text-xl" : "text-2xl"}>{name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className={`font-bold ${isMobile ? "text-4xl" : "text-6xl"}`}>
            {temperature}°{isCelsius ? "C" : "F"}
          </div>
          <div className="text-sm text-muted-foreground">
            Feels like {feelsLike}°{isCelsius ? "C" : "F"}
          </div>
        </div>

        <div className="text-center">
          <div className="text-lg font-medium capitalize">{weather[0].description}</div>
        </div>

        <div className={`grid ${isMobile ? "grid-cols-1 gap-2" : "grid-cols-2 gap-4"} text-sm`}>
          <div className="text-center">
            <div className="font-medium">Humidity</div>
            <div>{main.humidity}%</div>
          </div>
          <div className="text-center">
            <div className="font-medium">Pressure</div>
            <div>{main.pressure} hPa</div>
          </div>
        </div>

        <div className="flex justify-center pt-2">
          <Button variant="outline" onClick={onToggleUnit} size={isMobile ? "sm" : "default"}>
            Switch to °{isCelsius ? "F" : "C"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

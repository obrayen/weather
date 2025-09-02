import { NextResponse } from "next/server"

const API_KEY = process.env.OPENWEATHER_API_KEY
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const city = searchParams.get("city")

  if (!city) {
    return NextResponse.json({ error: "City parameter is required" }, { status: 400 })
  }

  if (!API_KEY || API_KEY === "demo_key") {
    // Return mock data for demo purposes
    return NextResponse.json({
      name: city,
      main: {
        temp: 295.15, // 22°C
        feels_like: 297.15, // 24°C
        humidity: 65,
        pressure: 1013,
      },
      weather: [
        {
          description: "partly cloudy",
        },
      ],
    })
  }

  try {
    const response = await fetch(`${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}`)

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json({ error: "City not found" }, { status: 404 })
      }
      throw new Error(`Weather API error: ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Weather API error:", error)
    return NextResponse.json({ error: "Failed to fetch weather data" }, { status: 500 })
  }
}

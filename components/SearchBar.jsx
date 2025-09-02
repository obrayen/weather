"use client"

import { useState } from "react"
import { Input } from "./ui/input"
import { Button } from "./ui/button"

export function SearchBar({ onSearch, defaultValue = "" }) {
  const [city, setCity] = useState(defaultValue)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (city.trim()) {
      onSearch(city.trim())
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-md">
      <Input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1"
      />
      <Button type="submit" disabled={!city.trim()}>
        Search
      </Button>
    </form>
  )
}

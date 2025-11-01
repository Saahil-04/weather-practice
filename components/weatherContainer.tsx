"use client"

import { Location, getLocation, Weather, getWeather } from "@/services/data"
import Search from "./search"
import { useState } from "react"
import City from "./city"
import WeatherCard from "./weatherCard"
import { OrbitProgress } from "react-loading-indicators"

export default function WeatherContainer() {

    const [locations, setLocations] = useState<Location[] | null>([])
    const [currentWeather, setCurrentWeather] = useState<Weather | null>(null)
    const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
    const [isLoading, setIsloading] = useState(false)
    const [error, setError] = useState(false)


    const handleSearch = async (city: string) => {
        setIsloading(true)
        setLocations([])
        setCurrentWeather(null)
        setError(false)
        try {
            const res = await getLocation(city)

            if (res == null || res.length == 0) {
                setError(true)

            } else {
                setLocations(res)
            }
        }
        catch (e) {
            setError(true)
            console.log("An unexpected Error Occured", e)
        }
        finally {
            setIsloading(false)
        }

    }

    const handleCitySelect = async (location: Location) => {
        setIsloading(true)
        setSelectedLocation(location)
        // setLocations([]) // Clear city list
        const weatherData = await getWeather(location.Key)
        if (weatherData && weatherData.length > 0) {
            setCurrentWeather(weatherData[0])
        }

        setIsloading(false)
    }

    const handleBack = () => {
        setCurrentWeather(null)
        setSelectedLocation(null)
    }

    return (
        <div>
            <Search onSearch={handleSearch} />
            <div className="mt-10 w-full max-w-2xl mx-auto">

                {error && (
                    <div className="flex justify-center items-center w-full" >
                        <div className="bg-red-400 text-rose-700 text-center p-4 rounded-lg">Try again with a proper City</div>
                    </div>
                )}

                {isLoading && (
                    <div className="text-center p-4 ">
                        <OrbitProgress variant="disc" color="#00b8db" size="medium" text="" textColor="" />
                    </div>
                )}
                {!isLoading && currentWeather && selectedLocation && (
                    <WeatherCard weather={currentWeather} onBack={handleBack} location={selectedLocation} />
                )}
                {!isLoading && !currentWeather && (
                    locations?.map((location) => (
                        <City key={location.Key} city={location} onCitySelect={handleCitySelect} />
                    ))
                )}
            </div>

        </div>
    )
}
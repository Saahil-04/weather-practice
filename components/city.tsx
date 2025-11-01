"use client"

import { Location } from "@/services/data"

type CityProps = {
    city: Location  ;
    onCitySelect: (location:Location) => void
}

export default function City({ city, onCitySelect }: CityProps) {

    const handleSelect = () => {
        onCitySelect(city)
    }

    return (
        <button 
            onClick={handleSelect}
            className="w-full flex justify-between items-center p-4 mb-2 bg-gray-800 rounded-lg hover:bg-gray-700 hover:cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors text-left"
        >
            <div className="flex flex-col">
                <h1 className="text-lg font-semibold">{city.EnglishName}</h1>
                <p className="text-sm text-gray-400">{city.Region.EnglishName}</p>
            </div>
            <div className="text-md text-gray-300">{city.Country.EnglishName}</div>
        </button>
    )
}
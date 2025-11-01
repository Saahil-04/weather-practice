"use client"

import { Weather } from "@/services/data"
import { Location } from "@/services/data";

interface WeatherCardProps {
    weather: Weather;
    onBack: () => void;
    location: Location | null;
}

const getWeatherIconUrl = (iconNumber: number): string => {
    const paddedIconNumber = iconNumber.toString().padStart(2, '0');
    return `https://www.accuweather.com/images/weathericons/${paddedIconNumber}.svg`;
};

export default function WeatherCard({ weather, onBack, location }: WeatherCardProps) {

    return (
        <div className="p-6 bg-gray-800 border border-gray-700 rounded-lg shadow-lg animate-fade-in">
            <div className="text-center">
                <h2 className="text-3xl font-bold">{location?.EnglishName}</h2>
                <p className="text-gray-400">{location?.Country.EnglishName}</p>
            </div>
            <div className="flex flex-col items-center justify-center my-8">
                <img
                    src={getWeatherIconUrl(weather.WeatherIcon)}
                    alt={weather.WeatherText}
                    className="w-24 h-24"
                />
                <p className="text-6xl font-light tracking-tighter mt-2">{Math.round(weather.Temperature.Metric.Value)}°{weather.Temperature.Metric.Unit}</p>
                <p className="text-xl text-cyan-400 mt-1">{weather.WeatherText}</p>
            </div>

            <button onClick={onBack} className="mt-8 w-full flex items-center justify-center gap-2 px-4 py-2 text-gray-300 rounded-md hover:bg-gray-700 hover:cursor-pointer5 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors">
                &larr;  Back to Search
            </button>

        </div>
    )
}
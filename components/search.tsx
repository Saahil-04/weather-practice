"use client"

import { useState } from "react"
import { getLocation } from "@/services/data"

type SearchProps = {
    onSearch: (city: string) => void
}

export default function Search({ onSearch }: SearchProps) {

    const [input, setInput] = useState("")

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        onSearch(input)
    }


    return (
        <form onSubmit={handleSearch} className="flex items-center gap-2">
            <input
                type="text"
                placeholder="Enter a city..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="grow bg-gray-800 border border-gray-600 rounded-md px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"
            />
            <button
                type="submit"
                className="flex items-center justify-center bg-cyan-500 text-white font-semibold rounded-md px-4 py-2 hover:bg-cyan-600  hover:cursor-pointer  focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!input}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
                <span className="ml-2 hidden sm:inline">Search</span>
            </button>
        </form>

    )
}

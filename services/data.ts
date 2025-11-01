

export interface Weather {
    WeatherText: string;
    WeatherIcon: number;
    HasPrecipitation: boolean;
    IsDayTime: boolean;
    Temperature: {
        Metric: {
            Value: number;
            Unit: string;
            UnitType: number;
        }

    }
}

export interface Location {
    Key: string;
    EnglishName: string;
    Region: {
        EnglishName: string;
    }
    Country: {
        EnglishName: string;
    }
}

export async function getWeather(locationKey: number | string) {
    const res = await fetch(`https://dataservice.accuweather.com/currentconditions/v1/${locationKey}`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + process.env.NEXT_PUBLIC_API_KEY?.toString()
        }
    })

    if (!res.ok) {
        throw new Error("Something went wrong")
    }
 
    return res.json()

}


export async function getLocation(city: string) {

    const res = await fetch(`https://dataservice.accuweather.com/locations/v1/cities/search?q=${city}`,
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + process.env.NEXT_PUBLIC_API_KEY?.toString()
            }
        }
    )

    if (!res.ok) {
        throw new Error("Something went wrong")
    }

    return res.json()
}
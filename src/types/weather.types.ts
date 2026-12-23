import type { Location, LastLocation } from "./location.type"

interface WeatherInfo {
    text: string,
    icon: string
}

interface Daily {
    time: string[],
    weather_code: number[],
    temperature_2m_max: number[],
    temperature_2m_min: number[]
}

interface CurrentData {
    weather_code: number,
    is_day: number
    relative_humidity_2m: number,
    temperature_2m: number,
    apparent_temperature: number,
    wind_speed_10m: number,
    precipitation: number,
    wind_direction_10m: number
}

interface WeatherData {
    current: CurrentData,
    daily: Daily,
    timezone: string | "Asia/Jakarta"
}

interface LoadWeather {
    location: Location,
    lastLocation: LastLocation,
    weatherData: WeatherData
}

export type { WeatherData, WeatherInfo, LoadWeather, Daily };
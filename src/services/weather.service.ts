import { API_GEOCODING_URL, API_WEATHER_URL } from "../config/weather.config";
import type { LoadWeather } from "../types/weather.types";

const GEOCODING_URL = `${API_GEOCODING_URL}/search`;
const WEATHER_URL = `${API_WEATHER_URL}/forecast`;

// Get data(JSON) and handle error API.
export async function fetchJSON(url: string) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Server returned an error (${response.status}).`);
    }

    const data = await response.json();
    if (data.error) {
        throw new Error(data.reason || "An error occurred with the API.");
    }
    return data;
}

export async function loadWeather(city: string) : Promise<LoadWeather | undefined>{
    const cityName = city.trim();
    if (!cityName) {
        return;
    }

    // 1. Find city coordinates by name using the Geocoding API.
    const geoParams = new URLSearchParams({
        name: cityName,
        count: "1",
        language: "en",
        format: "json"
    });
    const geoData = await fetchJSON(`${GEOCODING_URL}?${geoParams}`);

    if (!geoData.results || geoData.results.length === 0) {
        throw new Error(`City "${cityName}" was not found. Please check the spelling of the city name.`);
    }

    const location = geoData.results[0];

    // 2. Get the current weather and a 5-day forecast based on city coordinates.
    const weatherParams = new URLSearchParams({
        latitude: location.latitude,
        longitude: location.longitude,
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m",
        daily: "weather_code,temperature_2m_max,temperature_2m_min",
        timezone: "auto",
        forecast_days: "5"
    });
    const weatherData = await fetchJSON(`${WEATHER_URL}?${weatherParams}`);

    const lastLocation = { name: cityName, latitude: location.latitude, longitude: location.longitude }
    return { weatherData, location, lastLocation }
}
import type { WeatherInfo } from "../types/weather.types";

export function getWeatherInfo(code: number = 0, isDay: number = 1): WeatherInfo {
  if (code === 0) return { text: "Clear sky", icon: isDay ? "☀️" : "🌙" };
  if (code === 1) return { text: "Mostly clear", icon: "🌤️" };
  if (code === 2) return { text: "Partly cloudy", icon: "⛅" };
  if (code === 3) return { text: "Overcast", icon: "☁️" };
  if ([45, 48].includes(code)) return { text: "Foggy", icon: "🌫️" };
  if ([51, 53, 55, 56, 57].includes(code)) return { text: "Drizzle", icon: "🌦️" };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { text: "Rain", icon: "🌧️" };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { text: "Snow", icon: "❄️" };
  if ([95, 96, 99].includes(code)) return { text: "Thunderstorm", icon: "⛈️" };
  return { text: "Unknown", icon: "🌡️" };
}

export function getWindDirection(degrees: number) : string {
  if (degrees === 0) {
    return 'unknown'
  }
  const directions = ["North", "Northeast", "East", "Southeast", "South", "Southwest", "West", "Northwest"];
  return directions[Math.round(degrees / 45) % 8];
}

export function formatDate(dateString: string): string {
  // Add daytime hours so that the date does not shift due to time zone differences.
  return new Date(`${dateString}T12:00:00`).toLocaleDateString("en-US", { weekday: "short" });
}
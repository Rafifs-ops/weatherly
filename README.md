# Weatherly

Weatherly is a single-page weather dashboard. Search for a city to see its current weather and a 5-day forecast, using data from [Open-Meteo](https://open-meteo.com/).

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Architecture](#architecture)
- [Page Structure](#page-structure)
- [API Endpoints](#api-endpoints)
- [Known Limitations](#known-limitations)

## Features

- **City search:** look up a city by name. Jakarta is shown by default.
- **Current weather:** temperature, "feels like" temperature, condition, and a matching icon, with a separate clear-sky icon for day and night.
- **Weather details:** humidity, wind speed, precipitation, and wind direction as a compass name (for example, "Southwest").
- **5-day forecast:** condition with daily high and low temperatures, starting from today.
- **Local date and time:** shown in the searched city's timezone.
- **Loading screen:** displayed until the first weather data arrives.
- **Responsive layout:** adapts to mobile, tablet, and desktop screens.

## Tech Stack

| Category | Technology |
| --- | --- |
| UI library | React 19 |
| Language | TypeScript 6 |
| Build tool and dev server | Vite 8 |
| Styling | Tailwind CSS 4 (via `@tailwindcss/vite`) |
| Icons | Lucide React, plus emoji for weather conditions |
| HTTP client | Browser Fetch API |
| Linting | ESLint 10 with typescript-eslint |
| Data source | Open-Meteo Geocoding and Forecast APIs |

## Getting Started

### Prerequisites

- Node.js 20.19+, 22.13+, or 24 and later
- npm
- An internet connection, since weather data is fetched live

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Rafifs-ops/weatherly.git
   cd weatherly
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   VITE_OPENMETEO_API_WEATHER_URL="https://api.open-meteo.com/v1"
   VITE_OPENMETEO_API_GEOCODING_URL="https://geocoding-api.open-meteo.com/v1"
   ```

   Both variables are required, and no API key is needed. Vite embeds `VITE_` variables in the browser bundle, so never put secrets in them.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the URL printed in the terminal, usually `http://localhost:5173`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Serve the production build locally (run the build first) |
| `npm run lint` | Check the code with ESLint |

When deploying, set the two environment variables before running the build, because their values are fixed at build time.

## Architecture

Weatherly runs entirely in the browser. It has no backend or database, and calls Open-Meteo directly.

```mermaid
flowchart TD
    User([User]) -->|searches for a city| Header
    Header -->|setCity| App["App.tsx (state: city, data)"]
    App -->|loadWeather| Service[weather.service.ts]
    Service -->|1. city name| Geo[Open-Meteo Geocoding API]
    Geo -->|coordinates| Service
    Service -->|2. coordinates| Forecast[Open-Meteo Forecast API]
    Forecast -->|current and daily weather| Service
    Service -->|weather and location| App
    App -->|props| UI[MainCard, WeatherDetails, WeatherForecast]
```

1. `App` holds the selected `city` and the loaded `data` in React state.
2. When `city` changes, an effect calls `loadWeather(city)`.
3. The service converts the city name to coordinates, then requests the weather for them.
4. `App` formats the result and passes it to the display components as props.

### Project Structure

```text
weatherly/
├── public/                     # Logo and favicon
├── src/
│   ├── components/             # UI components
│   ├── config/
│   │   └── weather.config.ts   # Reads API base URLs from the environment
│   ├── services/
│   │   └── weather.service.ts  # API requests and error handling
│   ├── types/                  # Weather and location types
│   ├── utils/
│   │   └── weather.ts          # Weather code, wind direction, and date helpers
│   ├── App.tsx                 # State, data loading, and page layout
│   ├── index.css               # Tailwind import and base styles
│   └── main.tsx                # React entry point
├── index.html
├── vite.config.ts
└── package.json
```

## Page Structure

There is one page, served at `/`, with no client-side router. Its sections appear in this order:

| Order | Component | Content |
| --- | --- | --- |
| 1 | `Navbar` | Logo and application name |
| 2 | `Header` | Page title and city search form |
| 3 | `MainCard` | Location, date, condition, temperatures, update time, timezone, and refresh button |
| 4 | `WeatherDetails` | Humidity, wind speed, precipitation, and wind direction cards |
| 5 | `WeatherForecast` | Five daily forecast cards |
| 6 | `Footer` | Data attribution and author |

Two components are shown conditionally:

- `Loading` replaces the whole page while there is no weather data.
- `NotFound` replaces the forecast section if the response has no daily data.

## API Endpoints

Weatherly does not expose an API of its own. It uses these two public Open-Meteo endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `https://geocoding-api.open-meteo.com/v1/search` | Find a city's coordinates by name |
| `GET` | `https://api.open-meteo.com/v1/forecast` | Get current weather and the daily forecast |

Both take query parameters only, so **neither has a request body**.

### 1. Search for a city

`GET /search`

| Parameter | Value sent | Description |
| --- | --- | --- |
| `name` | User input, e.g. `Jakarta` | City name to search for |
| `count` | `1` | Number of results; only the best match is used |
| `language` | `en` | Language of the returned names |
| `format` | `json` | Response format |

Example request:

```bash
curl "https://geocoding-api.open-meteo.com/v1/search?name=Jakarta&count=1&language=en&format=json"
```

Example response (shortened):

```json
{
  "results": [
    {
      "name": "Jakarta",
      "latitude": -6.21462,
      "longitude": 106.84513,
      "timezone": "Asia/Jakarta",
      "country": "Indonesia",
      "admin1": "Jakarta Special Capital Region"
    }
  ]
}
```

### 2. Get the weather forecast

`GET /forecast`

| Parameter | Value sent | Description |
| --- | --- | --- |
| `latitude` | From the search result | City latitude |
| `longitude` | From the search result | City longitude |
| `current` | `temperature_2m`, `relative_humidity_2m`, `apparent_temperature`, `is_day`, `precipitation`, `weather_code`, `wind_speed_10m`, `wind_direction_10m` | Current weather fields, comma-separated |
| `daily` | `weather_code`, `temperature_2m_max`, `temperature_2m_min` | Daily forecast fields, comma-separated |
| `timezone` | `auto` | Use the timezone of the coordinates |
| `forecast_days` | `5` | Number of days, including today |

Example request:

```bash
curl "https://api.open-meteo.com/v1/forecast?latitude=-6.21462&longitude=106.84513&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5"
```

Example response (shortened):

```json
{
  "timezone": "Asia/Jakarta",
  "current": {
    "time": "2026-12-25T20:15",
    "temperature_2m": 26.5,
    "relative_humidity_2m": 87,
    "apparent_temperature": 31.4,
    "is_day": 0,
    "precipitation": 0.03,
    "weather_code": 51,
    "wind_speed_10m": 8.4,
    "wind_direction_10m": 255
  },
  "daily": {
    "time": ["2026-12-25", "2026-12-26", "2026-12-27", "2026-12-28", "2026-12-29"],
    "weather_code": [95, 95, 51, 51, 55],
    "temperature_2m_max": [30.1, 28.4, 31.4, 32.3, 32.3],
    "temperature_2m_min": [25.5, 25.1, 25.1, 25.0, 24.2]
  }
}
```

`weather_code` is a WMO weather code. `getWeatherInfo()` in `src/utils/weather.ts` maps it to a label and icon.

## Known Limitations

- **Refresh button:** it sets the city to its current value, so React does not fetch new data. Reload the page to update the weather, which also returns to Jakarta.
- **Search and network errors:** these are not shown on the page. The previous city stays visible, or the loading screen remains if the first request fails.
- **Empty search:** submitting an empty search leaves the app on the loading screen until the page is reloaded.
- **Update time:** "Updated" shows the time the page last rendered, not the time of the weather reading.

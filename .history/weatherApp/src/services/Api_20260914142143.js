const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";
const GEOCODING_API_URL = "https://geocoding-api.open-meteo.com/v1/search";

/**
 * Search cities / locations
 */
export async function searchLocation(query) {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  const params = new URLSearchParams({
    name: trimmedQuery,
    count: "8",
    language: "en",
    format: "json",
  });

  const response = await fetch(
    `${GEOCODING_API_URL}?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Unable to search location");
  }

  const data = await response.json();

  return data.results || [];
}


/**
 * Get weather forecast
 */
export async function getWeather(
  latitude,
  longitude,
  temperatureUnit = "celsius"
) {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),

    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "precipitation",
      "rain",
      "weather_code",
      "cloud_cover",
      "pressure_msl",
      "wind_speed_10m",
      "wind_direction_10m",
    ].join(","),

    hourly: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "precipitation_probability",
      "precipitation",
      "weather_code",
      "cloud_cover",
      "visibility",
      "wind_speed_10m",
      "wind_direction_10m",
      "uv_index",
    ].join(","),

    daily: [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "apparent_temperature_max",
      "apparent_temperature_min",
      "sunrise",
      "sunset",
      "precipitation_sum",
      "precipitation_probability_max",
      "wind_speed_10m_max",
      "uv_index_max",
    ].join(","),

    temperature_unit: temperatureUnit,

    wind_speed_unit: "kmh",

    precipitation_unit: "mm",

    timezone: "auto",

    forecast_days: "7",
  });

  const response = await fetch(
    `${WEATHER_API_URL}?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Unable to fetch weather data");
  }

  return await response.json();
}
const cartoKey = import.meta.env.VITE_CARTO_API_KEY?.trim();
const openWeatherKey = import.meta.env.VITE_OPENWEATHER_API_KEY?.trim();

export function getVoyagerTileUrl(): string {
  const base = 'https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png';
  return cartoKey ? `${base}?key=${encodeURIComponent(cartoKey)}` : base;
}

export function getOpenWeatherTileUrl(layer: 'clouds_new' | 'precipitation_new'): string | null {
  if (!openWeatherKey) return null;
  return `https://tile.openweathermap.org/map/${layer}/{z}/{x}/{y}.png?appid=${encodeURIComponent(openWeatherKey)}`;
}


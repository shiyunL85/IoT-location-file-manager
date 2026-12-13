const CACHE_KEY = 'cityName';
const CACHE_DURATION = 30 * 60 * 1000;

export function clearLocationCache() {
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch {
    // Cache removal is unnecessary when browser storage is unavailable.
  }
}

function getCachedCity() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (cached?.cityName && cached.cityName !== 'Unknown' &&
        Date.now() - cached.timestamp <= CACHE_DURATION) {
      return cached.cityName;
    }
  } catch {
    // An unavailable or invalid cache can be ignored.
  }
  return null;
}

function cacheCity(cityName) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ cityName, timestamp: Date.now() }));
  } catch {
    // Location lookup also works without browser storage.
  }
}

async function detectCity() {
  if (!navigator.geolocation) return null;

  const { coords } = await new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10000 });
  });
  const query = new URLSearchParams({
    format: 'json',
    lat: coords.latitude,
    lon: coords.longitude,
    zoom: '10',
    addressdetails: '1',
  });
  const response = await fetch(`https://nominatim.openstreetmap.org/reverse?${query}`);
  if (!response.ok) return null;

  const { address } = await response.json();
  return address?.city || address?.municipality || address?.town ||
    address?.district || address?.city_district || address?.state;
}

export async function getLocation(useCache = true) {
  const cachedCity = useCache && getCachedCity();
  if (cachedCity) return { cityName: cachedCity, source: 'cache' };

  try {
    const cityName = await detectCity();
    if (cityName) {
      cacheCity(cityName);
      return { cityName, source: 'geolocation' };
    }
  } catch {
    // Let the user supply a city when location is unavailable or denied.
  }

  const cityName = window.prompt('Please enter your city name:', '')?.trim();
  if (cityName) {
    cacheCity(cityName);
    return { cityName, source: 'manual' };
  }
  return { cityName: 'Unknown', source: 'default' };
}

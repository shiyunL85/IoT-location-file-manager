const CACHE_KEY = 'locationCache';
const CACHE_DURATION = 1000 * 60 * 30; // Cache for 30 minutes

// Optimized geolocation options
const geoOptions = {
  enableHighAccuracy: true, // Improve accuracy
  timeout: 10000, // 10-second timeout
  maximumAge: 0, // Disable cached location
};

export const getUserLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        console.error('Failed to retrieve location:', error);
        reject(error);
      },
      geoOptions
    );
  });
};

export const convertCoordsToCity = async (coords) => {
  try {
    // Use free service to convert latitude and longitude to city
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`
    );
    const data = await response.json();

    // Extract city information
    const city =
      data.address.city ||
      data.address.town ||
      data.address.village ||
      'Unknown Location';

    return city;
  } catch (error) {
    console.error('Error converting coordinates to city:', error);
    throw new Error('Failed to retrieve city name.');
  }
};

// Fallback: Retrieve location via IP
export const getLocationByIP = async () => {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();

    if (data && data.city) {
      return { city: data.city, coords: null };
    }

    throw new Error('IP location service is unavailable.');
  } catch (error) {
    console.error('Failed to retrieve location via IP:', error);
    throw new Error('Unable to retrieve location via IP.');
  }
};

export const cacheLocationData = (locationData) => {
  const cacheEntry = {
    data: locationData,
    timestamp: Date.now(),
  };
  localStorage.setItem(CACHE_KEY, JSON.stringify(cacheEntry));
};

export const getCachedLocation = () => {
  const cached = localStorage.getItem(CACHE_KEY);
  if (!cached) return null;

  const { data, timestamp } = JSON.parse(cached);
  const age = Date.now() - timestamp;

  if (age > CACHE_DURATION) {
    localStorage.removeItem(CACHE_KEY);
    return null;
  }

  return data;
};

// Main function: Integrate all functionalities
export const getLocation = async (useCache = true) => {
  if (useCache) {
    const cached = getCachedLocation();
    if (cached) return cached;
  }

  try {
    // Attempt to retrieve location via geolocation API
    const coords = await getUserLocation();
    const city = await convertCoordsToCity(coords);

    const locationData = {
      coords,
      city,
      timestamp: Date.now(),
    };

    cacheLocationData(locationData);
    return locationData;
  } catch (geoError) {
    console.warn('Failed to retrieve location via geolocation, trying IP fallback:', geoError);

    try {
      // Fallback: Retrieve location via IP
      const ipLocation = await getLocationByIP();
      cacheLocationData(ipLocation);
      return ipLocation;
    } catch (ipError) {
      console.error('All location retrieval methods failed:', ipError);
      throw new Error('Unable to retrieve location. Please enter it manually.');
    }
  }
};

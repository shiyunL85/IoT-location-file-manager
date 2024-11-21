const CACHE_KEY = 'locationCache';
const CACHE_DURATION = 1000 * 60 * 30; // 30 minutes

export const getUserLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      (error) => {
        reject(error);
      }
    );
  });
};

export const convertCoordsToCity = async (coords) => {
  try {
    // 这里使用免费的 Nominatim OpenStreetMap 服务，无需 API key
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`
    );
    
    const data = await response.json();
    
    // Extract city from response
    const city = data.address.city || 
                data.address.town || 
                data.address.village || 
                'Unknown Location';
    
    return city;
  } catch (error) {
    console.error('Error converting coordinates to city:', error);
    throw new Error('Failed to get city name');
  }
};

export const cacheLocationData = (locationData) => {
  const cacheEntry = {
    data: locationData,
    timestamp: Date.now()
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

// 整合所有功能的主要函数
export const getLocation = async (useCache = true) => {
  if (useCache) {
    const cached = getCachedLocation();
    if (cached) return cached;
  }

  try {
    const coords = await getUserLocation();
    const city = await convertCoordsToCity(coords);
    
    const locationData = {
      coords,
      city,
      timestamp: Date.now()
    };

    cacheLocationData(locationData);
    return locationData;
  } catch (error) {
    console.error('Error getting location:', error);
    throw error;
  }
};
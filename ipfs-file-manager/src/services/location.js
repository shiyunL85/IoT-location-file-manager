const CACHE_KEY = 'cityName';
const CACHE_DURATION = 1000 * 60 * 30; // 30 minutes

// 获取用户地理位置权限状态
const requestLocationPermission = () => {
  return new Promise((resolve) => {
    if (!('geolocation' in navigator)) {
      resolve({ granted: false, reason: 'UNSUPPORTED' });
      return;
    }

    // 使用自定义对话框询问用户
    const userResponse = window.confirm(
      'This application would like to access your location to provide better service. Allow?'
    );
    
    resolve({ granted: userResponse, reason: userResponse ? 'GRANTED' : 'DENIED' });
  });
};

// 获取用户的地理位置
export const getUserLocation = async () => {
  const permission = await requestLocationPermission();
  
  if (!permission.granted) {
    throw new Error(permission.reason);
  }

  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        reject(new Error('POSITION_ERROR'));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  });
};

// 将经纬度转换为城市名称（只返回城市级别）
  export const convertCoordsToCity = async (coords) => {
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}&zoom=10&addressdetails=1`;
      console.log('Requesting URL:', url);
  
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/93.0.4577.63 Safari/537.36'
        }
      });
  
      if (!response.ok) {
        console.error('Response not OK:', response.status, response.statusText);
        throw new Error('API_ERROR');
      }
  
      const data = await response.json();
      console.log('Full API Response:', data);
      console.log('Address Details:', data.address);
  
      const address = data.address;
      
      // 记录所有可能的城市级别字段
      const cityFields = {
        city: address.city,
        municipality: address.municipality,
        town: address.town,
        district: address.district,
        city_district: address.city_district,
        suburb: address.suburb,
        state: address.state
      };
      console.log('Available City Fields:', cityFields);
  
      // 按优先级查找城市级别的名称
      const cityName = address.city || 
                      address.municipality || 
                      address.town || 
                      address.district || 
                      address.city_district || 
                      address.suburb || 
                      address.state || 
                      'Unknown';
  
      console.log('Selected City Name:', cityName);
      
      return cityName;
    } catch (error) {
      console.error('Detailed Error in convertCoordsToCity:', error);
      throw new Error('CITY_CONVERSION_ERROR');
    }
  };

// 提示用户手动输入城市
export const promptForCity = () => {
  return new Promise((resolve) => {
    const cityName = prompt('Please enter your city name:', '');
    if (cityName && cityName.trim()) {
      resolve(cityName.trim());
    } else {
      resolve(null);
    }
  });
};

// 缓存功能
export const cacheCity = (city) => {
  if (!city) return;
  localStorage.setItem(CACHE_KEY, JSON.stringify({
    city,
    timestamp: Date.now()
  }));
};

export const getCachedCity = () => {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;

    const { city, timestamp } = JSON.parse(cached);
    if (Date.now() - timestamp > CACHE_DURATION) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }

    return city;
  } catch {
    return null;
  }
};

// 主函数：获取位置
export const getLocation = async (useCache = true) => {
  // 1. 检查缓存
  if (useCache) {
    const cachedCity = getCachedCity();
    if (cachedCity) {
      return { city: cachedCity, source: 'cache' };
    }
  }

  try {
    // 2. 获取用户位置
    const coords = await getUserLocation();
    const cityName = await convertCoordsToCity(coords);
    
    // 3. 缓存结果
    cacheCity(cityName);
    return { city: cityName, source: 'geolocation' };
  } catch (error) {
    // 4. 如果获取位置失败，提示手动输入
    const manualCity = await promptForCity();
    if (manualCity) {
      cacheCity(manualCity);
      return { city: manualCity, source: 'manual' };
    }
    
    return { city: 'Unknown', source: 'default' };
  }
};

// 清除位置缓存
export const clearLocationCache = () => {
  localStorage.removeItem(CACHE_KEY);
};
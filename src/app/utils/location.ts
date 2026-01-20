import Geolocation from 'react-native-geolocation-service';
import AsyncStorage from '@react-native-async-storage/async-storage';

Geolocation.getCurrentPosition(
  async position => {
    const { latitude, longitude } = position.coords;
    const locationString = `Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`;
    await AsyncStorage.setItem('userLocation', locationString);
  },
  error => {
    console.warn('Location error:', error.message);
  },
  { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
);

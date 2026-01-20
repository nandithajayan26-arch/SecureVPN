import { Platform, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const device = {
  isIOS: Platform.OS === 'ios',
  isAndroid: Platform.OS === 'android',
  width,
  height,
  isSmall: width < 360,
  isTablet: Math.min(width, height) >= 768,
};

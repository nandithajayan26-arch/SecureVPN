import { useColorScheme } from 'react-native';

export const lightTheme = {
  background: '#FFFFFF',
  textPrimary: '#0D6EFD',
  textSecondary: '#6E6E73',
  border: '#D1D1D6',
  blue: '#007AFF',
  lightBlack: '#2C2C2E',
  black: '#000000',
  white: '#FFFFFF',
  cardBorder: '#D9D9D9',
  cardBackground: '#F2F7FF',
  starIcon: '#FFC659',
  green: '#008000',
  gray: '#6C757D',
  iconBackgroundGray: '#292D32',
  purple: '#7F56D9',
};

export const darkTheme = {
  background: '#000000',
  textPrimary: '#0D6EFD',
  textSecondary: '#6C757D',
  border: '#3A3A3C',
  blue: '#0A84FF',
  lightBlack: '#FFFFFF',
  black: '#FFFFFF',
  white: '#000000',
  cardBorder: '#D9D9D9',
  cardBackground: '#F2F7FF',
  starIcon: '#FFC659',
  green: '#008000',
  gray: '#6C757D',
  iconBackgroundGray: '#292D32',
  purple: '#7F56D9'
};

export const useThemeColors = () => {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
};

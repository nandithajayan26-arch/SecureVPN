import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ProfileScreen } from '../../screens/profile/ProfileScreen';
import { ConnectionSecureScreen } from '../../screens/home/ConnectionSecureScreen';
import { SettingsScreen } from '../../screens/settings/SettingsScreen';
import { MainTabParamList } from './types';
import { useThemeColors } from '../../theme/theme';

// SVG icons
import ProfileIcon from '../../assets/svg/profileIcon'; 
import { Image } from 'react-native';

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTabNavigator = () => {
  const theme = useThemeColors();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.background,
          borderTopColor: theme.border,
        },
        tabBarActiveTintColor: theme.textPrimary,
        tabBarInactiveTintColor: theme.textSecondary,
       tabBarIcon: ({ focused, size }) => {
  if (route.name === 'Home') {
    return focused ? (
      <Image
        source={require('../../assets/images/safeHomeActive.png')}
        style={{ width: size, height: size }}
        resizeMode="contain"
      />
    ) : (
      <Image
        source={require('../../assets/images/safeHome.png')}
        style={{ width: size, height: size }}
        resizeMode="contain"
      />
    );
  }
  if (route.name === 'Setting') {
    return focused ? (
      <Image
        source={require('../../assets/images/settingsActive.png')}
        style={{ width: size, height: size }}
        resizeMode="contain"
      />
    ) : (
      <Image
        source={require('../../assets/images/settings.png')}
        style={{ width: size, height: size }}
        resizeMode="contain"
      />
    );
  }
  if (route.name === 'Profile') {
    return (
      <ProfileIcon
        width={size}
        height={size}
        fill={focused ? theme.textPrimary : theme.iconBackgroundGray}
      />
    );
  }
},
      })}>
      <Tab.Screen name="Home" component={ConnectionSecureScreen} />
      <Tab.Screen name="Setting" component={SettingsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      
    </Tab.Navigator>
  );
};

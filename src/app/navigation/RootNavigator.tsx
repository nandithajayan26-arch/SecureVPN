import React, { useContext, useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';
import { MainPageScreen } from '../../screens/home/MainPageScreen';
import { AuthContext } from '../state/AuthContext';
import { RootStackParamList } from './types';
import { MainNavigator } from './MainNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  const { user } = useContext(AuthContext);
  const [showWelcome, setShowWelcome] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkWelcomeFlag = async () => {
      const flag = await AsyncStorage.getItem('showWelcomeScreen');
      console.log('Welcome flag:', flag);

      if (flag === 'true') {
        setShowWelcome(true);
        await AsyncStorage.removeItem('showWelcomeScreen');
      } else {
        setShowWelcome(false);
      }
      setLoading(false);
    };

    if (user) {
      setLoading(true);  
      checkWelcomeFlag();
    } else {
      setShowWelcome(null);
      setLoading(false);
    }
  }, [user]);

  if (loading) return null; 

  // Not logged in → Auth flow
  if (!user) {
    return <AuthNavigator />;
  }

  // Just signed up → Show MainPage
  if (showWelcome === true) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainPage" component={MainPageScreen} />
        <Stack.Screen name="Main" component={MainTabNavigator} />
      </Stack.Navigator>
    );
  }

  // Normal login → Direct Home
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={MainNavigator} />
    </Stack.Navigator>
  );
};



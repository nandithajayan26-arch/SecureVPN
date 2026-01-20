import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainTabNavigator } from './MainTabNavigator';
import { SmartDetailScreen } from '../../screens/settings/SmartDetailScreen';
import { SelectLocationScreen } from '../../screens/location/SelectLocationScreen';
import { MainStackParamList } from './types';
import { SelectPlanScreen } from '../../screens/settings/SelectPlanScreen';

const Stack = createNativeStackNavigator<MainStackParamList>();

export const MainNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MainTabs" component={MainTabNavigator} />
    <Stack.Screen name="SmartDetail" component={SmartDetailScreen} />
    <Stack.Screen name="SelectLocation" component={SelectLocationScreen} />
    <Stack.Screen name="Plans" component={SelectPlanScreen}/>
  </Stack.Navigator>
);

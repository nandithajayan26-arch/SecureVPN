import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from '../../screens/auth/LoginScreen';
import { SignupScreen } from '../../screens/auth/SignupScreen';
import { ForgotPasswordScreen } from '../../screens/auth/ForgotPasswordScreen';
import { OtpVerificationScreen } from '../../screens/auth/OtpVerificationScreen';
import { ResetSuccessScreen } from '../../screens/auth/ResetSuccessScreen';
import { colors } from '../../theme/colors';
import { AuthStackParamList } from './types';
import { ResetPasswordScreen } from '../../screens/auth/ResetPasswordScreen';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Signup" component={SignupScreen} />
    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
    <Stack.Screen name="ResetSuccess" component={ResetSuccessScreen} />
    <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />

  </Stack.Navigator>
);

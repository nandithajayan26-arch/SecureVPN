import { NavigatorScreenParams } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';


export type AuthStackParamList = {
  ForgotPassword: undefined;
  OtpVerification: { email: string };
  ResetPassword: { email: string };
  ResetSuccess: undefined;
  Login: undefined;
  Signup: undefined;
  SelectLocation: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: NavigatorScreenParams<MainTabParamList>; 
  MainPage: undefined;
};
export type MainTabParamList = {
  Home: { from?: string; showWelcome?: boolean };
  Setting: undefined;
  Profile: undefined;
};

export type MainStackParamList = {
  MainTabs: undefined;
  SmartDetail: undefined;  
  SelectLocation: undefined;
  ConnectionSecure: undefined;
  Plans: undefined;
};



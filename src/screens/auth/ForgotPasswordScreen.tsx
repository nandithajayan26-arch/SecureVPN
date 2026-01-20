import React, { useState } from 'react';
import { Text, StyleSheet, View, TouchableOpacity, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInputField } from '../../components/inputs/TextInputField';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../app/navigation/types';
import { useThemeColors } from '../../theme/theme';
import { typography } from '../../theme/typography';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../../theme/colors';
import ForgotPasswordImage from '../../assets/svg/ForgotPasswordImage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

export const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const colors = useThemeColors();
  const [email, setEmail] = useState('');

 const handleContinue = async () => {
  if (!email) {
    Alert.alert('Please enter your email');
    return;
  }

  const accountsRaw = await AsyncStorage.getItem('accounts');
  const accounts = accountsRaw ? JSON.parse(accountsRaw) : [];

  const exists = accounts.find((acc: any) => acc.email === email);
  if (!exists) {
    Alert.alert('No account found with this email');
    return;
  }

  const otp = Math.floor(1000 + Math.random() * 9000).toString();

  await AsyncStorage.setItem('resetOtp', otp);

  Alert.alert(`Your OTP is ${otp}`);

  navigation.navigate('OtpVerification', { email });
};


  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon
            name="arrow-left"
            size={moderateScale(20)}
            color={colors.textPrimary}
          />
        </TouchableOpacity>
        <Text style={[typography.heading, styles.title]}>Forgot Password</Text>
      </View>
      <View style={styles.container}>
        {/* Illustration */}
        <ForgotPasswordImage style={styles.image} />

        {/* Title and subtitle */}
        <Text style={[typography.placeholder, styles.subtitle]}>
          Don’t worry, it happens to the best of us. Recover {'\n'} your account
          with your seed phrase hello.
        </Text>

        {/* Email input */}
        <TextInputField
          label="Email ID"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholder="Enter your email"
        />

        {/* Continue button */}
        <View style={{ marginTop: verticalScale(20) }}>
          <PrimaryButton title="Continue →" onPress={handleContinue} />
        </View>

        {/* Login link */}
        <TouchableOpacity
          onPress={() => navigation.navigate('Login')}
          style={styles.linkWrap}
        >
          <Text style={[typography.body, { color: colors.textSecondary }]}>
            If you remember own password {'\n'}you can login here ?
          </Text>
          <Text style={[typography.subtitle, styles.link]}>Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1, padding: moderateScale(16), marginTop:verticalScale(30) },
  image: {
    width: moderateScale(226),
    height: moderateScale(150),
    alignSelf: 'center',
    marginBottom: verticalScale(20),
  },
  title: { textAlign: 'center', color: colors.black, width:'100%' },
  subtitle: {
    textAlign: 'center',
    marginBottom: verticalScale(16),
    color: colors.gray,
    marginTop: 10,
  },
  linkWrap: { 
    marginTop: verticalScale(80),
    justifyContent:'center',
    flexDirection:'row',alignItems:'center', },
  link: {
    textDecorationLine: 'underline',
    color: 'rgba(13, 110, 253, 0.7)',
    marginLeft: verticalScale(10)
  },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: moderateScale(16), 
    paddingVertical: verticalScale(12), 
  }, 
    headerTitle: { 
      marginLeft: moderateScale(12), 
      color: colors.textPrimary, 
      fontSize: moderateScale(20),
     },
});

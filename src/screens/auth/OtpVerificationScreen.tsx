import React, { useEffect, useState } from 'react';
import { Text, StyleSheet, View, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { OTPInput } from '../../components/inputs/OTPInput';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { moderateScale, scale, verticalScale } from '../../app/utils/scale';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../app/navigation/types';
import { useThemeColors } from '../../theme/theme';
import { typography } from '../../theme/typography';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../theme/colors';
import CheckMailImage from '../../assets/svg/CheckMailImage';

type Props = NativeStackScreenProps<AuthStackParamList, 'OtpVerification'>;

export const OtpVerificationScreen: React.FC<Props> = ({ route, navigation }) => {
  const { email } = route.params;
  const colors = useThemeColors();
  const [otp, setOtp] = useState('');
  const [seconds, setSeconds] = useState(45);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

 const handleVerify = async () => {
   const storedOtp = await AsyncStorage.getItem('resetOtp');
   if (otp === storedOtp) {
     Alert.alert('OTP verified successfully');
     navigation.navigate('ResetPassword', { email });
   } else {
     Alert.alert('Invalid OTP');
   }
 };

  const handleResend = async () => {
    const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
    await AsyncStorage.setItem('resetOtp', newOtp);
    Alert.alert(`New OTP is ${newOtp}`);
    setSeconds(45);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={moderateScale(20)} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[typography.heading, styles.headerTitle]}>Check your Email</Text>
      </View>

      {/* Content */}
      <View style={styles.container}>
         <CheckMailImage style={styles.image} />
        <Text style={[typography.buttonText, styles.subtitle]}>
          We just sent an OTP to your registered{'\n'} email Put here.
        </Text>

        {/* OTP input */}
        <View style={{marginTop:verticalScale(-20)}}>
 <OTPInput value={otp} onChange={setOtp} length={4} />
        </View>
       

        {/* Countdown */}
        <TouchableOpacity onPress={handleResend}>
        <Text style={[typography.subtitle, styles.timer]}>
         Resend code in{" "}
        <Text style={[typography.subtitle, styles.secondsText]}>{seconds}</Text> s
        </Text>
        </TouchableOpacity>


        {/* Verify button */}
        <View style={{ marginTop: verticalScale(35) }}>
          <PrimaryButton
  title="Verify"
  onPress={handleVerify}
  buttonStyle={{ backgroundColor: "rgba(13,110,253,0.15)" }}
  textStyle={[typography.buttonText,{ color: colors.textPrimary }]}
/>

        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(16),
    paddingVertical: verticalScale(12),
  },
  headerTitle: {
    textAlign: 'center', 
    color: colors.black, 
    width:'100%'
  },
  container: {
    flex: 1,
    paddingHorizontal: moderateScale(16),
    marginTop:  verticalScale(40)
    // justifyContent: 'center',
  },
  image: {
    width: moderateScale(151),
    height: moderateScale(150),
    marginStart: scale(50),
    marginBottom: verticalScale(10),
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: verticalScale(16),
    color: colors.gray,
    marginTop: 5,
  },
  timer: {
    textAlign: 'center',
    marginTop: verticalScale(6),
    color: colors.black,
  },
  resendWrap: {
    marginTop: verticalScale(16),
    alignItems: 'center',
  },
  resend: {
    textDecorationLine: 'underline',
    color: 'rgba(13, 110, 253, 0.7)',
  },
  secondsText:{
   color: colors.primary,
  },
});

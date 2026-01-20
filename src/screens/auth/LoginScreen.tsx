import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInputField } from '../../components/inputs/TextInputField';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { AuthContext } from '../../app/state/AuthContext';
import AppLogo from '../../assets/svg/AppLogo';
import Icon from 'react-native-vector-icons/FontAwesome';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../app/navigation/types';
import { useThemeColors } from '../../theme/theme';
import { typography } from '../../theme/typography';
import { colors } from '../../theme/colors';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const colors = useThemeColors();
  const { signIn } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
  if (!email || !password) {
    Alert.alert('Please enter both email and password');
    return;
  }
  const success = await signIn(email, password);
  if (!success) {
    Alert.alert('Invalid credentials or account does not exist');
  }
};


  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        <AppLogo width={moderateScale(40)} height={moderateScale(40)} style={styles.logo} />

       <Text style={[typography.headingLogin, styles.title]}>Log in to your account</Text>
        <Text style={[typography.subtitle, styles.subtitle]}>
          Welcome back! Please enter your details
        </Text>

        <TextInputField
          label="Email ID"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholder="Enter your email"
        />

        <TextInputField
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          placeholder="Password"
          rightIcon={
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Icon
                name={showPassword ? 'eye-slash' : 'eye'}
                size={moderateScale(18)}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
          }
        />
       <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={[typography.subtitle, styles.link,{marginVertical:10}]}>Forgot Password?</Text>
          </TouchableOpacity>
        <PrimaryButton title="Sign in" onPress={handleLogin} />

        <TouchableOpacity style={[styles.google]} onPress={() => {}}>
          <Icon name="google" size={moderateScale(18)} color={colors.textPrimary} />
          <Text style={[typography.buttonText, styles.googleText]}>Sign in with Google</Text>
        </TouchableOpacity>

        <View style={styles.row}>
           <Text style={[typography.subtitle, { color: colors.textSecondary }]}>Don’t have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={[typography.subtitle, styles.link,{marginLeft:10,}]}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1, padding: moderateScale(16), justifyContent: 'center' },
  logo: { alignSelf: 'center', marginBottom: verticalScale(12) },
  title: { textAlign: 'center', color: colors.lightBlack },
  subtitle: {
    textAlign: 'center',
    marginBottom: verticalScale(16),
    color: colors.gray,
    marginTop: 10,
  },
  google: {
    marginTop: verticalScale(15),
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
    borderWidth: 1,
    borderRadius: moderateScale(6),
    padding: verticalScale(10),
    justifyContent: 'center',
    borderColor: colors.primary,
  },
  googleText: {
    color: colors.primary,
  },
  row: {
    marginTop: verticalScale(12),
    flexDirection: 'row',
    justifyContent: 'center',
  },
  link: {
    textAlign: 'right',
    textDecorationLine: 'underline',
    color: 'rgba(13, 110, 253, 0.7)',
  },
});

import React, { useContext, useState } from 'react';
import { Text, StyleSheet, View, TouchableOpacity, Alert } from 'react-native';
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
import AsyncStorage from '@react-native-async-storage/async-storage';

type Props = NativeStackScreenProps<AuthStackParamList, 'Signup'>;

export const SignupScreen: React.FC<Props> = ({ navigation }) => {
  const colors = useThemeColors();
  const { signUp } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Validation helpers
  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isValidPassword = (password: string) =>
    password.length >= 6; 

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Alert.alert('All fields are required');
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert('Please enter a valid email address');
      return;
    }

    if (!isValidPassword(password)) {
      Alert.alert('Password must be at least 6 characters');
      return;
    }

    try {
      await signUp(name, email, password);
      Alert.alert('Account created successfully');
      await AsyncStorage.setItem('showWelcomeScreen', 'true');
    } catch (e: any) {
      Alert.alert(e.message);
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        {/* Logo */}
        <AppLogo
          width={moderateScale(40)}
          height={moderateScale(40)}
          style={styles.logo}
        />

        {/* Title + subtitle */}
        <Text style={[typography.headingLogin, styles.title]}>
          Create an account
        </Text>
        <Text style={[typography.subtitle, styles.subtitle]}>
          Start your journey!
        </Text>

        {/* Inputs */}
        <TextInputField
          label="Name"
          value={name}
          onChangeText={setName}
          placeholder="Name"
        />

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

        {/* Sign up button */}
        <View style={{ marginTop: 30 }}>
          <PrimaryButton title="Sign in" onPress={handleSignup} />
        </View>

        {/* Google sign in */}
        <TouchableOpacity style={styles.google} onPress={() => {}}>
          <Icon
            name="google"
            size={moderateScale(18)}
            color={colors.textPrimary}
          />
          <Text style={[typography.buttonText, styles.googleText]}>
            Sign in with Google
          </Text>
        </TouchableOpacity>

        {/* Link to login */}
        <View style={styles.row}>
          <Text style={[typography.subtitle, { color: colors.textSecondary }]}>
            Already have an account?
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text
              style={[typography.subtitle, styles.link, { marginLeft: 10 }]} >
              Login
            </Text>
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

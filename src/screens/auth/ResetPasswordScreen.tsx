import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TextInputField } from '../../components/inputs/TextInputField';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { moderateScale, verticalScale,scale } from '../../app/utils/scale';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../app/navigation/types';
import { useThemeColors } from '../../theme/theme';
import { typography } from '../../theme/typography';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../theme/colors';
import CheckMailImage from '../../assets/svg/CheckMailImage';

type Props = NativeStackScreenProps<AuthStackParamList, 'ResetPassword'>;

export const ResetPasswordScreen: React.FC<Props> = ({ route, navigation }) => {
  const { email } = route.params;
  const colors = useThemeColors();
  const [password, setPassword] = useState('');

  const handleReset = async () => {
    if (!password || password.length < 6) {
      Alert.alert('Password must be at least 6 characters');
      return;
    }

    const accountsRaw = await AsyncStorage.getItem('accounts');
    const accounts = accountsRaw ? JSON.parse(accountsRaw) : [];

    const updated = accounts.map((acc: any) =>
      acc.email === email ? { ...acc, password } : acc
    );

    await AsyncStorage.setItem('accounts', JSON.stringify(updated));
    Alert.alert('Password reset successfully');
    navigation.navigate('ResetSuccess');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon
            name="arrow-left"
            size={moderateScale(20)}
            color={colors.textPrimary}
          />
        </TouchableOpacity>
        <Text style={[typography.heading, styles.headerTitle]}>
          Reset Password
        </Text>
      </View>

      {/* Content */}
      <View style={styles.container}>
        <CheckMailImage style={styles.image} />
        <Text style={[typography.subtitle, styles.subtitle]}>
          Enter your new password below.
        </Text>

        <TextInputField
          label="New Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Enter new password"
        />

        <View style={{ marginTop: verticalScale(20) }}>
          <PrimaryButton title="Reset Password" onPress={handleReset} />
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
    width: '100%',
  },
  container: {
    flex: 1,
    paddingHorizontal: moderateScale(16),
    justifyContent: 'center',
    marginBottom: verticalScale(150),
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: verticalScale(16),
    color: colors.gray,
  },
  image: {
    width: moderateScale(151),
    height: moderateScale(150),
    marginStart: scale(50),
    marginBottom: verticalScale(50),
  },
});

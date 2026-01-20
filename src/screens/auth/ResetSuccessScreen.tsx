import React from 'react';
import { Text, StyleSheet, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../app/navigation/types';
import { useThemeColors } from '../../theme/theme';
import { typography } from '../../theme/typography';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ResetSuccessImage from '../../assets/svg/ResetSuccessImage'; 

type Props = NativeStackScreenProps<AuthStackParamList, 'ResetSuccess'>;

export const ResetSuccessScreen: React.FC<Props> = ({ navigation }) => {
  const colors = useThemeColors();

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
          Reset successful
        </Text>
      </View>

      {/* Content */}
      <View style={styles.container}>
        {/* Illustration */}
        <ResetSuccessImage
          width={moderateScale(135)}
          height={moderateScale(150)}
          style={styles.image}
        />

        {/* Subtitle */}
        <Text style={[typography.buttonText, styles.subtitle]}>
          You can now log in to your account.
        </Text>

        {/* Button */}
        <PrimaryButton
          title="Login Now "
          onPress={() => navigation.navigate('Login')}
        />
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
    color: colors.black,
    textAlign: 'center',
    width: '100%',
  },
  container: {
    flex: 1,
    paddingHorizontal: moderateScale(16),
    marginTop: verticalScale(80),
  },
  image: {
    marginBottom: verticalScale(20),
    alignSelf: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: verticalScale(20),
    color: colors.black,
  },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ShieldIcon from '../../assets/svg/AppLogo';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../app/navigation/types';
import { useThemeColors } from '../../theme/theme';
import { typography } from '../../theme/typography';
import SecurityImage from '../../assets/svg/SecurityImage';

type Props = NativeStackScreenProps<RootStackParamList, 'MainPage'>;

export const MainPageScreen: React.FC<Props> = ({ navigation }) => {
  const colors = useThemeColors();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        {/* Shield Icon */}
        <SecurityImage
          width={moderateScale(150)}
          height={moderateScale(150)}
          style={styles.image}
        />

        {/* Title */}
        <Text
          style={[
            typography.headingBold,
            { color: colors.black },
            styles.title,
          ]}
        >
          Stay secure online
        </Text>

        {/* Subtitle */}
        <Text
          style={[
            typography.placeholder,
            { color: colors.black },
            styles.subtitle,
          ]}
        >
          Using our trusted global servers, you{'\n'} can protect your privacy
        </Text>

        {/* Get Started Button */}
        <PrimaryButton
          title="Get Started"
          onPress={() =>
            navigation.navigate('Main', {
              screen: 'Home',
              params: {
                from: 'MainPage',
                showWelcome: true,
              },
            })
          }
          buttonStyle={{
            marginTop: verticalScale(80),
            borderRadius: 30,
            marginHorizontal: verticalScale(24),
          }}
          textStyle={[typography.headingBold, { color: colors.white }]}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: moderateScale(16),
  },
  image: {
    alignSelf: 'center',
    marginBottom: verticalScale(40),
  },
  title: {
    marginTop: verticalScale(12),
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginTop: verticalScale(20),
    paddingHorizontal: moderateScale(20),
  },
});

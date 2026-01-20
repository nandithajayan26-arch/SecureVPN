import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { verticalScale, moderateScale } from '../../app/utils/scale';

type Props = { title: string; subtitle?: string };

export const Header: React.FC<Props> = ({ title, subtitle }) => (
  <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  container: { paddingVertical: verticalScale(12) },
  title: { color: colors.textPrimary, fontSize: moderateScale(20), fontWeight: typography.fontWeightBold },
  subtitle: { color: colors.textSecondary, marginTop: verticalScale(4) },
});

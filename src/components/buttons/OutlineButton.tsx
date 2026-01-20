import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { moderateScale, verticalScale } from '../../app/utils/scale';

type Props = { title: string; onPress: () => void };

export const OutlineButton: React.FC<Props> = ({ title, onPress }) => (
  <TouchableOpacity style={styles.btn} onPress={onPress}>
    <Text style={styles.text}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  btn: {
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: moderateScale(10),
    paddingVertical: verticalScale(12),
    alignItems: 'center',
  },
  text: { color: colors.textPrimary, fontWeight: '600', fontSize: moderateScale(16) },
});

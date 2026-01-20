import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';

import { colors } from '../../theme/colors';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import { typography } from '../../theme/typography';

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;

  buttonStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export const PrimaryButton: React.FC<Props> = ({
  title,
  onPress,
  loading,
  disabled,
  buttonStyle,
  textStyle,
}) => (
  <TouchableOpacity
    style={[styles.btn, buttonStyle, disabled && { opacity: 0.6 }]}
    onPress={onPress}
    disabled={disabled || loading}
  >
    {loading ? (
      <ActivityIndicator color={colors.white} />
    ) : (
      <Text style={[typography.buttonText, styles.text, textStyle]}>
        {title}
      </Text>
    )}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  btn: {
    backgroundColor: colors.primary,
    borderRadius: moderateScale(6),
    paddingVertical: verticalScale(12),
    alignItems: 'center',
  },
  text: {
    color: colors.white,
  },
});

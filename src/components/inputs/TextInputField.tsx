import React from 'react';
import { View, TextInput, Text, StyleSheet, useColorScheme } from 'react-native';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import { lightTheme, darkTheme } from '../../theme/theme';
import { typography } from '../../theme/typography';

type Props = {
  label: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  value: string;
  onChangeText: (t: string) => void;
  keyboardType?: 'default' | 'email-address' | 'numeric';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
};

export const TextInputField: React.FC<Props> = ({
  label,
  placeholder,
  secureTextEntry,
  value,
  onChangeText,
  keyboardType = 'default',
  leftIcon,
  rightIcon,
}) => {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? darkTheme : lightTheme;

  return (
    <View style={styles.container}>
      <Text
        style={[
          typography.subtitle,
          { color: colors.black, marginBottom: verticalScale(2) },
        ]}
      >
        {label}
      </Text>

      <View
        style={[
          styles.inputRow,
          { borderColor: colors.black, backgroundColor: colors.background },
        ]}
      >
        {leftIcon && <View style={styles.icon}>{leftIcon}</View>}

        <TextInput
          style={[
            typography.placeholder,
            styles.input,
            { color: colors.black },
          ]}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          secureTextEntry={secureTextEntry}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
        />

        {rightIcon && <View style={styles.icon}>{rightIcon}</View>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {  marginTop:verticalScale(14) },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(12),
  },
  input: {
    flex: 1,
    paddingVertical: verticalScale(12),
  },
  icon: { marginHorizontal: moderateScale(8) },
});

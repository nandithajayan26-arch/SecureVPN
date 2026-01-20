import React, { useRef } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

type Props = {
  value: string;
  onChange: (val: string) => void;
  length?: number;
};

export const OTPInput: React.FC<Props> = ({ value, onChange, length = 4 }) => {
  const inputs = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    const newOtp = value.split('');
    newOtp[index] = text;
    const joined = newOtp.join('').slice(0, length);
    onChange(joined);

    if (text && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !value[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      {Array.from({ length }).map((_, i) => (
        <TextInput
          key={i}
          ref={(ref) => {
            inputs.current[i] = ref;
          }}
          value={value[i] ?? ''}
          onChangeText={(text) => handleChange(text, i)}
          onKeyPress={(e) => handleKeyPress(e, i)}
          keyboardType="number-pad"
          maxLength={1}
          style={[typography.otpText, styles.input]}
          autoFocus={i === 0}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: moderateScale(9),
    marginVertical: verticalScale(20),

  },
  input: {
    width: moderateScale(44),
    height: moderateScale(40),
    borderBottomWidth: 2,
    borderColor: colors.primary,
    textAlign: 'center',
    color: colors.black,
  },
});

import React, { useEffect, useMemo, useState } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import { colors } from '../../theme/colors';
import { moderateScale, verticalScale } from '../../app/utils/scale';

type Props = { message: string; visible: boolean; onHide?: () => void; duration?: number };

export const Snackbar: React.FC<Props> = ({ message, visible, onHide, duration = 2500 }) => {
  const [opacity] = useState(new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }).start(() => {
        setTimeout(() => {
          Animated.timing(opacity, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }).start(onHide);
        }, duration);
      });
    }
  }, [visible, duration, onHide, opacity]);

  const containerStyle = useMemo(() => [styles.container, { opacity }], [opacity]);

  if (!visible) return null;
  return (
    <Animated.View style={containerStyle}>
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: moderateScale(16),
    right: moderateScale(16),
    bottom: verticalScale(24),
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(10),
    paddingHorizontal: moderateScale(12),
  },
  text: { color: colors.textPrimary },
});

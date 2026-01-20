import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { moderateScale } from '../../app/utils/scale';

export const Screen: React.FC<{ children: React.ReactNode; padded?: boolean }> = ({
  children,
  padded = true,
}) => (
  <SafeAreaView style={styles.safe}>
    <View style={[styles.container, padded && styles.padded]}>{children}</View>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1 },
  padded: { padding: moderateScale(16) },
});

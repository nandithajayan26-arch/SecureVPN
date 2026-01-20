import React, { useContext, useState } from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { colors } from '../../theme/colors';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { OutlineButton } from '../../components/buttons/OutlineButton';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import { AppContext } from '../../app/state/AppContext';

export const ConnectLocationScreen: React.FC = () => {
  const { state, dispatch } = useContext(AppContext);
  const [loading, setLoading] = useState(false);
  const last = state.lastLocation ?? 'Canada';

  const connect = async () => {
    setLoading(true);
    dispatch({ type: 'vpn/connect', payload: { location: last } });
    setTimeout(() => {
      dispatch({ type: 'vpn/connected', payload: { location: last } });
      setLoading(false);
    }, 1200);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Go Premium</Text>
      <Text
        style={[
          styles.status,
          {
            color:
              state.vpn.status === 'connected' ? colors.primary : colors.danger,
          },
        ]}
      >
        Status: {state.vpn.status === 'connected' ? 'Secure' : 'Not Secure'}
      </Text>
      <PrimaryButton
        title="Connect Location"
        onPress={connect}
        loading={loading}
      />
      <OutlineButton
        title="Disconnect"
        onPress={() => dispatch({ type: 'vpn/disconnect' })}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: moderateScale(16) },
  title: { color: colors.textPrimary, fontSize: moderateScale(20), fontWeight: '700', marginBottom: verticalScale(8) },
  status: { fontSize: moderateScale(14), marginBottom: verticalScale(16) },
});

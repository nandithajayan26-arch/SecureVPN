import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useThemeColors } from '../../theme/theme';
import { typography } from '../../theme/typography';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';

export const SmartDetailScreen: React.FC = () => {
  const theme = useThemeColors();
  const navigation = useNavigation();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Topbar */}
      <View style={styles.topbar}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <FontAwesome6 name="arrow-left-long" size={20} color={theme.black} />
        </TouchableOpacity>
        <View style={styles.titleRow}>
          <Text style={[typography.headingBold, { color: theme.black }]}>
            Smart detail
          </Text>
          <Image
            source={require('../../assets/images/smartDetail.png')}
            style={styles.smartDetailIcon}
          />
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View>
            <Text style={[typography.buttonText, { color: theme.black }]}>
              My subscription:
            </Text>
            <Text style={[typography.subtitle, { color: theme.gray }]}>
              1 Month
            </Text>
          </View>

          <TouchableOpacity>
            <Text style={[typography.placeholder, { color: theme.black }]}>
              Upgrade
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <View>
            <Text style={[typography.buttonText, { color: theme.black }]}>
              Expire On:
            </Text>
            <Text style={[typography.subtitle, { color: theme.gray }]}>
              27-Jan-2024
            </Text>
          </View>
          <TouchableOpacity>
            <Text style={[typography.buttonText, { color: theme.textPrimary }]}>
              Extend
            </Text>
          </TouchableOpacity>
        </View>

        {/* </View> */}

        {/* User Info */}
        <View style={styles.infoBlock}>
          <Text
            style={[
              typography.buttonText,
              styles.label,
              { color: theme.black },
            ]}
          >
            User ID
          </Text>
          <Text style={[typography.subtitle, { color: theme.gray }]}>
            26515
          </Text>
        </View>

        <View style={styles.infoBlock}>
          <Text
            style={[
              typography.buttonText,
              styles.label,
              { color: theme.black },
            ]}
          >
            My IP
          </Text>
          <Text style={[typography.subtitle, { color: theme.gray }]}>
            26.515.851.2
          </Text>
        </View>

        <View style={styles.locationBlock}>
          <View style={styles.infoBlock}>
            <Text
              style={[
                typography.buttonText,
                styles.label,
                { color: theme.black },
              ]}
            >
              Current Location
            </Text>
            <Text style={[typography.subtitle, { color: theme.gray }]}>
              Canada
            </Text>
          </View>
          <View style={styles.locationRow}>
            <Image
              source={require('../../assets/images/canada.png')}
              style={styles.flag}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: moderateScale(20) },
  topbar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(12),
    marginTop: verticalScale(12),
  },
  backBtn: {
    paddingRight: moderateScale(12),
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
    width: '100%',
    justifyContent: 'center',
  },
  smartDetailIcon: {
    width: moderateScale(24),
    height: moderateScale(24),
    resizeMode: 'contain',
  },
  card: {
    padding: moderateScale(20),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(12),
  },
  infoBlock: {
    marginBottom: verticalScale(12),
    flexDirection: 'row',
    gap: verticalScale(10),
  },
  locationBlock: {
    flexDirection: 'row',
    gap: verticalScale(10),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    marginBottom: verticalScale(4),
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(12),
  },
  flag: {
    width: moderateScale(21),
    height: moderateScale(15),
    resizeMode: 'contain',
  },
});

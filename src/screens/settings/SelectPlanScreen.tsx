import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useThemeColors } from '../../theme/theme';
import { typography } from '../../theme/typography';
import { moderateScale, scale, verticalScale } from '../../app/utils/scale';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import { colors } from '../../theme/colors';

export const SelectPlanScreen: React.FC = () => {
  const theme = useThemeColors();
  const navigation = useNavigation();
  const [selected, setSelected] = useState<'monthly' | 'yearly'>('monthly');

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
        <Text
          style={[typography.heading, styles.title, { color: theme.black }]}
        >
          Select plan
        </Text>
      </View>

      {/* Features */}
      <View
        style={[
          styles.featuresContainer,
          { backgroundColor: colors.transparentGray },
        ]}
      >
        <FeatureItem
          label="Ads blocker"
          icon={require('../../assets/images/blocker.png')}
        />
        <FeatureItem
          label="Fast server"
          icon={require('../../assets/images/flash.png')}
        />
        <FeatureItem
          label="24/7 support"
          icon={require('../../assets/images/support.png')}
        />
      </View>

      {/* Plans */}
      <TouchableOpacity
        style={[
          styles.planCard,
          selected === 'monthly' && {
            borderColor: theme.purple,
            borderWidth: 2,
          },
        ]}
        onPress={() => setSelected('monthly')}
      >
        <View style={styles.cardHeader}>
          <Text style={[typography.boldText, { color: theme.black }]}>
            $4.99/mth
          </Text>
          {selected === 'monthly' && (
            <FontAwesome6 name="check-circle" size={20} color={theme.purple} />
          )}
        </View>
        <View style={styles.row}>
          <Text style={[typography.smallBoldText, { color: theme.black }]}>
            Monthly plan
          </Text>
          <Text style={[typography.subText, { color: theme.gray }]}>
            Billed monthly
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.planCard,
          selected === 'yearly' && {
            borderColor: theme.purple,
            borderWidth: 2,
          },
        ]}
        onPress={() => setSelected('yearly')}
      >
        <View style={styles.cardHeader}>
          <Text style={[typography.boldText, { color: theme.black }]}>
            $60/mth
          </Text>
          {selected === 'yearly' && (
            <FontAwesome6 name="check-circle" size={20} color={theme.purple} />
          )}
        </View>
        <View style={styles.row}>
          <Text style={[typography.smallBoldText, { color: theme.black }]}>
            Yearly plan
          </Text>
          <Text style={[typography.subText, { color: theme.gray }]}>
            Billed annually
          </Text>
        </View>
      </TouchableOpacity>

      {/* Footer Links */}
      <View style={styles.footer}>
        <Text style={[typography.subtitle, { color: theme.purple }]}>
          Privacy Policy | Terms of Service
        </Text>
      </View>
    </View>
  );
};

const FeatureItem = ({ label, icon }: { label: string; icon: any }) => {
  const theme = useThemeColors();
  return (
    <View style={styles.featureRow}>
      <Text style={[typography.subText, { color: theme.black }]}>{label}</Text>
      <Image source={icon} style={styles.featureIcon} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: moderateScale(20) },

  topbar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(16),
  },
  backBtn: {
    paddingRight: moderateScale(12),
  },
  title: {
    fontSize: moderateScale(18),
    flex: 1,
    textAlign: 'center',
  },

  featuresContainer: {
    borderRadius: moderateScale(55.4),
    padding: moderateScale(20),
    marginBottom: verticalScale(20),
    marginVertical: verticalScale(15),
    marginHorizontal: scale(50),
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(12),
  },
  featureIcon: {
    width: moderateScale(24),
    height: moderateScale(24),
    resizeMode: 'contain',
  },

  planCard: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: moderateScale(12),
    padding: moderateScale(16),
    marginBottom: verticalScale(16),
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(8),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  footer: {
    marginTop: 'auto', // 👈 pushes footer to bottom
    alignItems: 'center',
    paddingVertical: verticalScale(12),
  },
});

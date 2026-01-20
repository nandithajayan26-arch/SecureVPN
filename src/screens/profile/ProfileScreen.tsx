import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../app/hooks/useAuth';
import { useThemeColors } from '../../theme/theme';
import { typography } from '../../theme/typography';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '../../app/navigation/types';

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<MainStackParamList>>();
  const { user, signOut } = useAuth();
  const theme = useThemeColors();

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
          style={[typography.buttonText, styles.title, { color: theme.black }]}
        >
          Profile
        </Text>
      </View>

      <View style={styles.infoBlock}>
        <Text
          style={[
            typography.buttonText,
            styles.label,
            { color: theme.textSecondary },
          ]}
        >
          Name
        </Text>
        <Text style={[typography.subtitle, { color: theme.textPrimary }]}>
          {user?.name ?? 'Unknown'}
        </Text>
      </View>

      <View style={styles.infoBlock}>
        <Text
          style={[
            typography.buttonText,
            styles.label,
            { color: theme.textSecondary },
          ]}
        >
          Email
        </Text>
        <Text style={[typography.subtitle, { color: theme.textPrimary }]}>
          {user?.email ?? 'Unknown'}
        </Text>
      </View>

      {/* Navigation Links */}
      <View style={styles.links}>
        <TouchableOpacity
          style={styles.linkRow}
          onPress={() => navigation.navigate('Settings' as never)}
        >
          <Text
            style={[
              typography.buttonText,
              styles.linkText,
              { color: theme.black },
            ]}
          >
            Settings
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkRow}
          onPress={() => navigation.navigate('Subscription' as never)}
        >
          <Text
            style={[
              typography.buttonText,
              styles.linkText,
              { color: theme.black },
            ]}
          >
            My subscription
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkRow}
          onPress={() => navigation.navigate('Plans')}
        >
          <Text
            style={[
              typography.buttonText,
              styles.linkText,
              { color: theme.black },
            ]}
          >
            Select plan
          </Text>
        </TouchableOpacity>
      </View>

      {/* Logout */}
      <TouchableOpacity
        style={[
          styles.actionPrimary,
          { backgroundColor: 'rgba(13, 110, 253, 0.7)' },
        ]}
        activeOpacity={0.9}
        onPress={signOut}
      >
        <View style={styles.actionLeft}>
          <Text
            style={[
              typography.buttonText,
              styles.actionText,
              { color: theme.white },
            ]}
          >
            Logout
          </Text>
          <Image
            source={require('../../assets/images/logout.png')}
            style={styles.icon}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: moderateScale(20) },
 topbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(8),
    marginBottom: verticalScale(8),
  },
   backBtn: {
    paddingVertical: moderateScale(8),
  },
  title: {
    textAlign: 'center',
    width:'100%'
  },

  infoBlock: {
    marginBottom: verticalScale(12),
  },
  label: {
    marginBottom: verticalScale(4),
  },

  links: {
    marginTop: verticalScale(20),
    gap: verticalScale(12),
  },
  linkRow: {
    paddingVertical: verticalScale(10),
  },
  linkText: {
    fontWeight: '600',
  },

  signout: {
    marginTop: verticalScale(24),
    borderWidth: 1,
    borderRadius: moderateScale(10),
    paddingVertical: verticalScale(12),
    alignItems: 'center',
  },
  signoutText: {
    fontWeight: '600',
  },
   actionPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(12),
     marginVertical: verticalScale(20),
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
  },
  actionText: {
    fontSize: moderateScale(14),
  },
  icon: { 
    width: moderateScale(24), 
    height: moderateScale(24), 
    resizeMode: 'contain',
   }, 
});

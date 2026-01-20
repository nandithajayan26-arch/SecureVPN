import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  Switch,
  StyleSheet,
  TouchableOpacity,
  Image
} from 'react-native';
import { useThemeColors } from '../../theme/theme';
import { typography } from '../../theme/typography';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import { save, load } from '../../app/storage/storage';
import { STORAGE_KEYS } from '../../app/storage/keys';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import { AuthContext } from '../../app/state/AuthContext';

type Prefs = {
  killSwitch: boolean;
  autoConnect: boolean;
  splitTunneling: boolean;
};

export const SettingsScreen: React.FC = () => {
  const theme = useThemeColors();
  const navigation = useNavigation();
  const { signOut } = useContext(AuthContext);
  const [prefs, setPrefs] = useState<Prefs>({
    killSwitch: false,
    autoConnect: true,
    splitTunneling: false,
  });

  useEffect(() => {
    (async () => {
      const p = await load<Prefs>(STORAGE_KEYS.preferences);
      if (p) setPrefs(p);
    })();
  }, []);

  const update = async (key: keyof Prefs, value: boolean) => {
    const next = { ...prefs, [key]: value };
    setPrefs(next);
    await save(STORAGE_KEYS.preferences, next);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Topbar: back arrow + title */}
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
          Setting
        </Text>
      </View>

      <View>
        {/* Kill Switch */}
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <Image
              source={require('../../assets/images/killSwitch.png')}
              style={styles.icon}
            />
            <Text
              style={[typography.body, styles.label, { color: theme.black }]}
            >
              Kill Switch
            </Text>
          </View>
          <Switch
            value={prefs.killSwitch}
            onValueChange={v => update('killSwitch', v)}
            trackColor={{ false: theme.gray, true: theme.textPrimary }}
            thumbColor={theme.white}
          />
        </View>

        {/* Auto Connect (when app start) */}
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <Image
              source={require('../../assets/images/autoConnect.png')}
              style={styles.icon}
            />
            <View>
              <Text
                style={[
                  typography.subText,
                  styles.label,
                  { color: theme.black },
                ]}
              >
                Auto Connect
              </Text>
              <Text style={[typography.body, { color: theme.textSecondary }]}>
                when app start
              </Text>
            </View>
          </View>
          <Switch
            value={prefs.autoConnect}
            onValueChange={v => update('autoConnect', v)}
            trackColor={{ false: theme.gray, true: theme.textPrimary }}
            thumbColor={theme.white}
          />
        </View>

        {/* Split tunneling (navigable) */}
        <TouchableOpacity
          style={styles.row}
          activeOpacity={0.8}
          onPress={() => {}}
        >
          <View style={styles.rowLeft}>
            <Image
              source={require('../../assets/images/split.png')}
              style={styles.icon}
            />
            <Text
              style={[
                typography.buttonText,
                styles.label,
                { color: theme.black },
              ]}
            >
              Split tunneling
            </Text>
          </View>
          <Icon name="angle-right" size={30} color={theme.black} />
        </TouchableOpacity>

        {/* Smart detail (navigable) */}
        <TouchableOpacity
          style={styles.row}
          activeOpacity={0.8}
          onPress={() => {
            navigation.navigate('SmartDetail' as never);
          }}
        >
          <View style={styles.rowLeft}>
            <Image
              source={require('../../assets/images/smartDetail.png')}
              style={styles.icon}
            />
            <Text
              style={[
                typography.buttonText,
                styles.label,
                { color: theme.black },
              ]}
            >
              Smart detail
            </Text>
          </View>
          <Icon name="angle-right" size={30} color={theme.black} />
        </TouchableOpacity>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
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

        {/* Help & Support */}
        <TouchableOpacity
          style={[styles.actionRow]}
          activeOpacity={0.9}
          onPress={() => {
            // navigation.navigate('Support');
          }}
        >
          <View style={styles.actionLeft}>
            <Image
              source={require('../../assets/images/messages.png')}
              style={styles.icon}
            />
            <Text
              style={[
                typography.buttonText,
                styles.actionText,
                { color: theme.black },
              ]}
            >
              Help & Support
            </Text>
          </View>
        </TouchableOpacity>

        {/* Join Telegram */}
        <TouchableOpacity style={[styles.actionRow]} onPress={() => {}}>
          <View style={styles.actionLeft}>
            <Image
              source={require('../../assets/images/telegram.png')}
              style={styles.icon}
            />
            <Text
              style={[
                typography.buttonText,
                styles.actionText,
                { color: theme.black },
              ]}
            >
              Join Telegram
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: moderateScale(20) },

  // Topbar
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
    flex: 1,
    textAlign: 'center',
  },

  // Card section
  card: {
    borderWidth: 1,
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(8),
    marginBottom: verticalScale(20),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(8),
    justifyContent: 'space-between',
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
  },
  label: {
    fontSize: moderateScale(14),
  },

  actions: {
    paddingVertical: verticalScale(20),
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(8),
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

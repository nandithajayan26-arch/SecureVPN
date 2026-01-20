import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Animated,
  Platform,
  PermissionsAndroid,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '../../theme/theme';
import { typography } from '../../theme/typography';
import { colors } from '../../theme/colors';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Geolocation from 'react-native-geolocation-service';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../../app/navigation/types';
import countries from 'i18n-iso-countries';
import en from 'i18n-iso-countries/langs/en.json';

// SVG components
import { SecureRingBackground } from '../../assets/svg/SecureRingBackground';
import { SecureRingLines } from '../../assets/svg/SecureRingLines';
import { SecureShieldIcon } from '../../assets/svg/SecureShieldIcon';
import AppLogoIcon from '../../assets/svg/AppLogo';
import Icon from 'react-native-vector-icons/FontAwesome';
import Banner from '../../assets/svg/Banner';
import CountryFlag from 'react-native-country-flag';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

type Props = BottomTabScreenProps<MainTabParamList, 'Home'>;

countries.registerLocale(en);

export const ConnectionSecureScreen: React.FC<Props> = () => {
  const theme = useThemeColors();

  const [secureState, setSecureState] = useState<boolean | null>(null);

  // progress text 0 -> 100
  const [progressText, setProgressText] = useState(0);

  // Location state
  const [country, setCountry] = useState('');
  const [ipAddress, setIpAddress] = useState('');
  const [isoCode, setIsoCode] = useState('');

  type NavigationProp = BottomTabNavigationProp<MainTabParamList, 'Home'>;
  const navigation = useNavigation<NavigationProp>();

  // animations
  const progressValue = useRef(new Animated.Value(0)).current; 
  const fillAnim = useRef(new Animated.Value(0)).current; 
  const progressAnim = useRef(new Animated.Value(0)).current; 

  const isChecking = secureState === null;
  const isSecure = secureState === true;

  // Request location permission
  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'We need your location to show VPN status',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const reverseGeocode = async (lat: number, lon: number) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
      );
      const data = await response.json();

      const code = (data.address?.country_code || 'us').toLowerCase();
      const englishName = countries.getName(code.toUpperCase(), 'en') || 'Unknown';

      setIsoCode(code);
      setCountry(englishName);

      await AsyncStorage.setItem('userLocationISO', code);
      await AsyncStorage.setItem('userLocation', englishName);
    } catch (err) {
      console.warn('Reverse geocoding failed:', err);
    }
  };

  useEffect(() => {
    const init = async () => {
      // Load stored info
      const storedIP = await AsyncStorage.getItem('userIP');
      const storedLocation = await AsyncStorage.getItem('userLocation');
      const storedISO = await AsyncStorage.getItem('userLocationISO');

      if (storedIP) setIpAddress(storedIP);
      if (storedLocation) setCountry(storedLocation);
      if (storedISO) setIsoCode(storedISO);

      // Start checking
      setSecureState(null);
      setProgressText(0);

      progressValue.setValue(0);
      fillAnim.setValue(0);
      progressAnim.setValue(0);
      const listenerId = progressValue.addListener(({ value }) => {
        setProgressText(Math.floor(value));
      });

      Animated.timing(progressValue, {
        toValue: 100,
        duration: 2200,
        useNativeDriver: false,
      }).start(async () => {
        progressValue.removeListener(listenerId);

        const storedStatus = await AsyncStorage.getItem('vpnStatus');
        const secure = storedStatus === 'secure';

        setSecureState(secure);

        Animated.parallel([
          Animated.timing(progressAnim, {
            toValue: secure ? 1 : 0.6,
            duration: 700,
            useNativeDriver: false,
          }),
          Animated.timing(fillAnim, {
            toValue: secure ? 1 : 0,
            duration: 700,
            useNativeDriver: false,
          }),
        ]).start();
      });

      // Location fetch
      const hasPermission = await requestLocationPermission();
      if (hasPermission) {
        Geolocation.getCurrentPosition(
          async pos => {
            const { latitude, longitude } = pos.coords;
            await reverseGeocode(latitude, longitude);
          },
          error => console.warn('Location error:', error.message),
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
      }
    };

    init();
  }, []);

  //  Ring progress while checking
 const ringProgress = Animated.divide(progressValue, 100);
  const interpolatedColor: Animated.AnimatedInterpolation<string> = fillAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#C6E0E8', '#1D9BF3'],
  });

  const ringStrokeColor =
    secureState === null ? '#1D9BF3' : secureState === true ? '#1D9BF3' : '#1EABEE';

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      {/* Top Bar */}
      <View style={[styles.tabBar, { backgroundColor: theme.background }]}>
        <AppLogoIcon width={24} height={24} />
        <View style={styles.countryRow}>
          <Text style={[typography.heading, styles.premium, { color: theme.black }]}>
            Go Premium
          </Text>
          <Image source={require('../../assets/images/diamonds.png')} style={styles.icon} />
        </View>
      </View>

      <View style={styles.container}>
        <Text style={[typography.buttonText, styles.status, { color: theme.textPrimary }]}>
          Status:{' '}
          <Text
            style={{
              color:
                secureState === null
                  ? theme.textSecondary
                  : secureState === true
                  ? colors.green
                  : colors.error,
            }}
          >
            {secureState === null ? 'Checking...' : secureState === true ? 'Secure' : 'Not Secure'}
          </Text>
        </Text>

        {/* Ring + Progress */}
        <View style={styles.progressWrapper}>
          <View style={styles.absolute}>
            <SecureRingBackground animatedFill={interpolatedColor} />
          </View>

          <View style={styles.absolute}>
            <SecureRingLines
              progressAnim={secureState === null ? (ringProgress as any) : progressAnim}
              stroke={ringStrokeColor}
            />
          </View>

          <View style={styles.center}>
            {secureState === null ? (
              <Text style={[typography.heading, { color: theme.textPrimary }]}>
                {progressText}%
              </Text>
            ) : (
              <SecureShieldIcon isSecure={secureState === true} />
            )}
          </View>
        </View>

        <Text style={[typography.body, styles.locationTitle, { color: theme.textSecondary }]}>
          Current Location
        </Text>

        {/* Location Card */}
        <TouchableOpacity
          style={[
            styles.locationCard,
            { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder },
          ]}
          onPress={() => navigation.navigate('SelectLocation' as never)}
          activeOpacity={0.85}
        >
          <View style={styles.iconRow}>
            {isoCode ? <CountryFlag isoCode={isoCode} size={32} /> : null}
            <Text style={[typography.buttonText, styles.country, { color: theme.black }]}>
              {country || 'Loading...'}
            </Text>
          </View>

          <View style={styles.gap}>
            <View style={styles.iconSection}>
              <Icon name="star" size={24} color={theme.starIcon} />
              <View style={{ marginLeft: moderateScale(10) }}>
                <Icon name="signal" size={20} color={theme.green} />
              </View>
            </View>
            <View style={styles.countryIcons}>
              <Icon name="chevron-right" size={20} color={theme.gray} />
            </View>
          </View>
        </TouchableOpacity>
      </View>

      {/* Promo Banner */}
      <View style={styles.banner}>
        <Banner width="100%" height={80} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },

  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: verticalScale(20),
  },

  container: {
    flex: 1,
    padding: moderateScale(16),
    justifyContent: 'center',
  },

  premium: {
    textAlign: 'center',
    marginBottom: verticalScale(8),
    marginRight: verticalScale(8),
  },

  status: {
    textAlign: 'center',
    marginBottom: verticalScale(8),
  },

  progressWrapper: {
    alignSelf: 'center',
    marginVertical: verticalScale(15),
    width: 185,
    height: 185,
    justifyContent: 'center',
    alignItems: 'center',
  },

  absolute: { position: 'absolute' },

  center: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },

  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: moderateScale(12),
    borderRadius: moderateScale(14),
    marginTop: verticalScale(8),
    justifyContent: 'space-between',
    borderWidth: 1,
    marginHorizontal: moderateScale(12),
  },

  countryRow: {
    flexDirection: 'row',
  },

  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  gap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '24%',
  },

  iconSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  icon: {
    width: moderateScale(24),
    height: moderateScale(24),
    marginRight: moderateScale(8),
  },

  country: {
    marginLeft: moderateScale(12),
  },

  locationTitle: {
    textAlign: 'center',
  },

  banner: {
    width: '100%',
    paddingHorizontal: moderateScale(20),
    top: moderateScale(20),
  },

  countryIcons: {
    alignItems: 'center',
    marginLeft: moderateScale(15),
  },
});

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';
import { useThemeColors } from '../../theme/theme';
import { typography } from '../../theme/typography';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import Icon from 'react-native-vector-icons/FontAwesome6';
import Fontisto from 'react-native-vector-icons/Fontisto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainTabParamList } from '../../app/navigation/types';
import { colors } from '../../theme/colors';
import { LocationCard } from '../../components/layout/LocationCard';

export const SelectLocationScreen: React.FC = () => {
  const theme = useThemeColors();
  const navigation = useNavigation<NativeStackNavigationProp<MainTabParamList>>();

  const [activeTab, setActiveTab] = useState<'all' | 'favourite'>('all');
  const [freeServers, setFreeServers] = useState<any[]>([]);
  const [paidServers, setPaidServers] = useState<any[]>([]);
  const [favourites, setFavourites] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const seedServers = async () => {
      const free = [
        { name: 'Canada', code: 'ca' },
        { name: 'United States', code: 'us' },
        { name: 'Russia', code: 'ru' },
      ];
      const paid = [
        { name: 'Bahrain', code: 'bh' },
        { name: 'Australia', code: 'au' },
        { name: 'Germany', code: 'de' },
      ];

      await AsyncStorage.setItem('freeServers', JSON.stringify(free));
      await AsyncStorage.setItem('paidServers', JSON.stringify(paid));

      const fav = await AsyncStorage.getItem('favouriteServers');
      if (!fav)
        await AsyncStorage.setItem('favouriteServers', JSON.stringify([]));
    };

    seedServers();
  }, []);

  useEffect(() => {
    if (activeTab === 'favourite') {
      (async () => {
        const fav = await AsyncStorage.getItem('favouriteServers');
        setFavourites(JSON.parse(fav || '[]'));
      })();
    }
  }, [activeTab]);

  const loadServers = useCallback(async () => {
    const free = await AsyncStorage.getItem('freeServers');
    const paid = await AsyncStorage.getItem('paidServers');
    const fav = await AsyncStorage.getItem('favouriteServers');

    setFreeServers(JSON.parse(free || '[]'));
    setPaidServers(JSON.parse(paid || '[]'));
    setFavourites(JSON.parse(fav || '[]'));
  }, []);

  useEffect(() => {
    loadServers();
  }, [loadServers]);

  const toggleFavourite = useCallback(async (server: any) => {
    const fav = await AsyncStorage.getItem('favouriteServers');
    const favList = JSON.parse(fav || '[]');

    const exists = favList.some((item: any) => item.code === server.code);

    const updated = exists
      ? favList.filter((item: any) => item.code !== server.code)
      : [...favList, server];

    await AsyncStorage.setItem('favouriteServers', JSON.stringify(updated));
    setFavourites(updated);
  }, []);

  const normalizedSearch = search.trim().toLowerCase();

  const filterServers = useCallback(
    (servers: any[]) => {
      if (!normalizedSearch) return servers;
      return servers.filter(s => s.name.toLowerCase().includes(normalizedSearch));
    },
    [normalizedSearch]
  );

  const filteredFree = useMemo(() => filterServers(freeServers), [freeServers, filterServers]);
  const filteredPaid = useMemo(() => filterServers(paidServers), [paidServers, filterServers]);
  const filteredFav = useMemo(() => filterServers(favourites), [favourites, filterServers]);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Topbar */}
      <View style={styles.topbar}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Icon name="arrow-left-long" size={20} color={theme.black} />
        </TouchableOpacity>

        <Text
          style={[typography.buttonText, styles.title, { color: theme.black }]}
        >
          Select Location
        </Text>

        <View style={styles.rightSpacer} />
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={styles.tab}
          onPress={() => setActiveTab('all')}
          activeOpacity={0.8}
        >
          <Text style={[typography.buttonText, { color: theme.textPrimary }]}>
            All Locations
          </Text>
          {activeTab === 'all' && <View style={styles.tabIndicator} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          onPress={() => setActiveTab('favourite')}
          activeOpacity={0.8}
        >
          <Text style={[typography.buttonText, { color: theme.textPrimary }]}>
            Favourite Locations
          </Text>
          {activeTab === 'favourite' && <View style={styles.tabIndicator} />}
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <Fontisto name="search" size={18} color={theme.gray} />
        <TextInput
          placeholder="Search Server"
          placeholderTextColor={theme.gray}
          style={[
            typography.buttonText,
            styles.searchInput,
            { color: theme.black },
          ]}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[styles.scroll, { flexGrow: 1 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* ALL TAB */}
        {activeTab === 'all' && (
          <>
            <Text
              style={[
                typography.buttonText,
                styles.sectionTitle,
                { color: theme.black },
              ]}
            >
              Free Servers
            </Text>

            {filteredFree.length === 0 ? (
              <Text
                style={[
                  typography.buttonText,
                  styles.emptyText,
                  { color: theme.gray },
                ]}
              >
                ⚠️ Search location not found.
              </Text>
            ) : (
              filteredFree.map(item => {
                const isFav = !!favourites.find(f => f.code === item.code);
                return (
                  <LocationCard
                    key={item.code}
                    country={item.name}
                    isoCode={item.code}
                    isFavourite={isFav}
                    starColor={isFav ? '#FFD700' : theme.gray}
                    onToggleFavourite={() => toggleFavourite(item)}
                    onPress={() =>
                      navigation.navigate('ConnectionSecure' as never)
                    }
                  />
                );
              })
            )}

            <Text
              style={[
                typography.buttonText,
                styles.sectionTitle,
                { color: theme.black },
              ]}
            >
              Paid Servers
            </Text>

            <Image
              source={require('../../assets/images/subscribe.png')}
              style={styles.banner}
              resizeMode="cover"
            />

            {filteredPaid.length === 0 ? (
              <Text
                style={[
                  typography.buttonText,
                  styles.emptyText,
                  { color: theme.gray },
                ]}
              >
               ⚠️  Search location not found.
              </Text>
            ) : (
              filteredPaid.map(item => {
                const isFav = !!favourites.find(f => f.code === item.code);
                return (
                  <LocationCard
                    key={item.code}
                    country={item.name}
                    isoCode={item.code}
                    isFavourite={isFav}
                    starColor={isFav ? '#FFD700' : theme.gray}
                    onToggleFavourite={() => toggleFavourite(item)}
                    onPress={() =>
                      navigation.navigate('ConnectionSecure' as never)
                    }
                  />
                );
              })
            )}
          </>
        )}

        {/* FAVOURITE TAB */}
        {activeTab === 'favourite' && (
          <>
            {favourites.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={[typography.body, { color: theme.textSecondary }]}>
                  No favourites yet.
                </Text>
              </View>
            ) : filteredFav.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={[typography.buttonText, { color: theme.gray }]}>
                 ⚠️ Search location not found.
                </Text>
              </View>
            ) : (
              filteredFav.map(item => (
                <LocationCard
                  key={item.code}
                  country={item.name}
                  isoCode={item.code}
                  isFavourite
                  starColor="#FFD700"
                  onToggleFavourite={() => toggleFavourite(item)}
                  onPress={() =>
                    navigation.navigate('ConnectionSecure' as never)
                  }
                />
              ))
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },

  topbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(16),
    paddingVertical: verticalScale(12),
  },
  backBtn: {
    width: moderateScale(40),
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  rightSpacer: {
    width: moderateScale(40),
  },

  tabs: {
    flexDirection: 'row',
    paddingHorizontal: moderateScale(16),
    marginBottom: verticalScale(10),
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: verticalScale(10),
  },
  tabIndicator: {
    marginTop: verticalScale(8),
    width: '100%',
    height: 2,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: moderateScale(16),
    paddingHorizontal: moderateScale(12),
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: colors.gray,
    height: moderateScale(42),
    marginBottom: verticalScale(10),
  },
  searchInput: {
    marginLeft: moderateScale(8),
    flex: 1,
  },

  scroll: {
    paddingHorizontal: moderateScale(16),
    paddingBottom: verticalScale(30),
  },

  sectionTitle: {
    marginTop: verticalScale(10),
    marginBottom: verticalScale(8),
  },

  banner: {
    width: '100%',
    height: verticalScale(80),
    borderRadius: moderateScale(12),
    marginBottom: verticalScale(12),

  },

  emptyText: {
    marginVertical: verticalScale(8),
  },

  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(40),
  },
});

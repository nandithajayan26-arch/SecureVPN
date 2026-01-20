import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { FlatList, TouchableOpacity } from 'react-native-gesture-handler';
import { colors } from '../../theme/colors';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import { getCountryItems } from '../../services/countries/countries';
import CountryFlag from 'react-native-country-flag';
import { save, load } from '../../app/storage/storage';
import { STORAGE_KEYS } from '../../app/storage/keys';

type FavouriteMap = Record<string, boolean>;

export const LocationListScreen: React.FC = () => {
  const [query, setQuery] = useState('');
  const [favourites, setFavourites] = useState<FavouriteMap>({});

  useEffect(() => {
    (async () => {
      const fav = await load<FavouriteMap>(STORAGE_KEYS.favourites);
      if (fav) setFavourites(fav);
    })();
  }, []);

  const countries = useMemo(() => getCountryItems(), []);
  const filtered = useMemo(
    () => countries.filter(c => c.name.toLowerCase().includes(query.toLowerCase())),
    [countries, query]
  );

  const toggleFav = async (code: string) => {
    const next = { ...favourites, [code]: !favourites[code] };
    setFavourites(next);
    await save(STORAGE_KEYS.favourites, next);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Location</Text>

      <View style={styles.tabs}>
        <Text style={[styles.tab, styles.activeTab]}>All Locations</Text>
        <Text style={styles.tab}>Favourite Locations</Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search Server"
        placeholderTextColor={colors.textSecondary}
        value={query}
        onChangeText={setQuery}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <CountryFlag isoCode={item.code} size={18} />
            <Text style={styles.country}>{item.name}</Text>
            <TouchableOpacity onPress={() => toggleFav(item.code)}>
              <Text style={[styles.fav, favourites[item.code] && { color: colors.primary }]}>
                {favourites[item.code] ? '★' : '☆'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
      />

      <TouchableOpacity style={styles.premium}>
        <Text style={styles.premiumText}>Go Premium</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: moderateScale(16) },
  title: { color: colors.textPrimary, fontSize: moderateScale(20), fontWeight: '700', marginBottom: verticalScale(12) },
  tabs: { flexDirection: 'row', marginBottom: verticalScale(8), gap: moderateScale(12) },
  tab: { color: colors.textSecondary },
  activeTab: { color: colors.textPrimary, fontWeight: '600' },
  search: {
    backgroundColor: colors.inputBg, color: colors.textPrimary, borderRadius: moderateScale(8),
    paddingHorizontal: moderateScale(12), paddingVertical: verticalScale(10), marginBottom: verticalScale(12),
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: verticalScale(10) },
  country: { color: colors.textPrimary, flex: 1, marginLeft: moderateScale(10) },
  fav: { color: colors.textSecondary, fontSize: moderateScale(18) },
  sep: { height: 1, backgroundColor: colors.border },
  premium: {
    marginTop: verticalScale(12), borderWidth: 1, borderColor: colors.border, borderRadius: moderateScale(8),
    paddingVertical: verticalScale(10), alignItems: 'center',
  },
  premiumText: { color: colors.textPrimary, fontWeight: '600' },
});

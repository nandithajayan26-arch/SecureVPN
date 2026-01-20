import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { colors } from '../../theme/colors';
import { moderateScale, verticalScale } from '../../app/utils/scale';
import CountryFlag from 'react-native-country-flag';
import { getCountryItems } from '../../services/countries/countries';
import { STORAGE_KEYS } from '../../app/storage/keys';
import { load } from '../../app/storage/storage';

type FavouriteMap = Record<string, boolean>;

export const FavouriteLocationsScreen: React.FC = () => {
  const [query, setQuery] = useState('');
  const [favourites, setFavourites] = useState<FavouriteMap>({});
  useEffect(() => { (async () => {
    const fav = await load<FavouriteMap>(STORAGE_KEYS.favourites);
    if (fav) setFavourites(fav);
  })(); }, []);

  const countries = useMemo(() => getCountryItems(), []);
  const filtered = useMemo(
    () => countries.filter(c => favourites[c.code] && c.name.toLowerCase().includes(query.toLowerCase())),
    [countries, favourites, query]
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favourite Locations</Text>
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
            <Text style={[styles.fav, { color: colors.primary }]}>★</Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        ListEmptyComponent={<Text style={styles.empty}>No favourites yet.</Text>}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: moderateScale(16),
  },
  title: {
    color: colors.textPrimary,
    fontSize: moderateScale(20),
    fontWeight: '700',
    marginBottom: verticalScale(12),
  },
  search: {
    backgroundColor: colors.inputBg,
    color: colors.textPrimary,
    borderRadius: moderateScale(8),
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(10),
    marginBottom: verticalScale(12),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(10),
  },
  country: {
    color: colors.textPrimary,
    flex: 1,
    marginLeft: moderateScale(10),
  },
  fav: { fontSize: moderateScale(18) },
  sep: { height: 1, backgroundColor: colors.border },
  empty: {
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: verticalScale(12),
  },
});

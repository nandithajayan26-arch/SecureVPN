import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import CountryFlag from 'react-native-country-flag';
import Icon from 'react-native-vector-icons/FontAwesome';
import { moderateScale } from '../../app/utils/scale';
import { useThemeColors } from '../../theme/theme';
import { typography } from '../../theme/typography';

type Props = {
  country: string;
  isoCode: string;
  isFavourite?: boolean;
  starColor?: string; 
  onPress?: () => void;
  onToggleFavourite?: () => void;
};

export const LocationCard: React.FC<Props> = ({
  country,
  isoCode,
  isFavourite,
  starColor,
  onPress,
  onToggleFavourite,
}) => {
  const theme = useThemeColors();

  return (
    <TouchableOpacity
      style={[
        styles.locationCard,
        {
          backgroundColor: theme.cardBackground,
          borderColor: theme.cardBorder,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.iconRow}>
        <CountryFlag isoCode={isoCode} size={32} />
        <Text
          style={[
            typography.buttonText,
            styles.country,
            { color: theme.black },
          ]}
        >
          {country}
        </Text>
      </View>

      <View style={styles.gap}>
        <View style={{ marginLeft: moderateScale(10) }}>
          <Icon name="signal" size={20} color={theme.green} />
        </View>

        <TouchableOpacity
          onPress={e => {
            e.stopPropagation();
            onToggleFavourite?.();
          }}
          activeOpacity={0.7}
        >
          <Icon
            name={isFavourite ? 'star' : 'star-o'}
            size={24}
            color={starColor ?? (isFavourite ? theme.starIcon : theme.gray)}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: moderateScale(12),
    borderRadius: moderateScale(14),
    justifyContent: 'space-between',
    borderWidth: 1,
    marginBottom: moderateScale(12),
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gap: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '30%',
    justifyContent: 'space-evenly',
  },
  country: {
    marginLeft: moderateScale(8),
  },
});

import { getNames, getCode } from 'country-list';

export type CountryItem = { name: string; code: string; tier: 'free' | 'fast' | 'paid' };
const freeDefaults = ['Canada', 'United States', 'Russia'];

export const getCountryItems = (): CountryItem[] =>
  getNames().map(name => ({
    name,
    code: getCode(name) ?? 'US',
    tier: freeDefaults.includes(name) ? 'free' : 'paid',
  }));

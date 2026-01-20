export type User = { id: string; name: string; email: string };
export type SubscriptionPlan = 'free' | 'monthly' | 'yearly';
export type Preferences = { killSwitch: boolean; autoConnect: boolean; splitTunneling: boolean };
export type CountryTier = 'free' | 'fast' | 'paid';
export type CountryItem = { name: string; code: string; tier: CountryTier };

import AsyncStorage from '@react-native-async-storage/async-storage';

export async function save<T>(key: string, value: T) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}
export async function load<T>(key: string): Promise<T | null> {
  const v = await AsyncStorage.getItem(key);
  return v ? (JSON.parse(v) as T) : null;
}
export async function remove(key: string) {
  await AsyncStorage.removeItem(key);
}

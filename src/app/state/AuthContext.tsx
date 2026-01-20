import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type User = {
  name: string;
  email: string;
  password: string;
};

type AuthContextType = {
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  user: User | null;
};

export const AuthContext = createContext<AuthContextType>({
  signIn: async () => false,
  signUp: async () => {},
  signOut: async () => {},
  user: null,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      const storedUser = await AsyncStorage.getItem('currentUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    };
    loadUser();
  }, []);
const signUp = async (name: string, email: string, password: string) => {
  const accountsRaw = await AsyncStorage.getItem('accounts');
  const accounts: User[] = accountsRaw ? JSON.parse(accountsRaw) : [];

  if (accounts.find((acc) => acc.email === email)) {
    throw new Error('Account already exists');
  }

  const newAccount: User = { name, email, password };
  accounts.push(newAccount);

  await AsyncStorage.setItem('accounts', JSON.stringify(accounts));
  await AsyncStorage.setItem('currentUser', JSON.stringify(newAccount));

  //  Only signup sets welcome flag
  await AsyncStorage.setItem('showWelcomeScreen', 'true');

  setUser(newAccount);
};
const signIn = async (email: string, password: string) => {
  const accountsRaw = await AsyncStorage.getItem('accounts');
  const accounts: User[] = accountsRaw ? JSON.parse(accountsRaw) : [];

  const found = accounts.find(
    (acc) => acc.email === email && acc.password === password
  );

  if (found) {
    await AsyncStorage.setItem('currentUser', JSON.stringify(found));
    setUser(found); 
    return true;
  }

  return false;
};

  const signOut = async () => {
    await AsyncStorage.removeItem('currentUser');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ signIn, signUp, signOut, user }}>
      {children}
    </AuthContext.Provider>
  );
};

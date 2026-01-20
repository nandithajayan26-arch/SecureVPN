import React, { createContext, useEffect, useMemo, useReducer } from 'react';
import { STORAGE_KEYS } from '../storage/keys';
import { load, save } from '../storage/storage';
import { appReducer, initialAppState, AppAction, AppState } from './reducers/appReducer';

type AppContextValue = {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
};

export const AppContext = createContext<AppContextValue>({} as any);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialAppState);

  useEffect(() => {
    (async () => {
      const vpn = await load<AppState['vpn']>(STORAGE_KEYS.vpnState);
      const lastLocation = await load<string | null>(STORAGE_KEYS.lastLocation);
      if (vpn || lastLocation) {
        dispatch({
          type: 'hydrate',
          payload: {
            vpn: vpn ?? undefined,
            lastLocation: lastLocation ?? undefined,
          },
        });
      }
    })();
  }, []);

  useEffect(() => { save(STORAGE_KEYS.vpnState, state.vpn); }, [state.vpn]);
  useEffect(() => { save(STORAGE_KEYS.lastLocation, state.lastLocation); }, [state.lastLocation]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

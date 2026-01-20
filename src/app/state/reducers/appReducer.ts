export type VpnState = { status: 'disconnected' | 'connecting' | 'connected'; location?: string | null };
export type AppState = { vpn: VpnState; lastLocation: string | null };

export const initialAppState: AppState = {
  vpn: { status: 'disconnected', location: null },
  lastLocation: null,
};

type HydratePayload = Partial<AppState>;
export type AppAction =
  | { type: 'hydrate'; payload: HydratePayload }
  | { type: 'vpn/connect'; payload: { location: string } }
  | { type: 'vpn/connected'; payload: { location: string } }
  | { type: 'vpn/disconnect' }
  | { type: 'location/setLast'; payload: { location: string } };

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'hydrate':
      return {
        vpn: action.payload.vpn ?? state.vpn,
        lastLocation: action.payload.lastLocation ?? state.lastLocation,
      };
    case 'vpn/connect':
      return { ...state, vpn: { status: 'connecting', location: action.payload.location } };
    case 'vpn/connected':
      return { ...state, vpn: { status: 'connected', location: action.payload.location } };
    case 'vpn/disconnect':
      return { ...state, vpn: { status: 'disconnected', location: null } };
    case 'location/setLast':
      return { ...state, lastLocation: action.payload.location };
    default:
      return state;
  }
}

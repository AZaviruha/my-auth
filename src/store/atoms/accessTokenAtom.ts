import { getDefaultStore } from 'jotai';
import { atomWithStorage, unwrap } from 'jotai/utils';
import * as Keychain from 'react-native-keychain';

export const keychainStore = {
  async saveToken(token: string) {
    await Keychain.setGenericPassword('accessToken', token, {
      service: 'com.myauth.auth',
    });
  },

  async getToken() {
    const credentials = await Keychain.getGenericPassword({
      service: 'com.myauth.auth',
    });

    return credentials ? credentials.password : null;
  },

  async clearToken() {
    await Keychain.resetGenericPassword({ service: 'com.myauth.auth' });
  },
};

const storage = {
  getItem: async (_: string) => {
    return await keychainStore.getToken();
  },
  setItem: async (_: string, value: string | null | undefined) => {
    if (value == null) {
      await keychainStore.clearToken();
    } else {
      await keychainStore.saveToken(value);
    }
  },
  removeItem: async (_: string) => {
    await keychainStore.clearToken();
  },
};

const baseAtom = atomWithStorage<string | null | undefined>(
  'access_token',
  undefined,
  storage,
);
const PENDING = 'PENDING';

export const isAuthPending = (value: unknown): value is 'PENDING' =>
  value === PENDING;

export const accessTokenAtom = unwrap(baseAtom, (prev) =>
  prev === undefined ? PENDING : prev,
);

// ========================================== //

/**
 * Used to get token outside React.
 * TODO: replace `fetch` by axios, add an interceptor to inject `Bearer <token>`
 */

export const getAccessToken = async (): Promise<string | null> => {
  const store = getDefaultStore();
  const token = store.get(accessTokenAtom) ?? null;

  if (isAuthPending(token)) {
    return (await store.get(accessTokenAtom)) ?? null;
  }

  return token;
};

export const clearAccessToken = () => {
  const store = getDefaultStore();
  return store.set(accessTokenAtom, null);
};

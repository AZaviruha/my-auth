import { atom, getDefaultStore } from 'jotai';
import { AuthStore } from '../authStore';

export const accessTokenAtom = atom<string | null>(null);

accessTokenAtom.onMount = (setAtom) => {
  const run = async () => {
    const token = await AuthStore.getToken();
    if (token != null) {
      setAtom(token);
    }
  };

  void run();
};

/**
 * Used to get token outside React.
 */
export const getAccessToken = () => {
  const store = getDefaultStore();
  return store.get(accessTokenAtom);
};

export const clearAccessToken = () => {
  const store = getDefaultStore();
  return store.set(accessTokenAtom, null);
};

import { atomWithStorage, createJSONStorage } from 'jotai/utils';
import { createMMKV } from 'react-native-mmkv';

const mmkvStorage = createMMKV();
const storage = createJSONStorage<UserProfile | null>(() => ({
  getItem: (key: string) => mmkvStorage.getString(key) || null,
  setItem: (key: string, value: string) => mmkvStorage.set(key, value),
  removeItem: (key: string) => mmkvStorage.remove(key),
}));

export interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
}

export const userAtom = atomWithStorage<UserProfile | null>(
  'user_profile',
  null,
  storage,
);

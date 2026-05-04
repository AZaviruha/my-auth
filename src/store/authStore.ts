import * as Keychain from 'react-native-keychain';

export const AuthStore = {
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

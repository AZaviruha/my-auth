import { useAtom, useSetAtom } from 'jotai';
import React from 'react';
import { useCreateTokenMutation } from '@/hooks/api';
import { AuthStore, accessTokenAtom, userAtom } from '@/store';

export const useAuth = () => {
  const [accessToken, setAccessToken] = useAtom(accessTokenAtom);
  const setUser = useSetAtom(userAtom);
  const isAuthenticated = accessToken != null;
  const createTokenMutation = useCreateTokenMutation({});

  // ========================================== //
  //                  HANDLERS                  //
  // ========================================== //

  const saveAccessToken = React.useCallback(
    async (token: string) => {
      await AuthStore.saveToken(token);
      setAccessToken(token);
    },
    [setAccessToken],
  );

  const clearAccessToken = React.useCallback(async () => {
    await AuthStore.clearToken();
    setAccessToken(null);
  }, [setAccessToken]);

  const resetAuthError = React.useCallback(() => {
    if (createTokenMutation.isError) {
      createTokenMutation.reset();
    }
  }, [createTokenMutation.isError, createTokenMutation.reset]);

  const login = React.useCallback(
    async ({ username, password }: { username: string; password: string }) => {
      try {
        const result = await createTokenMutation.mutateAsync({
          username,
          password,
        });

        await saveAccessToken(result.accessToken);
        setUser({
          id: result.id,
          firstName: result.firstName,
          lastName: result.lastName,
        });
      } catch {
        await clearAccessToken();
        setUser(null);
      }
    },
    [
      createTokenMutation.mutateAsync,
      saveAccessToken,
      clearAccessToken,
      setUser,
    ],
  );

  const logout = React.useCallback(async () => {
    await clearAccessToken();
    setUser(null);
  }, [clearAccessToken, setUser]);

  // ========================================== //

  return {
    saveAccessToken,
    clearAccessToken,
    resetAuthError,
    login,
    logout,
    isAuthenticated,
    isError: createTokenMutation.isError,
  };
};

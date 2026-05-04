import { useAtom, useSetAtom } from 'jotai';
import React from 'react';
import { useCreateTokenMutation } from '@/hooks/api';
import { accessTokenAtom, isAuthPending, userAtom } from '@/store';

export const useAuth = () => {
  const [isInitialized, setIsInitialized] = React.useState(false);
  const [accessToken, setAccessToken] = useAtom(accessTokenAtom);
  const setUser = useSetAtom(userAtom);
  const isAuthenticated = accessToken != null && !isAuthPending(accessToken);
  const createTokenMutation = useCreateTokenMutation({});

  // ========================================== //
  //                  HANDLERS                  //
  // ========================================== //

  const saveAccessToken = React.useCallback(
    async (token: string) => {
      await setAccessToken(token);
    },
    [setAccessToken],
  );

  const clearAccessToken = React.useCallback(async () => {
    await setAccessToken(null);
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

        setUser({
          id: result.id,
          firstName: result.firstName,
          lastName: result.lastName,
        });
        await saveAccessToken(result.accessToken);
        setIsInitialized(true);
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
  //                  EFFECTS                   //
  // ========================================== //

  /**
   * Avoid flickering login page, before token is loaded from a storage
   */
  const isInitializedRef = React.useRef(false);
  React.useEffect(() => {
    if (!isInitializedRef.current) {
      if (!isAuthPending(accessToken)) {
        isInitializedRef.current = true;
        setIsInitialized(true);
      }
    }
  }, [accessToken]);

  // ========================================== //

  return {
    saveAccessToken,
    clearAccessToken,
    resetAuthError,
    login,
    logout,
    isAuthenticated,
    isError: createTokenMutation.isError,
    isPending: !isInitialized || createTokenMutation.isPending,
  };
};

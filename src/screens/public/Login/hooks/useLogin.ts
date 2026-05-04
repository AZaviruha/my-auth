import { useAppForm } from '@/components/form';
import { useAuth } from '@/hooks';
import { getDefaultValues } from './constants';
import { LoginFormSchema } from './validation';

const DEFAULT_VALUES = getDefaultValues();

export const useLogin = () => {
  const { login, resetAuthError, isError: isAuthError } = useAuth();

  const form = useAppForm({
    defaultValues: DEFAULT_VALUES,
    validators: {
      onSubmit: LoginFormSchema,
    },
    listeners: {
      /**
       * Hides error banner after user starts typing again.
       */
      onChange: () => {
        resetAuthError();
      },
    },
    onSubmit: async ({ value }) => {
      await login(value);
    },
  });

  // ========================================== //

  return {
    form,
    isAuthError,
  };
};

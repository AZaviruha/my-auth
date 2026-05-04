import { createFormHook } from '@tanstack/react-form';
import { fieldContext, formContext, TextField } from '../fields';

export const { useAppForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    TextField,
  },
  formComponents: {},
});

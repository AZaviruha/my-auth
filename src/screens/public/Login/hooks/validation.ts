import { z } from 'zod';
import { ErrorMessages } from '@/components/form';

export const LoginFormSchema = z.object({
  // username: z.string({
  //   error: (value) => {
  //     if (value.input == null) {
  //       return ErrorMessages.required;
  //     }
  //
  //     return (value.input as string).length === 0
  //       ? ErrorMessages.required
  //       : ErrorMessages.invalid('Username');
  //   },
  // }),
  username: z
    .string()
    .min(1, ErrorMessages.required)
    .min(5, ErrorMessages.invalid('Username')),
  password: z
    .string()
    .min(1, ErrorMessages.required)
    .min(5, ErrorMessages.invalid('Password')),
});

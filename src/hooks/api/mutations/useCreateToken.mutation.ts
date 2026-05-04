import { useMutation } from '@tanstack/react-query';
import { queryClient } from '../queryClient';
import { type CreateTokenRequest, createToken } from '../queryFns';
import { tokenKeys } from '../queryKeys';

export interface CreateTokenProps {
  onSuccess?: () => void;
}

export interface CreateTokenResponse {
  accessToken: string;
  id: number;
  firstName: string;
  lastName: string;
}

export const useCreateTokenMutation = ({ onSuccess }: CreateTokenProps) => {
  return useMutation({
    mutationFn: async (request: CreateTokenRequest) => {
      const response = await createToken(request);
      if (response.status === 200) {
        return (await response.json()) as CreateTokenResponse;
      }

      throw new Error('Invalid credentials');
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: tokenKeys.all,
      });

      onSuccess?.();
    },
  });
};

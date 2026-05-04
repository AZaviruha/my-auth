import { queryURLs } from './queryURLs';

export interface CreateTokenRequest {
  username: string;
  password: string;
}

export const createToken = async (request: CreateTokenRequest) => {
  return await fetch(queryURLs.createToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...request,
      // expiresInMins: 30, // optional, defaults to 60
    }),
    credentials: 'include', // Include cookies (e.g., accessToken) in the request
  });
};

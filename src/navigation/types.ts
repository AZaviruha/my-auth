import { AppRoutes } from './routes.js';

export interface RootStackParamList {
  [AppRoutes.Home]: undefined;
  [AppRoutes.Login]: undefined;
  [AppRoutes.Profile]: { userId: string };
}

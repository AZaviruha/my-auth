import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '@/hooks';
import { Home, Login, Profile } from '@/screens';
import { AppRoutes } from './routes';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Stack.Navigator>
      {/* Unauthorized routes */}
      {!isAuthenticated && (
        <Stack.Group screenOptions={{ headerShown: false }}>
          <Stack.Screen name={AppRoutes.Home} component={Home} />
          <Stack.Screen name={AppRoutes.Login} component={Login} />
        </Stack.Group>
      )}

      {/* Authorized routes */}
      {isAuthenticated && (
        <Stack.Group screenOptions={{ headerShown: false }}>
          <Stack.Screen name={AppRoutes.Profile} component={Profile} />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
};

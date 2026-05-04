import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Spinner } from '@/components/Spinner';
import { useAuth } from '@/hooks';
import { Home, Login, Profile } from '@/screens';
import { AppRoutes } from './routes';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const { isAuthenticated, isPending } = useAuth();

  if (isPending) {
    return <Spinner />;
  }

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

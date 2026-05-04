import { type NavigationProp, useNavigation } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';
import { WButton } from '@/components';
import { AppRoutes, type RootStackParamList } from '@/navigation';

export const Home = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <View style={styles.root}>
      <WButton
        variant="primary"
        onPress={() => {
          navigation.navigate(AppRoutes.Login);
        }}
      >
        Go to login
      </WButton>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    padding: 12,
  },
});

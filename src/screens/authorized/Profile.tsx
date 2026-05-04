import { useAtomValue } from 'jotai';
import { StyleSheet, Text, View } from 'react-native';
import { WButton } from '@/components';
import { useAuth } from '@/hooks';
import { userAtom } from '@/store';
import { Fonts } from '@/theme';

export const Profile = () => {
  const user = useAtomValue(userAtom);
  const { logout } = useAuth();

  return (
    <View style={styles.root}>
      <Text style={styles.title}>
        Hi, {user?.firstName} {user?.lastName}!
      </Text>

      <WButton
        variant="secondary"
        onPress={() => {
          void logout();
        }}
      >
        Logout
      </WButton>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    display: 'flex',
    gap: 32,
    padding: 12,
  },
  title: {
    fontFamily: Fonts.PrimaryBold,
    fontSize: 18,
    fontWeight: 500,
  },
});

import { StyleSheet, Text, View } from 'react-native';
import { WButton, WInfoBanner } from '@/components';
import { useLogin } from './hooks';

export const Login = () => {
  const { form, isAuthError } = useLogin();

  return (
    <View style={styles.root}>
      <form.AppField
        name="username"
        children={(field) => {
          return (
            <field.TextField
              label="Username"
              placeholder="Enter user name"
              rootStyle={styles.userNameField}
            />
          );
        }}
      />

      <form.AppField
        name="password"
        children={(field) => {
          return (
            <field.TextField
              label="Password"
              placeholder="Enter password"
              rootStyle={styles.passwordField}
              secureTextEntry
            />
          );
        }}
      />

      {isAuthError && (
        <WInfoBanner variant="alert" style={{ marginBottom: 13 }}>
          {/* Intentionally doesn't specify what exactly is invalid*/}
          <Text style={{ color: '#fff' }}>Invalid login or password</Text>
        </WInfoBanner>
      )}

      <form.Subscribe
        selector={(state) => [
          state.values.username.length > 0,
          state.values.password.length > 0,
          form.state.isSubmitting,
        ]}
      >
        {([hasUsername, hasPassword, isSubmitting]) => (
          <WButton
            variant="primary"
            disabled={isSubmitting || !(hasUsername || hasPassword)}
            onPress={() => {
              void form.handleSubmit();
            }}
          >
            Login
          </WButton>
        )}
      </form.Subscribe>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: 0,
    padding: 12,
  },
  userNameField: {
    marginBottom: 16,
  },
  passwordField: {
    marginBottom: 12,
  },
});

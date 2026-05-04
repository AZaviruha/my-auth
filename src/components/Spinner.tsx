import { ActivityIndicator, View } from 'react-native';

export const Spinner = () => {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
      }}
    >
      <ActivityIndicator size="large" />
    </View>
  );
};

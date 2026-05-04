import type { StyleProp, TextInputProps, ViewStyle } from 'react-native';

export interface WTextInputProps
  extends Omit<TextInputProps, 'value' | 'onChangeText'>,
    UseWTextInputProps {
  rootStyle?: StyleProp<ViewStyle>;
  label: string;
}

export interface UseWTextInputProps {
  onFocus?: WTextInputProps['onFocus'];
  onBlur?: WTextInputProps['onBlur'];
  value: string;
  onChangeText: (value: string) => void;
  error?: string | boolean | null;
  isTouched?: boolean;
}

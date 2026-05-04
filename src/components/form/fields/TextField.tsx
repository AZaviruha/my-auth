import { WTextInput, type WTextInputProps } from '@/components/base';
import { useFieldContext } from './useFieldContext';

export type TextFieldProps = Omit<
  WTextInputProps,
  'value' | 'onChange' | 'onChangeText'
>;

export const TextField = (props: TextFieldProps) => {
  const field = useFieldContext<string>();
  const errorRaw = field.state.meta.errors[0];
  const error = errorRaw ? (errorRaw.message as string) : undefined;

  return (
    <WTextInput
      {...props}
      isTouched={field.state.meta.isTouched}
      error={error}
      value={field.state.value}
      onChangeText={(value: string) => {
        field.handleChange(value);
      }}
    />
  );
};

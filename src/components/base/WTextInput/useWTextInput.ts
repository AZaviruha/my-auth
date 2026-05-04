import React from 'react';
import type { BlurEvent, FocusEvent, TextInput } from 'react-native';
import type { UseWTextInputProps } from './types';

export const useWTextInput = ({
  value,
  onChangeText,
  onFocus,
  onBlur,
  error,
  isTouched,
}: UseWTextInputProps) => {
  const inputRef = React.useRef<TextInput>(null);
  const [hasFocus, setHasFocus] = React.useState(false);
  const isClearVisible = Boolean(value);
  const isLabelMode = hasFocus || value.length > 0;
  const isErrorVisible = error && isTouched;

  // ========================================== //
  //                  HANDLERS                  //
  // ========================================== //

  const handleOnClear = () => {
    inputRef.current?.clear();
    onChangeText('');
  };

  const handleFocus = (evt: FocusEvent) => {
    setHasFocus(true);
    onFocus?.(evt);
  };

  const handleBlur = (evt: BlurEvent) => {
    setHasFocus(false);
    onBlur?.(evt);
  };

  // ========================================== //

  return {
    isClearVisible,
    hasFocus,
    isLabelMode,
    isErrorVisible,
    inputRef,
    error,
    handleOnClear,
    handleFocus,
    handleBlur,
  };
};

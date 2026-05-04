/**
 * Wrapped TextInput component.
 */

import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Icons } from '@/components/icons';
import type { WTextInputProps } from './types';
import { useWTextInput } from './useWTextInput';

export const WTextInput = ({
  rootStyle,
  label,
  ...restProps
}: WTextInputProps) => {
  const {
    isClearVisible,
    isLabelMode,
    isErrorVisible,
    inputRef,
    error,
    handleOnClear,
    handleFocus,
    handleBlur,
  } = useWTextInput(restProps);

  return (
    <Animated.View style={[styles.root, rootStyle]}>
      <Animated.View
        style={[
          styles.label,
          isLabelMode && styles.labelInLabelMode,
          { transitionProperty: ['top'], transitionDuration: 140 },
        ]}
      >
        <Animated.Text
          style={[
            styles.labelText,
            isLabelMode && styles.labelTextInLabelMode,
            isErrorVisible && styles.labelTextWithError,
            { transitionProperty: ['fontSize'], transitionDuration: 140 },
          ]}
        >
          {label}
        </Animated.Text>
      </Animated.View>

      <TextInput
        {...restProps}
        placeholderTextColor="#fff"
        ref={inputRef}
        style={[
          styles.input,
          restProps.style,
          isErrorVisible && styles.inputWithError,
        ]}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />

      {isClearVisible && (
        <Pressable style={styles.clearBtn} onPress={handleOnClear}>
          <Icons.CircleX />
        </Pressable>
      )}

      {isErrorVisible && typeof error === 'string' && (
        <View style={styles.error}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  root: {
    minWidth: '100%',
    position: 'relative',
  },
  input: {
    minWidth: '100%',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#338BFF',
    borderRadius: 8,
    paddingLeft: 16,
    paddingRight: 16,
    paddingTop: 28,
    paddingBottom: 8,
    fontSize: 14,
    lineHeight: 20,
    height: 53,
    backgroundColor: '#fff',
    color: '#000',
  },
  inputWithError: {
    borderColor: '#FF3336',
  },
  label: {
    position: 'absolute',
    left: 16,
    top: 16,
    zIndex: 2,
  },
  labelInLabelMode: {
    top: 7,
  },
  labelText: {
    color: '#879399',
    fontSize: 16,
    lineHeight: 20,
  },
  labelTextInLabelMode: {
    color: '#338BFF',
    fontSize: 12,
    lineHeight: 20,
  },
  labelTextWithError: {
    color: '#FF0004',
  },
  clearBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 0,
  },
  clearBtnText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#BCC7CC',
  },
  error: {
    marginTop: 5,
  },
  errorText: {
    color: '#FF0004',
    fontSize: 12,
    lineHeight: 16,
  },
});

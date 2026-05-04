/**
 * Wrapped Button component.
 */

import type React from 'react';
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  StyleSheet,
  Text,
  type ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Fonts } from '@/theme';

// TODO: move to /theme
const GRADIENTS = {
  primary: ['#338BFF', '#51C7FE'],
  secondary: ['#fff', '#fff'],
};

const GRADIENT_START = { x: 0, y: 0 };
const GRADIENT_END = { x: 1, y: 0 };

export interface ButtonProps extends PressableProps {
  variant?: 'primary' | 'secondary';
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

export const WButton = ({
  children,
  variant = 'primary',
  style,
  ...rest
}: ButtonProps) => {
  const getStyles = (pressed: boolean) => [
    styles.gradient,
    pressed && styles.pressed,
    rest.disabled && styles.disabled,
    style,
  ];

  return (
    <Pressable {...rest}>
      {({ pressed }) => (
        <LinearGradient
          colors={GRADIENTS[variant]}
          start={GRADIENT_START}
          end={GRADIENT_END}
          style={getStyles(pressed)}
        >
          <Text
            style={[
              styles.label,
              variant === 'secondary' && styles.labelSecondary,
            ]}
          >
            {children}
          </Text>
        </LinearGradient>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  gradient: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '100%',
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.42,
  },
  label: {
    color: '#fff',
    fontFamily: Fonts.PrimaryBold,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: 500,
  },
  labelSecondary: {
    color: '#000',
  },
});

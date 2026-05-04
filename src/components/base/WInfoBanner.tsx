import type React from 'react';
import { type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';
import { Icons } from '@/components';

export interface WInfoBannerProps {
  style?: StyleProp<ViewStyle>;
  variant?: InfoBarVariants;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export type InfoBarVariants = 'alert' | 'neutral';

export const WInfoBanner = ({
  style,
  variant = 'neutral',
  children,
  icon: iconProp,
}: WInfoBannerProps) => {
  const icon =
    iconProp !== undefined ? (
      iconProp
    ) : variant === 'alert' ? (
      <Icons.CircleExclamation />
    ) : null;

  return (
    <View style={[styles.root, variant === 'alert' && styles.alert, style]}>
      {icon}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    minWidth: '100%',
    height: 53,
    borderRadius: 8,
    paddingHorizontal: 12,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 8,
  },
  alert: {
    backgroundColor: '#FF0000',
  },
});

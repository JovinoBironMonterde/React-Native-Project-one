// DatingApp/components/layout/Footer.tsx
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface FooterProps {
  text?: string;
}

export function Footer({ text = '© 2026 DatingApp · Made with 💘' }: FooterProps) {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View
      className={`w-full items-center justify-center border-t pt-2.5 ${
        isDark
          ? 'bg-[#151718] border-[#2a2a2a]'
          : 'bg-white border-[#e5e5e5]'
      }`}
      style={{ paddingBottom: insets.bottom + 8 }}
    >
      <Text
        className={`text-xs tracking-wide ${
          isDark ? 'text-[#9BA1A6]' : 'text-[#687076]'
        }`}
      >
        {text}
      </Text>
    </View>
  );
}
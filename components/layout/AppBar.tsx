// DatingApp/components/layout/AppBar.tsx
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface AppBarProps {
  title?: string;
  onMenuPress?: () => void;
  showMenu?: boolean;
  rightAction?: React.ReactNode;
}

export function AppBar({
  title = 'DatingApp',
  onMenuPress,
  showMenu = true,
  rightAction,
}: AppBarProps) {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const isDark = colorScheme === 'dark';

  return (
    <View
      className={`w-full border-b ${
        isDark
          ? 'bg-[#151718] border-[#2a2a2a]'
          : 'bg-white border-[#e5e5e5]'
      }`}
      style={{ paddingTop: insets.top + 8 }}
    >
      <View className="flex-row items-center px-4 pb-3 min-h-[52px]">
        {/* Left: Menu */}
        <View className="w-11 items-start justify-center">
          {showMenu && (
            <TouchableOpacity
              onPress={onMenuPress}
              className="p-1"
              accessibilityLabel="Open menu"
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <IconSymbol name="line.3.horizontal" size={24} color={colors.text} />
            </TouchableOpacity>
          )}
        </View>

        {/* Centre: Title */}
        <Text
          className={`flex-1 text-center text-lg font-bold tracking-wide ${
            isDark ? 'text-[#ECEDEE]' : 'text-[#11181C]'
          }`}
          numberOfLines={1}
        >
          {title}
        </Text>

        {/* Right: Action */}
        <View className="w-11 items-end justify-center">
          {rightAction ?? (
            <TouchableOpacity
              className="p-1"
              accessibilityLabel="Notifications"
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <IconSymbol name="bell.fill" size={22} color={colors.tint} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}
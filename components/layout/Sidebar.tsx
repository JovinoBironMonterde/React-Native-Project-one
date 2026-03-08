// DatingApp/components/layout/Sidebar.tsx
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import { SFSymbol } from 'expo-symbols';
import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SIDEBAR_WIDTH = 280;

interface NavItem {
  label: string;
  icon: SFSymbol;
  route: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home',     icon: 'house.fill',       route: '/'         },
  { label: 'Explore',  icon: 'paperplane.fill',  route: '/explore'  },
  { label: 'Discover', icon: 'flame.fill',        route: '/discover'  },
  { label: 'Matches',  icon: 'heart.fill',       route: '/matches'  },
  { label: 'Messages', icon: 'bubble.left.fill', route: '/messages' },
  { label: 'Profile',  icon: 'person.fill',      route: '/profile'  },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const isDark = colorScheme === 'dark';
  const router = useRouter();

  const translateX = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(translateX, {
        toValue: isOpen ? 0 : -SIDEBAR_WIDTH,
        useNativeDriver: true,
        damping: 20,
        stiffness: 160,
      }),
      Animated.timing(backdropOpacity, {
        toValue: isOpen ? 0.45 : 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isOpen]);

  const handleNav = (route: string) => {
    onClose();
    router.push(route as any);
  };

  if (!isOpen && (translateX as any)._value === -SIDEBAR_WIDTH) return null;

  return (
    <View
      className="absolute inset-0"
      pointerEvents={isOpen ? 'auto' : 'none'}
    >
      {/* Backdrop */}
      <Pressable className="absolute inset-0" onPress={onClose}>
        <Animated.View
          className="absolute inset-0 bg-black"
          style={{ opacity: backdropOpacity }}
        />
      </Pressable>

      {/* Drawer panel */}
      <Animated.View
        className={`absolute top-0 left-0 bottom-0 justify-between shadow-2xl ${
          isDark ? 'bg-[#151718]' : 'bg-white'
        }`}
        style={{
          width: SIDEBAR_WIDTH,
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 16,
          transform: [{ translateX }],
          elevation: 16, // Android shadow
        }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 mb-6">
          <Text className="text-2xl font-extrabold tracking-wide" style={{ color: colors.tint }}>
            💘 DatingApp
          </Text>
          <TouchableOpacity
            onPress={onClose}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <IconSymbol name="xmark" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Nav Items */}
        <View className="flex-1 px-3 gap-1">
          {NAV_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.route}
              className={`flex-row items-center gap-4 py-4 px-4 rounded-xl active:opacity-60 ${
                isDark ? 'active:bg-white/10' : 'active:bg-black/5'
              }`}
              onPress={() => handleNav(item.route)}
              activeOpacity={0.7}
            >
              <IconSymbol name={item.icon} size={22} color={colors.tint} />
              <Text
                className={`text-base font-semibold ${
                  isDark ? 'text-[#ECEDEE]' : 'text-[#11181C]'
                }`}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Sign Out */}
        <TouchableOpacity
          className={`flex-row items-center gap-3 px-7 pt-4 border-t ${
            isDark ? 'border-[#2a2a2a]' : 'border-[#e5e5e5]'
          }`}
        >
          <IconSymbol name="arrow.left.square" size={22} color="#ef4444" />
          <Text className="text-[15px] font-semibold text-red-500">Sign Out</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}
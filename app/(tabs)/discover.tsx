// DatingApp/app/(tabs)/discover.tsx
import { MainLayout } from '@/components/layout/MainLayout';
import { Profile, PROFILES } from '@/data/ProfileData';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  PanResponder,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;
const CARD_HEIGHT = SCREEN_HEIGHT * 0.62;

// ─── Action Button ────────────────────────────────────────────────────────────
function ActionButton({
  onPress,
  containerClass,
  children,
}: {
  onPress?: () => void;
  containerClass: string;
  children: React.ReactNode;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      className={`items-center justify-center rounded-full bg-white ${containerClass}`}
    >
      {children}
    </TouchableOpacity>
  );
}

// ─── Profile Card ─────────────────────────────────────────────────────────────
function ProfileCard({
  profile,
  onSwipeLeft,
  onSwipeRight,
  isTop,
}: {
  profile: Profile;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  isTop: boolean;
}) {
  const position = useRef(new Animated.ValueXY()).current;

  // ✅ Fix: keep a live ref so panResponder always reads the current isTop value
  const isTopRef = useRef(isTop);
  useEffect(() => {
    isTopRef.current = isTop;
  }, [isTop]);

  const rotate = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
    outputRange: ['-8deg', '0deg', '8deg'],
    extrapolate: 'clamp',
  });

  const likeOpacity = position.x.interpolate({
    inputRange: [0, SCREEN_WIDTH * 0.15],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const nopeOpacity = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH * 0.15, 0],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const panResponder = useRef(
    PanResponder.create({
      // ✅ Fix: use isTopRef.current instead of captured isTop
      onStartShouldSetPanResponder: () => isTopRef.current,
      onPanResponderMove: (_, gesture) => {
        position.setValue({ x: gesture.dx, y: gesture.dy });
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > SWIPE_THRESHOLD) {
          Animated.timing(position, {
            toValue: { x: SCREEN_WIDTH + 100, y: gesture.dy },
            duration: 300,
            useNativeDriver: true,
          }).start(onSwipeRight);
        } else if (gesture.dx < -SWIPE_THRESHOLD) {
          Animated.timing(position, {
            toValue: { x: -SCREEN_WIDTH - 100, y: gesture.dy },
            duration: 300,
            useNativeDriver: true,
          }).start(onSwipeLeft);
        } else {
          Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: true,
            friction: 5,
          }).start();
        }
      },
    })
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      className="absolute rounded-3xl overflow-hidden bg-gray-300"
      style={{
        width: SCREEN_WIDTH - 32,
        height: CARD_HEIGHT,
        zIndex: isTop ? 10 : 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.18,
        shadowRadius: 20,
        elevation: 10,
        transform: [...position.getTranslateTransform(), { rotate }],
      }}
    >
      <Image
        source={{ uri: profile.photo }}
        className="absolute inset-0 w-full h-full"
        resizeMode="cover"
      />

      {/* Dark overlay */}
      <View
        className="absolute bottom-0 left-0 right-0 rounded-b-3xl"
        style={{ height: CARD_HEIGHT * 0.4, backgroundColor: 'rgba(0,0,0,0.55)' }}
      />

      {/* LIKE stamp */}
      <Animated.View
        className="absolute top-12 left-5 border-4 border-green-500 rounded-lg px-3 py-1"
        style={{ opacity: likeOpacity, transform: [{ rotate: '-15deg' }] }}
      >
        <Text className="text-green-500 text-2xl font-black tracking-widest">LIKE</Text>
      </Animated.View>

      {/* NOPE stamp */}
      <Animated.View
        className="absolute top-12 right-5 border-4 border-red-500 rounded-lg px-3 py-1"
        style={{ opacity: nopeOpacity, transform: [{ rotate: '15deg' }] }}
      >
        <Text className="text-red-500 text-2xl font-black tracking-widest">NOPE</Text>
      </Animated.View>

      {/* Recently Active badge */}
      {profile.recentlyActive && (
        <View
          className="absolute left-4 flex-row items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ bottom: 118, backgroundColor: 'rgba(20,20,20,0.72)' }}
        >
          <View className="w-2 h-2 rounded-full bg-green-500" />
          <Text className="text-white text-xs font-semibold">Recently Active</Text>
        </View>
      )}

      {/* Profile info */}
      <View className="absolute bottom-0 left-0 right-0 px-4 pb-5 pt-3 rounded-b-3xl">
        <View className="flex-row items-center gap-2 mb-1.5">
          <Text className="text-white text-3xl font-extrabold tracking-tight">
            {profile.name}, {profile.age}
          </Text>
          {profile.verified && (
            <View className="w-6 h-6 rounded-full bg-sky-400 items-center justify-center">
              <Text className="text-white text-xs font-bold">✓</Text>
            </View>
          )}
        </View>
        <View className="gap-1">
          <View className="flex-row items-center gap-2">
            <Text className="text-sm">💼</Text>
            <Text className="text-white/90 text-sm font-medium">{profile.job}</Text>
          </View>
          <View className="flex-row items-center gap-2">
            <Text className="text-sm">🎓</Text>
            <Text className="text-white/90 text-sm font-medium">{profile.school}</Text>
          </View>
          <View className="flex-row items-center gap-2">
            <Text className="text-sm">📍</Text>
            <Text className="text-white/90 text-sm font-medium">{profile.distance}</Text>
          </View>
        </View>
      </View>

      {/* Info button */}
      <TouchableOpacity
        className="absolute bottom-4 right-4 w-9 h-9 rounded-full items-center justify-center border border-white/50"
        style={{ backgroundColor: 'rgba(255,255,255,0.25)' }}
      >
        <Text className="text-white font-bold text-base">ℹ</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function DiscoverScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [profiles, setProfiles] = useState<Profile[]>(PROFILES);

  const handleSwipeLeft  = () => setProfiles((prev) => prev.slice(1));
  const handleSwipeRight = () => setProfiles((prev) => prev.slice(1));

  // ✅ Fix: only render the top 3 cards instead of all 50
  const visibleProfiles = profiles.slice(0, 3);

  return (
    <MainLayout title="Discover" showFooter={false}>
      <View className={`flex-1 ${isDark ? 'bg-[#0f0f0f]' : 'bg-[#f8f4f4]'}`}>

        {/* Card Stack */}
        <View className="flex-1 items-center justify-center px-4">
          {profiles.length === 0 ? (
            <View className="items-center gap-3">
              <Text className="text-5xl">💘</Text>
              <Text className={`text-xl font-bold ${isDark ? 'text-white' : 'text-[#333]'}`}>
                You're all caught up!
              </Text>
              <TouchableOpacity
                onPress={() => setProfiles(PROFILES)}
                className="mt-2 px-6 py-3 rounded-full bg-[#FF4B7C]"
              >
                <Text className="text-white font-bold text-base">Refresh</Text>
              </TouchableOpacity>
            </View>
          ) : (
            // Reverse so the first profile renders on top (highest z-index)
            [...visibleProfiles].reverse().map((profile, index) => {
              const isTop = index === visibleProfiles.length - 1;
              return (
                <ProfileCard
                  key={profile.id}
                  profile={profile}
                  isTop={isTop}
                  onSwipeLeft={handleSwipeLeft}
                  onSwipeRight={handleSwipeRight}
                />
              );
            })
          )}
        </View>

        {/* Action Buttons */}
        <View className="flex-row items-center justify-center gap-3 py-5">
          <ActionButton
            onPress={() => setProfiles(PROFILES)}
            containerClass="w-[50px] h-[50px] border-2 border-amber-400"
          >
            <Text className="text-xl">↩</Text>
          </ActionButton>

          <ActionButton
            onPress={handleSwipeLeft}
            containerClass="w-[62px] h-[62px] border-2 border-red-500"
          >
            <Text className="text-3xl text-red-500">✕</Text>
          </ActionButton>

          <ActionButton containerClass="w-[50px] h-[50px] border-2 border-blue-400">
            <Text className="text-xl text-blue-400">★</Text>
          </ActionButton>

          <ActionButton
            onPress={handleSwipeRight}
            containerClass="w-[62px] h-[62px] border-2 border-green-500"
          >
            <Text className="text-3xl text-green-500">♥</Text>
          </ActionButton>

          <ActionButton containerClass="w-[50px] h-[50px] border-2 border-purple-500">
            <Text className="text-xl text-purple-500">⚡</Text>
          </ActionButton>
        </View>

      </View>
    </MainLayout>
  );
}
// DatingApp/app/(tabs)/toppick.tsx
import { MainLayout } from '@/components/layout/MainLayout';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const PINK = '#FF4B7C';

// ─── Types ────────────────────────────────────────────────────────────────────
interface TopPick {
  id: string;
  name: string;
  age: number;
  job: string;
  image: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const TOP_PICKS: TopPick[] = [
  {
    id: '1',
    name: 'Sarah',
    age: 24,
    job: 'Photographer',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80',
  },
  {
    id: '2',
    name: 'David',
    age: 28,
    job: 'Architect',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
  },
  {
    id: '3',
    name: 'Emily',
    age: 26,
    job: 'Software Engineer',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
  },
  {
    id: '4',
    name: 'Marcus',
    age: 23,
    job: 'Law Student',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
  },
  {
    id: '5',
    name: 'Aisha',
    age: 27,
    job: 'Fashion Designer',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
  },
  {
    id: '6',
    name: 'James',
    age: 30,
    job: 'Product Manager',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  },
];

// Refresh interval: 14 hours 23 minutes 5 seconds in seconds
const REFRESH_SECONDS = 14 * 3600 + 23 * 60 + 5;

// ─── Countdown Timer ──────────────────────────────────────────────────────────
function useCountdown(initialSeconds: number) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// ─── Top Pick Card ────────────────────────────────────────────────────────────
function TopPickCard({ pick, locked }: { pick: TopPick; locked: boolean }) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 50,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }], flex: 1 }}>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        className="rounded-2xl overflow-hidden"
        style={{ aspectRatio: 0.72 }}
      >
        {/* Photo */}
        <Image
          source={{ uri: pick.image }}
          className="w-full h-full absolute"
          resizeMode="cover"
          style={locked ? { opacity: 0.45 } : {}}
        />

        {/* Gradient overlay at bottom */}
        <View
          className="absolute bottom-0 left-0 right-0 h-24">
          <View
            className="flex-1" />
        </View>

        {/* Dark gradient overlay for text readability */}
        <View
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: 90,
            backgroundColor: 'transparent',
            shadowColor: '#000',
          }}
        >
          {/* Fake gradient using opacity layers */}
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0)' }} />
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.15)' }} />
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.45)' }} />
        </View>

        {/* Top Pick badge */}
        <View
          className="absolute top-2.5 left-2.5 flex-row items-center px-2 py-1 rounded-full"
          style={{ backgroundColor: PINK }}
        >
          <Text style={{ fontSize: 9, marginRight: 3 }}>⭐</Text>
          <Text className="text-white font-bold" style={{ fontSize: 10 }}>
            Top Pick
          </Text>
        </View>

        {/* Lock icon for locked cards */}
        {locked && (
          <View className="absolute inset-0 items-center justify-center">
            <View
              className="w-12 h-12 rounded-full items-center justify-center"
              style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
            >
              <Text style={{ fontSize: 22 }}>🔒</Text>
            </View>
          </View>
        )}

        {/* Name + Job */}
        <View className="absolute bottom-0 left-0 right-0 px-3 pb-3">
          <View className="flex-row items-baseline gap-1">
            <Text className="text-white font-black" style={{ fontSize: 15 }}>
              {pick.name},
            </Text>
            <Text className="text-white font-black" style={{ fontSize: 15 }}>
              {pick.age}
            </Text>
          </View>
          <Text className="text-white" style={{ fontSize: 11, opacity: 0.9 }}>
            {pick.job}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function TopPicksScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const countdown = useCountdown(REFRESH_SECONDS);

  return (
    <MainLayout title="Top Picks" showFooter={false}>
      <ScrollView
        className={`flex-1 ${isDark ? 'bg-[#0f0f0f]' : 'bg-[#fafafa]'}`}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        {/* ── Upgrade Banner ── */}
        <View
          className="mx-4 mt-3 mb-4 rounded-2xl px-5 py-4 items-center"
          style={{
            backgroundColor: isDark ? '#1a1a1a' : '#ffffff',
            shadowColor: '#FF4B7C',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.07,
            shadowRadius: 10,
            elevation: 2,
          }}
        >
          <Text
            className="text-base font-black mb-1"
            style={{ color: isDark ? '#fff' : '#1a1a1a' }}
          >
            Stand out to them
          </Text>
          <Text
            className="text-xs text-center mb-3"
            style={{ color: isDark ? '#888' : '#999', lineHeight: 17 }}
          >
            Upgrade to Spark Gold to see your Top{'\n'}
            Picks and send them a super like.
          </Text>

          {/* Countdown pill */}
          <View
            className="flex-row items-center px-4 py-2 rounded-full"
            style={{
              backgroundColor: isDark ? '#2a1a1f' : '#fff0f4',
              borderWidth: 1,
              borderColor: isDark ? '#5a1a28' : '#ffd6e0',
            }}
          >
            <Text style={{ fontSize: 13, marginRight: 6 }}>🕐</Text>
            <Text className="font-bold text-sm" style={{ color: PINK }}>
              Refreshes in {countdown}
            </Text>
          </View>
        </View>

        {/* ── Grid ── */}
        <View className="px-3">
          {/* Render cards in rows of 2 */}
          {Array.from({ length: Math.ceil(TOP_PICKS.length / 2) }).map((_, rowIndex) => {
            const left = TOP_PICKS[rowIndex * 2];
            const right = TOP_PICKS[rowIndex * 2 + 1];
            // First row is unlocked, rest are locked (free tier)
            const locked = rowIndex > 0;

            return (
              <View key={rowIndex} className="flex-row gap-3 mb-3">
                {left && <TopPickCard pick={left} locked={locked} />}
                {right && <TopPickCard pick={right} locked={locked} />}
              </View>
            );
          })}
        </View>

        {/* ── Upgrade CTA ── */}
        <TouchableOpacity
          activeOpacity={0.85}
          className="mx-4 mt-2 rounded-2xl py-4 items-center"
          style={{ backgroundColor: PINK }}
        >
          <Text className="text-white font-black text-base tracking-wide">
            ⭐  Unlock All Top Picks
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </MainLayout>
  );
}
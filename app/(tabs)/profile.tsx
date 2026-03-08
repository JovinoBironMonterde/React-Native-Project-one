// DatingApp/app/(tabs)/profile.tsx
import { MainLayout } from '@/components/layout/MainLayout';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';


// ─── Types ────────────────────────────────────────────────────────────────────
interface MenuRowProps {
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
  accent?: boolean;
}

// ─── Menu Row ─────────────────────────────────────────────────────────────────
function MenuRow({ icon, label, value, onPress, accent = false }: MenuRowProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className={`flex-row items-center px-4 py-4 ${
        isDark ? 'bg-[#1a1a1a]' : 'bg-white'
      }`}
    >
      {/* Icon bubble */}
      <View
        className="w-9 h-9 rounded-full items-center justify-center mr-3"
        style={{ backgroundColor: accent ? '#fff0f4' : isDark ? '#2a2a2a' : '#f5f5f5' }}
      >
        <Text style={{ fontSize: 18 }}>{icon}</Text>
      </View>

      {/* Label */}
      <Text
        className={`flex-1 text-base font-semibold ${
          isDark ? 'text-white' : 'text-[#1a1a1a]'
        }`}
      >
        {label}
      </Text>

      {/* Optional value tag */}
      {value && (
        <Text className={`text-sm mr-2 ${isDark ? 'text-gray-400' : 'text-gray-400'}`}>
          {value}
        </Text>
      )}

      {/* Chevron */}
      <Text className={`text-lg ${isDark ? 'text-gray-500' : 'text-gray-300'}`}>›</Text>
    </TouchableOpacity>
  );
}

// ─── Section ─────────────────────────────────────────────────────────────────
function Section({ children }: { children: React.ReactNode }) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View
      className={`mx-4 mb-4 rounded-2xl overflow-hidden ${
        isDark ? 'bg-[#1a1a1a]' : 'bg-white'
      }`}
      style={{
        shadowColor: '#FF4B7C',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2,
      }}
    >
      {children}
    </View>
  );
}

// ─── Divider ──────────────────────────────────────────────────────────────────
function Divider() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  return (
    <View className={`mx-4 h-px ${isDark ? 'bg-[#2a2a2a]' : 'bg-gray-100'}`} />
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [isPremium] = useState(false);
  const router = useRouter();
  const PINK = '#FF4B7C';

  // ✅ Fixed: lowercase 'push', renamed to camelCase
  const handleSubscriptionPress = () => {
    router.push('/subscription' as any);
  };

  return (
    <MainLayout title="Profile" showFooter={false}>
      <ScrollView
        className={`flex-1 ${isDark ? 'bg-[#0f0f0f]' : 'bg-[#fdf0f3]'}`}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        {/* ── Avatar + Name ── */}
        <View className="items-center pt-8 pb-6">
          {/* Avatar with verified tick */}
          <View className="mb-4">
            <View
              className="w-28 h-28 rounded-full overflow-hidden"
              style={{
                borderWidth: 3,
                borderColor: '#fff',
                shadowColor: PINK,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.2,
                shadowRadius: 12,
                elevation: 6,
              }}
            >
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' }}
                className="w-full h-full"
                resizeMode="cover"
              />
            </View>

            {/* Pink verified tick overlaid on avatar */}
            <View
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full items-center justify-center"
              style={{ backgroundColor: PINK, borderWidth: 2, borderColor: '#fff' }}
            >
              <Text className="text-white text-xs font-black">✓</Text>
            </View>
          </View>

          {/* Name + inline verified badge */}
          <View className="flex-row items-center gap-2 mb-1">
            <Text
              className={`text-2xl font-black tracking-tight ${
                isDark ? 'text-white' : 'text-[#1a1a1a]'
              }`}
            >
              Alex, 28
            </Text>
            <View
              className="w-5 h-5 rounded-full items-center justify-center"
              style={{ backgroundColor: PINK }}
            >
              <Text className="text-white text-[10px] font-black">✓</Text>
            </View>
          </View>

          {/* Job + location subtitle */}
          <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-400'}`}>
            Software Engineer · San Francisco, CA
          </Text>
        </View>

        {/* ── Quick Actions ── */}
        <View className="flex-row items-center justify-center gap-8 mb-6">
          {[
            { icon: '⚙️', label: 'SETTINGS', onPress: () => Alert.alert('Settings') },
            { icon: '✏️', label: 'EDIT INFO', onPress: () => Alert.alert('Edit Info'), primary: true },
            { icon: '🛡️', label: 'SAFETY', onPress: () => Alert.alert('Safety') },
          ].map((action) => (
            <TouchableOpacity
              key={action.label}
              onPress={action.onPress}
              activeOpacity={0.7}
              className="items-center gap-2"
            >
              <View
                className="w-14 h-14 rounded-full items-center justify-center"
                style={{
                  backgroundColor: action.primary
                    ? isDark ? '#3a1a24' : '#fff0f4'
                    : isDark ? '#1e1e1e' : '#fff',
                  borderWidth: 1.5,
                  borderColor: action.primary ? PINK : isDark ? '#2a2a2a' : '#eee',
                  shadowColor: action.primary ? PINK : '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: action.primary ? 0.2 : 0.06,
                  shadowRadius: 6,
                  elevation: 3,
                }}
              >
                <Text style={{ fontSize: 22 }}>{action.icon}</Text>
              </View>
              <Text
                className="text-xs font-bold tracking-widest"
                style={{ color: action.primary ? PINK : isDark ? '#888' : '#aaa' }}
              >
                {action.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Upgrade to Premium banner ── */}
        {!isPremium && (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleSubscriptionPress}
            className="mx-4 mb-4 rounded-2xl px-5 py-4 flex-row items-center"
            style={{
              backgroundColor: isDark ? '#2a0d15' : '#fff0f4',
              borderWidth: 1,
              borderColor: isDark ? '#5a1a28' : '#ffd6e0',
            }}
          >
            <View
              className="w-11 h-11 rounded-full items-center justify-center mr-4"
              style={{ backgroundColor: PINK }}
            >
              <Text style={{ fontSize: 20 }}>💎</Text>
            </View>

            <View className="flex-1">
              <Text className="font-black text-base" style={{ color: PINK }}>
                Upgrade to Premium
              </Text>
              <Text className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-400'}`}>
                See who likes you &amp; more
              </Text>
            </View>

            <Text style={{ color: PINK, fontSize: 20 }}>›</Text>
          </TouchableOpacity>
        )}

        {/* ── Subscription & Preferences ── */}
        <Section>
          {/* ✅ Fixed: removed duplicate onPress, kept single handleSubscriptionPress */}
          <MenuRow
            icon="👑"
            label="Subscription Plans"
            value="Free"
            onPress={handleSubscriptionPress}
            accent
          />
          <Divider />
          <MenuRow
            icon="💝"
            label="Dating Preferences"
            onPress={() => Alert.alert('Dating Preferences')}
            accent
          />
        </Section>

        {/* ── Support ── */}
        <Section>
          <MenuRow
            icon="❓"
            label="Help & Support"
            onPress={() => Alert.alert('Help & Support')}
          />
          <Divider />
          <MenuRow
            icon="🔗"
            label="Share App"
            onPress={() => Alert.alert('Share App')}
          />
        </Section>

        {/* ── Danger zone ── */}
        <Section>
          <MenuRow
            icon="🚪"
            label="Log Out"
            onPress={() => Alert.alert('Log Out', 'Are you sure?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Log Out', style: 'destructive', onPress: () => {} },
            ])}
          />
          <Divider />
          <MenuRow
            icon="🗑️"
            label="Delete Account"
            onPress={() => Alert.alert('Delete Account', 'This cannot be undone.', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Delete', style: 'destructive', onPress: () => {} },
            ])}
          />
        </Section>

        {/* App version */}
        <Text className={`text-center text-xs mt-2 ${isDark ? 'text-gray-600' : 'text-gray-300'}`}>
          Spark v1.0.0
        </Text>
      </ScrollView>
    </MainLayout>
  );
}
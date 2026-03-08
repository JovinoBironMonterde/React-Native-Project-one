// DatingApp/app/(tabs)/matches.tsx
//
// The Matches screen showing:
//   1. "New Matches" horizontal scroll — profiles who liked you back
//   2. "Messages" list — ongoing conversations sorted by recency
// Tapping any match or conversation navigates to the chat screen.

import { MainLayout } from '@/components/layout/MainLayout';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// ─── Types ────────────────────────────────────────────────────────────────────

interface NewMatch {
  id: string;
  name: string;
  photo?: string;        // undefined = the "12 Likes" placeholder tile
  isLikesCount?: boolean;// true = render the heart tile instead of a photo
}

interface Conversation {
  id: string;
  name: string;
  photo: string;
  lastMessage: string;   // Preview text shown below the name
  time: string;          // Relative time label (e.g. "2m", "1h", "Yesterday")
  unread: boolean;       // Whether to show the pink unread dot
  isOnline: boolean;     // Green dot on avatar
  fromMe: boolean;       // Prepends "You: " to the preview when true
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const NEW_MATCHES: NewMatch[] = [
  { id: 'likes', name: '12 Likes', isLikesCount: true },
  {
    id: 'm1',
    name: 'Emma',
    photo: 'https://images.unsplash.com/photo-1502767089025-6572583495b9?w=200&q=80',
  },
  {
    id: 'm2',
    name: 'Diego',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
  },
  {
    id: 'm3',
    name: 'Mia',
    photo: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=200&q=80',
  },
  {
    id: 'm4',
    name: 'Chloe',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
  },
];

const CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    name: 'Sarah',
    photo: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
    lastMessage: "I'd love to go hiking this weekend...",
    time: '2m',
    unread: true,
    isOnline: true,
    fromMe: false,
  },
  {
    id: 'c2',
    name: 'James',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    lastMessage: 'Haha that\'s actually hilarious 😂',
    time: '1h',
    unread: true,
    isOnline: false,
    fromMe: false,
  },
  {
    id: 'c3',
    name: 'Emily',
    photo: 'https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=200&q=80',
    lastMessage: 'Sounds like a plan. See you at 7!',
    time: 'Yesterday',
    unread: false,
    isOnline: false,
    fromMe: true,
  },
  {
    id: 'c4',
    name: 'Marcus',
    photo: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=80',
    lastMessage: 'Just finished my finals, finally free!',
    time: 'Mon',
    unread: false,
    isOnline: true,
    fromMe: false,
  },
  {
    id: 'c5',
    name: 'Sofia',
    photo: 'https://images.unsplash.com/photo-1524638431109-93d95c968f03?w=200&q=80',
    lastMessage: 'Do you have any recommendatio...',
    time: 'Sun',
    unread: false,
    isOnline: false,
    fromMe: true,
  },
];

// ─── NewMatchTile ─────────────────────────────────────────────────────────────
// Renders a single avatar circle in the horizontal "New Matches" row.
// The first tile is a special "Likes" count with a heart icon and gold border.
// All others show the match's photo with a pink border.

function NewMatchTile({
  match,
  onPress,
  isDark,
}: {
  match: NewMatch;
  onPress: () => void;
  isDark: boolean;
}) {
  if (match.isLikesCount) {
    // ── Likes count tile ──
    // Gold gradient-style border, heart icon, "12 Likes" label
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8} className="items-center mr-4">
        <View
          className="w-[72px] h-[72px] rounded-full items-center justify-center"
          style={{
            borderWidth: 2.5,
            borderColor: '#F59E0B',
            backgroundColor: isDark ? '#1a1a1a' : '#fff8ec',
          }}
        >
          <Text style={{ fontSize: 28 }}>🤍</Text>
        </View>
        <Text
          className={`text-xs font-semibold mt-1.5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
        >
          12 Likes
        </Text>
      </TouchableOpacity>
    );
  }

  // ── Regular match avatar ──
  // Pink border around the photo circle
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} className="items-center mr-4">
      <View
        className="w-[72px] h-[72px] rounded-full overflow-hidden"
        style={{ borderWidth: 2.5, borderColor: '#FF4B7C' }}
      >
        <Image
          source={{ uri: match.photo }}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>
      <Text
        className={`text-xs font-semibold mt-1.5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
        numberOfLines={1}
      >
        {match.name}
      </Text>
    </TouchableOpacity>
  );
}

// ─── ConversationRow ──────────────────────────────────────────────────────────
// Renders a single row in the Messages list.
// Shows: avatar (with online dot) | name + time | message preview + unread dot

function ConversationRow({
  convo,
  onPress,
  isDark,
}: {
  convo: Conversation;
  onPress: () => void;
  isDark: boolean;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className={`flex-row items-center px-4 py-3 ${
        isDark ? 'bg-[#0f0f0f]' : 'bg-transparent'
      }`}
    >
      {/* Avatar with optional online indicator */}
      <View className="relative mr-3">
        <Image
          source={{ uri: convo.photo }}
          className="w-14 h-14 rounded-full"
          resizeMode="cover"
        />
        {convo.isOnline && (
          <View
            className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-green-500"
            style={{ borderWidth: 2, borderColor: isDark ? '#0f0f0f' : '#fdf0f3' }}
          />
        )}
      </View>

      {/* Name + message preview */}
      <View className="flex-1 min-w-0">
        <View className="flex-row items-center justify-between mb-0.5">
          {/* Name — bold if unread */}
          <Text
            className={`text-base ${
              convo.unread
                ? isDark ? 'text-white font-bold' : 'text-[#1a1a1a] font-bold'
                : isDark ? 'text-gray-200 font-semibold' : 'text-[#1a1a1a] font-semibold'
            }`}
          >
            {convo.name}
          </Text>

          {/* Relative time label — pink if unread, gray otherwise */}
          <Text
            className={`text-xs ml-2 ${convo.unread ? 'text-[#FF4B7C] font-semibold' : 'text-gray-400'}`}
          >
            {convo.time}
          </Text>
        </View>

        <View className="flex-row items-center justify-between">
          {/* Message preview — "You: " prefix for sent messages */}
          <Text
            className={`text-sm flex-1 mr-2 ${
              convo.unread
                ? isDark ? 'text-gray-200' : 'text-[#333]'
                : 'text-gray-400'
            }`}
            numberOfLines={1}
          >
            {convo.fromMe ? `You: ${convo.lastMessage}` : convo.lastMessage}
          </Text>

          {/* Pink unread dot */}
          {convo.unread && (
            <View className="w-2.5 h-2.5 rounded-full bg-[#FF4B7C]" />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

// ─── MatchesScreen (Main export) ─────────────────────────────────────────────

export default function MatchesScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();


  // Navigate to chat screen, passing the match's id and name as params
  const openChat = (id: string, name: string) => {
    router.push({ pathname: '/chat', params: { matchId: id, name } });
  };


  const newMatchCount = NEW_MATCHES.filter((m) => !m.isLikesCount).length;

  return (
    <MainLayout title="Matches" showFooter={false}>
      <ScrollView
        className={`flex-1 ${isDark ? 'bg-[#0f0f0f]' : 'bg-[#fdf0f3]'}`}
        showsVerticalScrollIndicator={false}
      >

        {/* ── New Matches Section ───────────────────────────────────────── */}
        <View className="pt-5 pb-2">
          {/* Section header */}
          <View className="flex-row items-center px-4 mb-4">
            <Text
              className={`text-base font-bold mr-2 ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}
            >
              New Matches
            </Text>
            {/* Pink badge showing count of new matches */}
            <View className="w-5 h-5 rounded-full bg-[#FF4B7C] items-center justify-center">
              <Text className="text-white text-[10px] font-black">{newMatchCount}</Text>
            </View>
          </View>

          {/* Horizontal scrollable row of match avatars */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16 }}
          >
            {NEW_MATCHES.map((match) => (
              <NewMatchTile
                key={match.id}
                match={match}
                isDark={isDark}
                onPress={() => {
                  if (match.isLikesCount) return; // Could open a "likes" screen
                  openChat(match.id, match.name);
                }}
              />
            ))}
          </ScrollView>
        </View>

        {/* ── Divider ───────────────────────────────────────────────────── */}
        <View
          className={`mx-4 my-3 h-px ${isDark ? 'bg-[#2a2a2a]' : 'bg-[#f0d8df]'}`}
        />

        {/* ── Messages Section ──────────────────────────────────────────── */}
        <View className="pb-6">
          <Text
            className={`text-base font-bold px-4 mb-2 ${
              isDark ? 'text-white' : 'text-[#1a1a1a]'
            }`}
          >
            Messages
          </Text>

          {CONVERSATIONS.map((convo) => (
            <ConversationRow
              key={convo.id}
              convo={convo}
              isDark={isDark}
              onPress={() => openChat(convo.id, convo.name)}
            />
          ))}
        </View>

      </ScrollView>
    </MainLayout>
  );
}
// DatingApp/app/chat.tsx
//
// Individual chat/conversation screen.
// Shows a scrollable message thread between the current user and a match,
// with a sticky input bar at the bottom for composing new messages.

import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    FlatList,
    Image,
    KeyboardAvoidingView,
    Platform,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// ─── Types ────────────────────────────────────────────────────────────────────

type MessageType = 'sent' | 'received';

interface Message {
  id: string;
  text: string;
  type: MessageType;   // 'sent' = current user, 'received' = match
  time?: string;       // Optional timestamp shown below a message bubble
  dateDivider?: string;// Optional date label shown between message groups
}

// ─── Mock conversation data ───────────────────────────────────────────────────
// In a real app this would come from a backend / real-time socket.

const INITIAL_MESSAGES: Message[] = [
  {
    id: 'divider-1',
    text: '',
    type: 'received',
    dateDivider: 'You matched with Sarah on Sunday',
  },
  {
    id: '1',
    text: "Hey! Love your dog in the second pic. What's their name? 🐶",
    type: 'received',
  },
  {
    id: '2',
    text: "Thanks! That's Buster. He's a golden retriever mix.",
    type: 'sent',
  },
  {
    id: '3',
    text: 'Do you have any pets?',
    type: 'sent',
    time: 'Sun 4:30 PM',
  },
  {
    id: 'divider-2',
    text: '',
    type: 'received',
    dateDivider: 'Today',
  },
  {
    id: '4',
    text: "Aww I love goldens! No pets for me right now, but I dog sit for my sister all the time.",
    type: 'received',
  },
  {
    id: '5',
    text: "I'd love to go hiking this weekend! Where were you thinking?",
    type: 'received',
    time: '2m ago',
  },
];

// ─── Match / header data ──────────────────────────────────────────────────────
// In a real app you'd fetch this by match ID passed as a route param.

const MATCH = {
  name: 'Sarah',
  status: 'Active now',
  photo: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
  isOnline: true,
};

// ─── DateDivider ─────────────────────────────────────────────────────────────
// A centered label shown between message groups to indicate the date/time context.

function DateDivider({ label }: { label: string }) {
  return (
    <View className="items-center my-4">
      <Text className="text-xs text-gray-400 font-medium">{label}</Text>
    </View>
  );
}

// ─── MessageBubble ────────────────────────────────────────────────────────────
// Renders a single message bubble.
// Sent messages appear on the right in pink; received messages on the left in white/dark.
//
// Props:
//   message  — the Message object to render
//   isDark   — whether dark mode is active (affects received bubble color)
//   showAvatar — whether to show the match's avatar beside this bubble

function MessageBubble({
  message,
  isDark,
  showAvatar,
}: {
  message: Message;
  isDark: boolean;
  showAvatar: boolean;
}) {
  const isSent = message.type === 'sent';

  return (
    <View className={`mb-1 ${isSent ? 'items-end' : 'items-start'}`}>
      <View className={`flex-row items-end gap-2 ${isSent ? 'flex-row-reverse' : 'flex-row'}`}>

        {/* Match avatar — shown beside the last received message in a group */}
        {!isSent && (
          <View className="w-8 h-8">
            {showAvatar ? (
              <Image
                source={{ uri: MATCH.photo }}
                className="w-8 h-8 rounded-full"
                resizeMode="cover"
              />
            ) : (
              // Spacer to keep bubbles aligned when avatar is hidden
              <View className="w-8 h-8" />
            )}
          </View>
        )}

        {/* Bubble */}
        <View
          className={`max-w-[72%] px-4 py-3 rounded-2xl ${
            isSent
              ? 'rounded-br-sm bg-[#FF4B7C]'              // Sent: pink, sharp bottom-right
              : isDark
              ? 'rounded-bl-sm bg-[#2a2a2a]'              // Received dark mode
              : 'rounded-bl-sm bg-white'                   // Received light mode
          }`}
          style={{
            shadowColor: isSent ? '#FF4B7C' : '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: isSent ? 0.2 : 0.06,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <Text
            className={`text-sm leading-5 font-medium ${
              isSent ? 'text-white' : isDark ? 'text-gray-100' : 'text-[#1a1a1a]'
            }`}
          >
            {message.text}
          </Text>
        </View>
      </View>

      {/* Optional timestamp shown below the bubble */}
      {message.time && (
        <Text
          className={`text-[11px] text-gray-400 mt-1 ${
            isSent ? 'mr-2' : 'ml-10'
          }`}
        >
          {message.time}
        </Text>
      )}
    </View>
  );
}

// ─── ChatScreen (Main export) ────────────────────────────────────────────────
// Renders the full conversation view:
//   1. Custom header (back, avatar, name, video/menu actions)
//   2. Scrollable FlatList of message bubbles
//   3. Sticky bottom input bar

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();

  // Message list state — new messages are appended here when sent
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);

  // Controlled input value for the compose bar
  const [inputText, setInputText] = useState('');

  // Ref to the FlatList so we can auto-scroll to the bottom on new messages
  const flatListRef = useRef<FlatList>(null);

  const PINK = '#FF4B7C';

  // ── sendMessage ──────────────────────────────────────────────────────────
  // Appends a new 'sent' message to the list and clears the input field.
  // Scrolls to the bottom so the new message is immediately visible.
  const sendMessage = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: trimmed,
      type: 'sent',
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText('');

    // Small delay to allow the list to re-render before scrolling
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  // ── renderItem ───────────────────────────────────────────────────────────
  // Called by FlatList for each message item.
  // Handles date dividers separately from normal message bubbles.
  const renderItem = ({ item, index }: { item: Message; index: number }) => {
    // Render a date/section divider label instead of a bubble
    if (item.dateDivider) {
      return <DateDivider label={item.dateDivider} />;
    }

    // Show the match's avatar only beside the LAST received message
    // in a consecutive group (i.e. next message is sent or end of list)
    const nextMessage = messages[index + 1];
    const showAvatar =
      item.type === 'received' &&
      (!nextMessage || nextMessage.type === 'sent' || nextMessage.dateDivider !== undefined);

    return (
      <MessageBubble
        message={item}
        isDark={isDark}
        showAvatar={showAvatar}
      />
    );
  };

  return (
    // KeyboardAvoidingView pushes the input bar up when the keyboard opens
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <View
        className={`flex-1 ${isDark ? 'bg-[#0f0f0f]' : 'bg-[#fdf0f3]'}`}
        style={{ paddingTop: insets.top }}
      >

        {/* ── Custom Header ────────────────────────────────────────────────
            Contains: back arrow | avatar + name + status | video + menu icons */}
        <View
          className={`flex-row items-center px-4 py-3 border-b ${
            isDark ? 'bg-[#151718] border-[#2a2a2a]' : 'bg-white border-[#f0e0e5]'
          }`}
        >
          {/* Back button — navigates to the previous screen */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="mr-3 p-1"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text className={`text-2xl ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}>‹</Text>
          </TouchableOpacity>

          {/* Avatar with online indicator dot */}
          <View className="relative mr-3">
            <Image
              source={{ uri: MATCH.photo }}
              className="w-10 h-10 rounded-full"
              resizeMode="cover"
            />
            {/* Green dot shown when match is currently online */}
            {MATCH.isOnline && (
              <View
                className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500"
                style={{ borderWidth: 2, borderColor: isDark ? '#151718' : '#fff' }}
              />
            )}
          </View>

          {/* Name + status */}
          <View className="flex-1">
            <Text
              className={`font-bold text-base ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}
            >
              {MATCH.name}
            </Text>
            <Text className="text-xs text-gray-400">{MATCH.status}</Text>
          </View>

          {/* Video call button */}
          <TouchableOpacity className="p-2 mr-1">
            <Text className={`text-xl ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}>📹</Text>
          </TouchableOpacity>

          {/* More options button */}
          <TouchableOpacity className="p-2">
            <Text className={`text-xl font-bold ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}>
              ⋮
            </Text>
          </TouchableOpacity>
        </View>

        {/* ── Message List ─────────────────────────────────────────────────
            FlatList renders only visible messages for performance.
            contentContainerStyle adds padding so bubbles don't sit against edges. */}
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 16,
            paddingBottom: 8,
          }}
          showsVerticalScrollIndicator={false}
          // Scroll to bottom when the list first mounts
          onLayout={() => flatListRef.current?.scrollToEnd({ animated: false })}
        />

        {/* ── Input Bar ────────────────────────────────────────────────────
            Sticky bottom bar with: + attachment | text input | emoji | send button */}
        <View
          className={`flex-row items-center px-3 py-2 border-t ${
            isDark ? 'bg-[#151718] border-[#2a2a2a]' : 'bg-white border-[#f0e0e5]'
          }`}
          style={{ paddingBottom: insets.bottom + 8 }}
        >
          {/* + button — placeholder for media/gif attachment */}
          <TouchableOpacity className="w-9 h-9 items-center justify-center mr-2">
            <Text className={`text-2xl ${isDark ? 'text-gray-400' : 'text-gray-400'}`}>+</Text>
          </TouchableOpacity>

          {/* Text input field */}
          <View
            className={`flex-1 flex-row items-center rounded-full px-4 py-2 mr-2 ${
              isDark ? 'bg-[#2a2a2a]' : 'bg-[#f5f5f5]'
            }`}
          >
            <TextInput
              value={inputText}
              onChangeText={setInputText}
              placeholder="Type a message..."
              placeholderTextColor={isDark ? '#666' : '#aaa'}
              className={`flex-1 text-sm ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}
              multiline
              maxLength={500}
              onSubmitEditing={sendMessage}
              returnKeyType="send"
            />

            {/* Emoji button inside the input */}
            <TouchableOpacity className="ml-2">
              <Text className="text-lg">🙂</Text>
            </TouchableOpacity>
          </View>

          {/* Send button — pink circle with paper plane icon */}
          <TouchableOpacity
            onPress={sendMessage}
            className="w-10 h-10 rounded-full items-center justify-center"
            style={{
              backgroundColor: inputText.trim() ? PINK : isDark ? '#333' : '#f0e0e5',
            }}
            activeOpacity={0.8}
          >
            <Text className="text-white text-base">➤</Text>
          </TouchableOpacity>
        </View>

      </View>
    </KeyboardAvoidingView>
  );
}
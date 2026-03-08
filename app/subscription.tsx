// DatingApp/app/subscription.tsx

// Premium subscription plans screen — opened as a modal/stack page from
// the Profile screen's "Upgrade to Premium" or "Subscription Plans" row.
// Not a tab — lives at app/premium.tsx so it shows no tab bar.

import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// ─── Types ────────────────────────────────────────────────────────────────────

type BillingCycle = 'monthly' | 'yearly';

interface Plan {
  id: string;
  name: string;
  monthlyPrice: string;     // Price shown per month
  yearlyPrice?: string;     // Price shown per month when billed yearly
  description: string;
  popular?: boolean;        // Shows "Most popular" badge
}

// ─── Plan data ────────────────────────────────────────────────────────────────

const PLANS: Plan[] = [
  {
    id: 'plus',
    name: 'Spark Plus',
    monthlyPrice: '$19.99',
    yearlyPrice: '$13.99',
    description: 'Unlimited likes • See who liked you • 1 boost / week',
    popular: true,
  },
  {
    id: 'boost',
    name: 'Spark Boost',
    monthlyPrice: '$9.99',
    yearlyPrice: '$6.99',
    description: 'Get more visibility with extra boosts',
  },
  {
    id: 'gold',
    name: 'Spark Gold',
    monthlyPrice: '$29.99',
    yearlyPrice: '$20.99',
    description: 'All Plus features • See top picks first • Priority support',
  },
];

const FEATURES = [
  { icon: '👁️', text: 'See everyone who already liked you' },
  { icon: '⚡', text: 'Get more views with weekly boosts' },
  { icon: '∞', text: 'Enjoy unlimited likes every day' },
];

// ─── PlanCard ─────────────────────────────────────────────────────────────────
// Renders a single subscription plan card.
// Selected card gets a pink border; popular plans show a badge.

function PlanCard({
  plan,
  selected,
  billing,
  onSelect,
  isDark,
}: {
  plan: Plan;
  selected: boolean;
  billing: BillingCycle;
  onSelect: () => void;
  isDark: boolean;
}) {
  const price = billing === 'yearly' && plan.yearlyPrice
    ? plan.yearlyPrice
    : plan.monthlyPrice;

  return (
    <TouchableOpacity
      onPress={onSelect}
      activeOpacity={0.85}
      className={`rounded-2xl p-4 mb-3 ${isDark ? 'bg-[#1a1a1a]' : 'bg-white'}`}
      style={{
        borderWidth: selected ? 2 : 1.5,
        borderColor: selected ? '#FF4B7C' : isDark ? '#2a2a2a' : '#eee',
        shadowColor: selected ? '#FF4B7C' : '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: selected ? 0.15 : 0.05,
        shadowRadius: 8,
        elevation: selected ? 4 : 1,
      }}
    >
      {/* Plan name + popular badge */}
      <View className="flex-row items-center justify-between mb-1">
        <Text
          className={`text-base font-bold ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}
        >
          {plan.name}
        </Text>
        {plan.popular && (
          <View className="px-2.5 py-1 rounded-full bg-[#fff0f4]">
            <Text className="text-[#FF4B7C] text-xs font-bold">Most popular</Text>
          </View>
        )}
      </View>

      {/* Price */}
      <View className="flex-row items-baseline gap-1 mb-1">
        <Text
          className={`text-2xl font-black ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}
        >
          {price}
        </Text>
        <Text className="text-sm text-gray-400 font-medium">/ month</Text>
        {billing === 'yearly' && (
          <Text className="text-xs text-[#FF4B7C] font-semibold ml-1">Billed yearly</Text>
        )}
      </View>

      {/* Description */}
      <Text className="text-sm text-gray-400">{plan.description}</Text>
    </TouchableOpacity>
  );
}

// ─── PremiumScreen (Main export) ──────────────────────────────────────────────

export default function PremiumScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [billing, setBilling] = useState<BillingCycle>('monthly');
  const [selectedPlan, setSelectedPlan] = useState<string>('plus');

  const currentPlan = PLANS.find((p) => p.id === selectedPlan)!;
  const currentPrice =
    billing === 'yearly' && currentPlan.yearlyPrice
      ? currentPlan.yearlyPrice
      : currentPlan.monthlyPrice;

  const handleContinue = () => {
    Alert.alert(
      'Subscribe',
      `Subscribe to ${currentPlan.name} for ${currentPrice}/month?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Subscribe',
          onPress: () => Alert.alert('Success', 'Welcome to Premium! 🎉'),
        },
      ]
    );
  };

  return (
    <View
      className={`flex-1 ${isDark ? 'bg-[#0f0f0f]' : 'bg-[#fdf0f3]'}`}
      style={{ paddingTop: insets.top }}
    >
      {/* ── Header ───────────────────────────────────────────────────────── */}
      <View className="flex-row items-center justify-between px-4 py-3">
        {/* Back button */}
        <TouchableOpacity
          onPress={() => router.back()}
          className={`w-9 h-9 rounded-full items-center justify-center ${
            isDark ? 'bg-[#1e1e1e]' : 'bg-white'
          }`}
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.08,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <Text className={`text-lg ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}>‹</Text>
        </TouchableOpacity>

        {/* Title */}
        <View className="flex-row items-center gap-2">
          <Text style={{ fontSize: 18 }}>⭐</Text>
          <Text
            className="text-lg font-black"
            style={{ color: '#FF4B7C' }}
          >
            Premium plans
          </Text>
        </View>

        {/* Close button */}
        <TouchableOpacity
          onPress={() => router.back()}
          className={`w-9 h-9 rounded-full items-center justify-center ${
            isDark ? 'bg-[#1e1e1e]' : 'bg-white'
          }`}
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.08,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <Text className={`text-base ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* ── Hero card ────────────────────────────────────────────────── */}
        <View
          className={`mx-4 mt-2 mb-5 rounded-2xl p-5 ${isDark ? 'bg-[#1a1a1a]' : 'bg-white'}`}
          style={{
            shadowColor: '#FF4B7C',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.07,
            shadowRadius: 10,
            elevation: 2,
          }}
        >
          <Text
            className={`text-xl font-black mb-1 ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}
          >
            Get more from Spark
          </Text>
          <Text className="text-sm text-gray-400 mb-4 leading-5">
            See who likes you, stand out with premium boosts, and match faster with unlimited likes.
          </Text>

          {/* Feature list */}
          {FEATURES.map((feature, i) => (
            <View key={i} className="flex-row items-center gap-3 mb-2">
              <Text style={{ fontSize: 16, width: 22, textAlign: 'center' }}>
                {feature.icon}
              </Text>
              <Text
                className={`text-sm font-medium flex-1 ${
                  isDark ? 'text-gray-300' : 'text-[#333]'
                }`}
              >
                {feature.text}
              </Text>
            </View>
          ))}
        </View>

        {/* ── Billing toggle ───────────────────────────────────────────── */}
        <View className="flex-row items-center justify-between px-4 mb-3">
          <Text
            className={`text-base font-bold ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}
          >
            Choose your plan
          </Text>

          {/* Monthly / Yearly pill toggle */}
          <View
            className={`flex-row rounded-full p-0.5 ${
              isDark ? 'bg-[#2a2a2a]' : 'bg-[#f0e0e5]'
            }`}
          >
            {(['monthly', 'yearly'] as BillingCycle[]).map((cycle) => (
              <TouchableOpacity
                key={cycle}
                onPress={() => setBilling(cycle)}
                className={`px-3 py-1.5 rounded-full ${
                  billing === cycle ? 'bg-white' : ''
                }`}
                style={
                  billing === cycle
                    ? {
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.1,
                        shadowRadius: 3,
                        elevation: 2,
                      }
                    : {}
                }
              >
                <Text
                  className={`text-xs font-semibold capitalize ${
                    billing === cycle
                      ? isDark ? 'text-[#1a1a1a]' : 'text-[#1a1a1a]'
                      : 'text-gray-400'
                  }`}
                >
                  {cycle}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Yearly savings badge */}
        {billing === 'yearly' && (
          <View className="mx-4 mb-3">
            <View className="self-start px-3 py-1.5 rounded-full bg-green-500">
              <Text className="text-white text-xs font-bold">Save 30% with yearly</Text>
            </View>
          </View>
        )}

        {/* ── Plan cards ───────────────────────────────────────────────── */}
        <View className="px-4">
          {PLANS.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              selected={selectedPlan === plan.id}
              billing={billing}
              onSelect={() => setSelectedPlan(plan.id)}
              isDark={isDark}
            />
          ))}
        </View>
      </ScrollView>

      {/* ── Sticky bottom CTA ────────────────────────────────────────────── */}
      <View
        className={`absolute bottom-0 left-0 right-0 px-4 ${
          isDark ? 'bg-[#0f0f0f]' : 'bg-[#fdf0f3]'
        }`}
        style={{ paddingBottom: insets.bottom + 12, paddingTop: 12 }}
      >
        {/* Continue button */}
        <TouchableOpacity
          onPress={handleContinue}
          activeOpacity={0.85}
          className="rounded-full py-4 items-center mb-2"
          style={{ backgroundColor: '#FF4B7C' }}
        >
          <Text className="text-white text-base font-black tracking-wide">
            Continue with {currentPlan.name}
          </Text>
        </TouchableOpacity>

        {/* Cancel anytime note */}
        <Text className="text-center text-xs text-gray-400">
          You can cancel anytime in your settings.
        </Text>
      </View>
    </View>
  );
}
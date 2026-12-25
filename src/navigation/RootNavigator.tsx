
import React from "react";
import { Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/home/HomeScreen";
import DiscoverScreen from "../screens/discover/DiscoverScreen";
import PlayScreen from "../screens/play/PlayScreen";
import ChallengesScreen from "../screens/challenges/ChallengesScreen";
import CommunityScreen from "../screens/community/CommunityScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";

import { colors } from "../theme/colors";

const Tab = createBottomTabNavigator();

const tabs = [
  { name: "Home", component: HomeScreen, symbol: "⌂" },
  { name: "Discover", component: DiscoverScreen, symbol: "✦" },
  { name: "Play", component: PlayScreen, symbol: "▶" },
  { name: "Challenges", component: ChallengesScreen, symbol: "◎" },
  { name: "Community", component: CommunityScreen, symbol: "♧" },
  { name: "Profile", component: ProfileScreen, symbol: "○" },
] as const;

export default function RootNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primaryLight,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 9,
          fontFamily: "Inter_500Medium",
        },
      }}
    >
      {tabs.map((tab) => (
        <Tab.Screen
          key={tab.name}
          name={tab.name}
          component={tab.component}
          options={{
            tabBarIcon: ({ color }) => (
              <Text style={{ color, fontSize: 20 }}>
                {tab.symbol}
              </Text>
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}

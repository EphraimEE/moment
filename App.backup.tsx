
import React from "react";
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  Pressable,
  View,
} from "react-native";
import {
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from "@expo-google-fonts/inter";

import { colors } from "./src/theme/colors";
import { spacing } from "./src/theme/spacing";

type QuickAction = {
  label: string;
  symbol: string;
  color: string;
};

const quickActions: QuickAction[] = [
  { label: "Discover", symbol: "✦", color: colors.primary },
  { label: "Play", symbol: "▶", color: colors.cyan },
  { label: "Decide", symbol: "◇", color: colors.coral },
  { label: "Create", symbol: "+", color: colors.lime },
];

function SectionHeading({
  title,
  action,
}: {
  title: string;
  action?: string;
}) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? (
        <Pressable onPress={() => Alert.alert(action)}>
          <Text style={styles.sectionAction}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function QuickActionCard({ item }: { item: QuickAction }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.quickAction,
        pressed && styles.pressed,
      ]}
      onPress={() => Alert.alert(item.label, `${item.label} is coming soon.`)}
    >
      <View style={[styles.actionIcon, { backgroundColor: item.color }]}>
        <Text style={styles.actionSymbol}>{item.symbol}</Text>
      </View>
      <Text style={styles.actionLabel}>{item.label}</Text>
    </Pressable>
  );
}

function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });

  if (!fontsLoaded) {
    return <View style={styles.loading} />;
  }

  return (
  <SafeAreaProvider>
    <SafeAreaView
      style={styles.container}
      edges={["top", "bottom"]}
    >
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>
            MOMENT<Text style={styles.brandDot}>.</Text>
          </Text>
          <Text style={styles.tagline}>MAKE TODAY INTERESTING</Text>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            style={styles.headerButton}
            onPress={() => Alert.alert("Search", "Search is coming soon.")}
          >
            <Text style={styles.headerIcon}>⌕</Text>
          </Pressable>

          <Pressable
            style={styles.avatar}
            onPress={() => Alert.alert("Profile", "Your profile is coming soon.")}
          >
            <Text style={styles.avatarText}>Y</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.greeting}>
          <Text style={styles.eyebrow}>YOUR DAY, YOUR WAY</Text>
          <Text style={styles.greetingTitle}>Make today count.</Text>
          <Text style={styles.greetingSubtitle}>
            There's always something interesting waiting for you.
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.hero,
            pressed && styles.pressed,
          ]}
          onPress={() =>
            Alert.alert("Featured Moment", "Your featured experience is coming soon.")
          }
        >
          <View style={styles.heroTop}>
            <Text style={styles.heroBadge}>✦  TODAY'S FEATURE</Text>
            <Text style={styles.heroArrow}>↗</Text>
          </View>

          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>
              Break your{"\n"}usual routine.
            </Text>
            <Text style={styles.heroDescription}>
              Find something new to do, discover a fresh idea or challenge yourself.
            </Text>
            <View style={styles.heroButton}>
              <Text style={styles.heroButtonText}>Explore a Moment  →</Text>
            </View>
          </View>

          <View style={styles.heroDecoration}>
            <View style={styles.heroCircleOne} />
            <View style={styles.heroCircleTwo} />
          </View>
        </Pressable>

        <SectionHeading title="What are we doing?" />

        <View style={styles.quickActions}>
          {quickActions.map((item) => (
            <QuickActionCard key={item.label} item={item} />
          ))}
        </View>

        <SectionHeading title="Picked for you" action="See all" />

        <View style={styles.recommendationCard}>
          <View style={styles.recommendationVisual}>
            <Text style={styles.recommendationEmoji}>🧩</Text>
            <View style={styles.recommendationTag}>
              <Text style={styles.recommendationTagText}>QUICK EXPERIENCE</Text>
            </View>
          </View>
          <View style={styles.recommendationInfo}>
            <Text style={styles.recommendationTitle}>
              Give your brain a little workout
            </Text>
            <Text style={styles.recommendationDescription}>
              Try something that makes you think differently.
            </Text>
            <Text style={styles.metadata}>5–10 MIN  ·  SOLO  ·  FREE</Text>
          </View>
        </View>

        <SectionHeading title="Your Space" action="View all" />

        <View style={styles.spaceCard}>
          <View style={styles.spaceIcon}>
            <Text style={styles.spaceEmoji}>📌</Text>
          </View>
          <View style={styles.spaceText}>
            <Text style={styles.spaceTitle}>Your plans start here</Text>
            <Text style={styles.spaceDescription}>
              Keep your ideas, plans and goals in one place.
            </Text>
          </View>
          <Text style={styles.spaceArrow}>→</Text>
        </View>

        <View style={styles.bottomMessage}>
          <Text style={styles.bottomMessageText}>
            A little curiosity can change an entire day.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        {[
          { label: "Home", symbol: "⌂" },
          { label: "Discover", symbol: "✦" },
          { label: "Play", symbol: "▶" },
          { label: "Challenges", symbol: "◎" },
          { label: "Community", symbol: "♧" },
          { label: "Profile", symbol: "○" },
        ].map((item, index) => (
          <Pressable
            key={item.label}
            style={styles.navItem}
            onPress={() =>
              index === 0
                ? undefined
                : Alert.alert(item.label, `${item.label} screen is coming next.`)
            }
          >
            <Text
              style={[
                styles.navSymbol,
                index === 0 && styles.activeNav,
              ]}
            >
              {item.symbol}
            </Text>
            <Text
              style={[
                styles.navLabel,
                index === 0 && styles.activeNav,
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View>
        </SafeAreaView>
  </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loading: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  brand: {
    color: colors.text,
    fontSize: 25,
    fontFamily: "Inter_800ExtraBold",
    letterSpacing: -1,
  },
  brandDot: {
    color: colors.primary,
  },
  tagline: {
    color: colors.textMuted,
    fontSize: 8,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1.5,
    marginTop: 2,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  headerIcon: {
    fontSize: 27,
    color: colors.text,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "Inter_700Bold",
  },
  scrollContent: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: 30,
  },
  greeting: {
    marginBottom: spacing.xl,
  },
  eyebrow: {
    color: colors.primaryLight,
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1.5,
    marginBottom: spacing.sm,
  },
  greetingTitle: {
    color: colors.text,
    fontSize: 27,
    fontFamily: "Inter_800ExtraBold",
    letterSpacing: -1,
  },
  greetingSubtitle: {
    color: colors.textMuted,
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 7,
    lineHeight: 20,
  },
  hero: {
    backgroundColor: "#292044",
    borderRadius: 22,
    minHeight: 250,
    padding: spacing.xl,
    overflow: "hidden",
    marginBottom: spacing.xxxl,
  },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heroBadge: {
    color: colors.primaryLight,
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1,
  },
  heroArrow: {
    color: colors.text,
    fontSize: 22,
  },
  heroContent: {
    marginTop: 25,
    zIndex: 2,
  },
  heroTitle: {
    color: colors.text,
    fontSize: 29,
    lineHeight: 35,
    fontFamily: "Inter_800ExtraBold",
    letterSpacing: -1,
  },
  heroDescription: {
    color: "#D2CDE2",
    fontSize: 12,
    lineHeight: 19,
    fontFamily: "Inter_400Regular",
    marginTop: 10,
    maxWidth: "85%",
  },
  heroButton: {
    alignSelf: "flex-start",
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 11,
    marginTop: 17,
  },
  heroButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontFamily: "Inter_700Bold",
  },
  heroDecoration: {
    position: "absolute",
    right: -40,
    bottom: -75,
  },
  heroCircleOne: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1,
    borderColor: "#FFFFFF18",
  },
  heroCircleTwo: {
    position: "absolute",
    width: 125,
    height: 125,
    borderRadius: 63,
    backgroundColor: "#8757FF20",
    top: 27,
    left: 27,
  },
  sectionHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.4,
  },
  sectionAction: {
    color: colors.primaryLight,
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.xxxl,
  },
  quickAction: {
    alignItems: "center",
    gap: 9,
  },
  actionIcon: {
    width: 57,
    height: 57,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  actionSymbol: {
    color: "#101116",
    fontSize: 23,
    fontFamily: "Inter_700Bold",
  },
  actionLabel: {
    color: colors.text,
    fontSize: 10,
    fontFamily: "Inter_500Medium",
  },
  recommendationCard: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: spacing.xxxl,
  },
  recommendationVisual: {
    height: 120,
    backgroundColor: "#25233B",
    alignItems: "center",
    justifyContent: "center",
  },
  recommendationEmoji: {
    fontSize: 43,
  },
  recommendationTag: {
    position: "absolute",
    bottom: 10,
    left: 12,
    backgroundColor: "#101116CC",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 7,
  },
  recommendationTagText: {
    color: colors.cyan,
    fontSize: 8,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.8,
  },
  recommendationInfo: {
    padding: spacing.lg,
  },
  recommendationTitle: {
    color: colors.text,
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
  recommendationDescription: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 6,
  },
  metadata: {
    color: colors.primaryLight,
    fontSize: 9,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.7,
    marginTop: 13,
  },
  spaceCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.xxxl,
  },
  spaceIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#303044",
    alignItems: "center",
    justifyContent: "center",
  },
  spaceEmoji: {
    fontSize: 19,
  },
  spaceText: {
    flex: 1,
    marginLeft: 12,
  },
  spaceTitle: {
    color: colors.text,
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  spaceDescription: {
    color: colors.textMuted,
    fontSize: 10,
    fontFamily: "Inter_400Regular",
    marginTop: 5,
  },
  spaceArrow: {
    color: colors.primaryLight,
    fontSize: 20,
  },
  bottomMessage: {
    alignItems: "center",
    paddingVertical: spacing.lg,
  },
  bottomMessageText: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
  },
  bottomNav: {
    minHeight: 66,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 3,
    paddingVertical: 8,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    gap: 4,
  },
  navSymbol: {
    color: colors.textMuted,
    fontSize: 19,
  },
  navLabel: {
    color: colors.textMuted,
    fontSize: 8,
    fontFamily: "Inter_500Medium",
  },
  activeNav: {
    color: colors.primaryLight,
  },
  pressed: {
    opacity: 0.75,
  },
});

export default App;

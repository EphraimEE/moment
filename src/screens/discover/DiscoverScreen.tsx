
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";

import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";

const categories = [
  { name: "Everything", symbol: "✦" },
  { name: "Games", symbol: "🎮" },
  { name: "Learning", symbol: "📚" },
  { name: "Entertainment", symbol: "🎬" },
  { name: "Lifestyle", symbol: "🌱" },
];

const trending = [
  {
    category: "INTERACTIVE",
    title: "What would you do?",
    description: "Explore interesting situations and see how others respond.",
    symbol: "💭",
    color: colors.primary,
  },
  {
    category: "GAMES",
    title: "Test your instincts",
    description: "Quick games that put your thinking to the test.",
    symbol: "⚡",
    color: colors.cyan,
  },
  {
    category: "COMMUNITY",
    title: "Find your people",
    description: "Discover conversations and communities around your interests.",
    symbol: "🌍",
    color: colors.coral,
  },
];

export default function DiscoverScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>EXPLORE THE POSSIBILITIES</Text>
          <Text style={styles.heading}>Discover</Text>
        </View>

        <Pressable style={styles.searchButton}>
          <Text style={styles.searchSymbol}>⌕</Text>
        </Pressable>
      </View>

      <Text style={styles.subtitle}>
        Find something interesting. Make today different.
      </Text>

      <View style={styles.featured}>
        <View style={styles.featuredTop}>
          <Text style={styles.featuredLabel}>✦  FEATURED EXPERIENCE</Text>
          <Text style={styles.featuredTag}>TODAY'S PICK</Text>
        </View>

        <Text style={styles.featuredTitle}>
          Curiosity looks good on you.
        </Text>

        <Text style={styles.featuredDescription}>
          Step outside your usual routine. Discover something you didn't know
          you needed.
        </Text>

        <Pressable style={styles.featuredButton}>
          <Text style={styles.featuredButtonText}>Explore now  →</Text>
        </Pressable>

        <Text style={styles.featuredDecoration}>✳</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Explore categories</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category, index) => (
            <Pressable
              key={category.name}
              style={[
                styles.category,
                index === 0 && styles.activeCategory,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  index === 0 && styles.activeCategoryText,
                ]}
              >
                {category.symbol}  {category.name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Trending right now</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>

        {trending.map((item) => (
          <Pressable key={item.title} style={styles.trendingCard}>
            <View
              style={[
                styles.trendingIcon,
                { backgroundColor: item.color + "22" },
              ]}
            >
              <Text style={styles.trendingSymbol}>{item.symbol}</Text>
            </View>

            <View style={styles.trendingInfo}>
              <Text style={styles.trendingCategory}>{item.category}</Text>
              <Text style={styles.trendingTitle}>{item.title}</Text>
              <Text style={styles.trendingDescription}>
                {item.description}
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.bottomNote}>
        <Text style={styles.bottomSymbol}>✦</Text>
        <Text style={styles.bottomText}>
          There's always something new to experience.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxxl,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  eyebrow: {
    color: colors.primaryLight,
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1.5,
    marginBottom: spacing.xs,
  },
  heading: {
    color: colors.text,
    fontSize: 32,
    fontFamily: "Inter_800ExtraBold",
  },
  searchButton: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  searchSymbol: {
    color: colors.text,
    fontSize: 29,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: spacing.sm,
    marginBottom: spacing.xxl,
  },
  featured: {
    backgroundColor: "#30234F",
    borderRadius: 24,
    padding: spacing.xl,
    minHeight: 230,
    overflow: "hidden",
    marginBottom: spacing.xxxl,
  },
  featuredTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  featuredLabel: {
    color: colors.primaryLight,
    fontSize: 9,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1,
  },
  featuredTag: {
    color: colors.lime,
    fontSize: 8,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.7,
  },
  featuredTitle: {
    color: colors.text,
    fontSize: 26,
    lineHeight: 33,
    fontFamily: "Inter_800ExtraBold",
    maxWidth: 240,
    marginTop: spacing.xl,
  },
  featuredDescription: {
    color: "#D0C8E4",
    fontSize: 12,
    lineHeight: 19,
    fontFamily: "Inter_400Regular",
    maxWidth: 250,
    marginTop: spacing.sm,
  },
  featuredButton: {
    alignSelf: "flex-start",
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginTop: spacing.xl,
  },
  featuredButtonText: {
    color: colors.text,
    fontSize: 12,
    fontFamily: "Inter_700Bold",
  },
  featuredDecoration: {
    position: "absolute",
    right: 8,
    bottom: 8,
    fontSize: 105,
    color: "#7655A8",
    opacity: 0.3,
  },
  section: {
    marginBottom: spacing.xxxl,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  seeAll: {
    color: colors.primaryLight,
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  categoryList: {
    gap: spacing.sm,
  },
  category: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  activeCategory: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryText: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  activeCategoryText: {
    color: colors.text,
  },
  trendingCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  trendingIcon: {
    width: 49,
    height: 49,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  trendingSymbol: {
    fontSize: 23,
  },
  trendingInfo: {
    flex: 1,
  },
  trendingCategory: {
    color: colors.textMuted,
    fontSize: 8,
    letterSpacing: 1,
    fontFamily: "Inter_700Bold",
    marginBottom: 4,
  },
  trendingTitle: {
    color: colors.text,
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    marginBottom: 4,
  },
  trendingDescription: {
    color: colors.textMuted,
    fontSize: 10,
    lineHeight: 15,
    fontFamily: "Inter_400Regular",
  },
  arrow: {
    color: colors.textMuted,
    fontSize: 25,
    marginLeft: spacing.sm,
  },
  bottomNote: {
    alignItems: "center",
    paddingVertical: spacing.xl,
  },
  bottomSymbol: {
    color: colors.primaryLight,
    fontSize: 22,
    marginBottom: spacing.sm,
  },
  bottomText: {
    color: colors.textMuted,
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
});

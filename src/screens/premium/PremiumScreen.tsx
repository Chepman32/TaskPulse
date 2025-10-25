import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '@types/index';
import { lightColors } from '@constants/colors';
import { typography } from '@constants/typography';
import { spacing, borderRadius } from '@constants/spacing';
import { Button } from '@components/common';

type PremiumNavigationProp = StackNavigationProp<RootStackParamList, 'Premium'>;

const features = [
  { title: 'Unlimited Lists', description: 'Create as many lists as you need' },
  { title: 'Advanced Themes', description: 'Beautiful themes and color customization' },
  { title: 'Custom App Icons', description: 'Personalize your home screen' },
  { title: 'Location Reminders', description: 'Get reminded at specific locations' },
  { title: 'Collaboration', description: 'Share lists with family and colleagues' },
  { title: 'Advanced Statistics', description: 'Detailed productivity insights' },
  { title: 'Smart Lists', description: 'Automatically filtered views' },
  { title: 'Widgets', description: 'Home screen and lock screen widgets' },
];

const PremiumScreen: React.FC = () => {
  const navigation = useNavigation<PremiumNavigationProp>();

  const handlePurchase = () => {
    // TODO: Implement IAP
    alert('Purchase flow coming soon!');
  };

  const handleRestore = () => {
    // TODO: Implement restore
    alert('Restore purchases coming soon!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeButton}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.icon}>👑</Text>
        <Text style={styles.title}>Unlock Premium Features</Text>
        <Text style={styles.subtitle}>
          Take your productivity to the next level
        </Text>

        <View style={styles.featuresContainer}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureRow}>
              <Text style={styles.checkmark}>✓</Text>
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.pricing}>
          <Text style={styles.priceTitle}>One-Time Payment</Text>
          <Text style={styles.price}>$4.99</Text>
          <View style={styles.benefits}>
            <Text style={styles.benefit}>✓ Lifetime access</Text>
            <Text style={styles.benefit}>✓ All future updates</Text>
            <Text style={styles.benefit}>✓ No subscriptions</Text>
          </View>
        </View>

        <Button
          title="Purchase for $4.99"
          onPress={handlePurchase}
          fullWidth
        />

        <TouchableOpacity style={styles.restoreButton} onPress={handleRestore}>
          <Text style={styles.restoreText}>Restore Purchase</Text>
        </TouchableOpacity>

        <View style={styles.legal}>
          <TouchableOpacity>
            <Text style={styles.legalText}>Terms of Service</Text>
          </TouchableOpacity>
          <Text style={styles.legalText}> • </Text>
          <TouchableOpacity>
            <Text style={styles.legalText}>Privacy Policy</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
  },
  header: {
    padding: spacing.lg,
    alignItems: 'flex-start',
  },
  closeButton: {
    fontSize: 28,
    color: lightColors.textSecondary,
  },
  content: {
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
  },
  icon: {
    fontSize: 80,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.title1,
    color: lightColors.textPrimary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: lightColors.textSecondary,
    marginBottom: spacing.xl,
    textAlign: 'center',
  },
  featuresContainer: {
    width: '100%',
    marginBottom: spacing.xl,
  },
  featureRow: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  checkmark: {
    fontSize: 20,
    color: lightColors.success,
    marginRight: spacing.md,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    ...typography.headline,
    color: lightColors.textPrimary,
    marginBottom: spacing.xs,
  },
  featureDescription: {
    ...typography.footnote,
    color: lightColors.textSecondary,
  },
  pricing: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    paddingVertical: spacing.xl,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: lightColors.separator,
    width: '100%',
  },
  priceTitle: {
    ...typography.callout,
    color: lightColors.textSecondary,
    marginBottom: spacing.sm,
  },
  price: {
    ...typography.largeTitle,
    color: lightColors.primary,
    fontWeight: 'bold',
    marginBottom: spacing.md,
  },
  benefits: {
    alignItems: 'center',
  },
  benefit: {
    ...typography.callout,
    color: lightColors.textSecondary,
    marginVertical: spacing.xs,
  },
  restoreButton: {
    padding: spacing.lg,
  },
  restoreText: {
    ...typography.body,
    color: lightColors.primary,
  },
  legal: {
    flexDirection: 'row',
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
  legalText: {
    ...typography.caption1,
    color: lightColors.textTertiary,
  },
});

export default PremiumScreen;

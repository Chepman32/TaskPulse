import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { lightColors } from '@constants/colors';
import { typography } from '@constants/typography';

const SearchScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Search Screen</Text>
      <Text style={styles.subtitle}>Coming soon...</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: lightColors.background, justifyContent: 'center', alignItems: 'center' },
  title: { ...typography.title1, color: lightColors.textPrimary },
  subtitle: { ...typography.body, color: lightColors.textSecondary, marginTop: 8 },
});

export default SearchScreen;

import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '@types/index';
import { useListsStore } from '@store/lists';
import { lightColors } from '@constants/colors';
import { typography } from '@constants/typography';
import { spacing, borderRadius, shadows } from '@constants/spacing';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { lists, fetchLists, createList } = useListsStore();

  useEffect(() => {
    fetchLists();
  }, []);

  const handleListPress = (listId: string) => {
    navigation.navigate('ListDetail', { listId });
  };

  const handleCreateList = async () => {
    try {
      await createList({
        name: 'New List',
        icon: 'list',
        color: lightColors.blue,
      });
    } catch (error) {
      console.error('Error creating list:', error);
    }
  };

  const renderListCard = ({ item }: any) => (
    <TouchableOpacity
      style={[styles.listCard, { borderLeftColor: item.color, borderLeftWidth: 4 }]}
      onPress={() => handleListPress(item.id)}
      activeOpacity={0.7}>
      <View style={styles.listCardHeader}>
        <Text style={styles.listName}>{item.name}</Text>
      </View>
      <Text style={styles.listTaskCount}>0 tasks</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>TaskPulse</Text>
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => navigation.navigate('Settings')}>
          <Text style={styles.settingsIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={lists}
        renderItem={renderListCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No lists yet</Text>
            <Text style={styles.emptySubtext}>Create your first list to get started</Text>
          </View>
        }
      />

      <TouchableOpacity style={styles.fab} onPress={handleCreateList} activeOpacity={0.8}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  title: {
    ...typography.largeTitle,
    color: lightColors.textPrimary,
  },
  settingsButton: {
    padding: spacing.sm,
  },
  settingsIcon: {
    fontSize: 24,
  },
  listContainer: {
    padding: spacing.lg,
  },
  listCard: {
    backgroundColor: lightColors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.small,
  },
  listCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  listName: {
    ...typography.headline,
    color: lightColors.textPrimary,
  },
  listTaskCount: {
    ...typography.footnote,
    color: lightColors.textSecondary,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyText: {
    ...typography.title2,
    color: lightColors.textSecondary,
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    ...typography.body,
    color: lightColors.textTertiary,
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: lightColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.medium,
  },
  fabText: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: '300',
  },
});

export default HomeScreen;

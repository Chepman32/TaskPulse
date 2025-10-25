import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '@types/index';
import { useTasksStore } from '@store/tasks';
import { lightColors } from '@constants/colors';
import { typography } from '@constants/typography';
import { spacing, borderRadius } from '@constants/spacing';
import { useDebounce } from '@hooks/useDebounce';

type SearchNavigationProp = StackNavigationProp<RootStackParamList, 'Search'>;

const SearchScreen: React.FC = () => {
  const navigation = useNavigation<SearchNavigationProp>();
  const { tasks } = useTasksStore();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  const allTasks = Array.from(tasks.values()).flat();
  const filteredTasks = debouncedQuery
    ? allTasks.filter((task) =>
        task.title.toLowerCase().includes(debouncedQuery.toLowerCase())
      )
    : [];

  const handleTaskPress = (taskId: string, listId: string) => {
    navigation.navigate('TaskDetail', { taskId, listId });
  };

  const renderTask = ({ item }: any) => (
    <TouchableOpacity
      style={styles.taskCard}
      onPress={() => handleTaskPress(item.id, item.listId)}
      activeOpacity={0.7}>
      <Text style={styles.taskTitle}>{item.title}</Text>
      {item.notes && <Text style={styles.taskNotes}>{item.notes}</Text>}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="Search tasks..."
          placeholderTextColor={lightColors.textTertiary}
          autoFocus
        />
      </View>

      <FlatList
        data={filteredTasks}
        renderItem={renderTask}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {query ? 'No tasks found' : 'Start typing to search'}
            </Text>
          </View>
        }
      />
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
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: lightColors.separator,
  },
  backIcon: {
    fontSize: 28,
    color: lightColors.primary,
    marginRight: spacing.md,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: lightColors.textPrimary,
    height: 40,
    paddingHorizontal: spacing.md,
    backgroundColor: lightColors.backgroundSecondary,
    borderRadius: borderRadius.round,
  },
  listContainer: {
    padding: spacing.lg,
  },
  taskCard: {
    backgroundColor: lightColors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  taskTitle: {
    ...typography.body,
    color: lightColors.textPrimary,
    marginBottom: spacing.xs,
  },
  taskNotes: {
    ...typography.footnote,
    color: lightColors.textSecondary,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyText: {
    ...typography.body,
    color: lightColors.textTertiary,
  },
});

export default SearchScreen;

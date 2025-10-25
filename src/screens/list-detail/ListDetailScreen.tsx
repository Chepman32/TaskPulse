import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '@types/index';
import { useTasksStore } from '@store/tasks';
import { useListsStore } from '@store/lists';
import { lightColors } from '@constants/colors';
import { typography } from '@constants/typography';
import { spacing, borderRadius, shadows } from '@constants/spacing';
import { Checkbox, FAB } from '@components/common';
import { formatTaskDate } from '@utils/date';
import { getPriorityColor } from '@utils/helpers';
import { hapticService } from '@services/haptics';

type ListDetailScreenNavigationProp = StackNavigationProp<RootStackParamList, 'ListDetail'>;
type ListDetailScreenRouteProp = RouteProp<RootStackParamList, 'ListDetail'>;

const ListDetailScreen: React.FC = () => {
  const navigation = useNavigation<ListDetailScreenNavigationProp>();
  const route = useRoute<ListDetailScreenRouteProp>();
  const { listId } = route.params;

  const { tasks, fetchTasksForList, toggleTaskComplete } = useTasksStore();
  const { getListById } = useListsStore();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const list = getListById(listId);
  const listTasks = tasks.get(listId) || [];

  useEffect(() => {
    fetchTasksForList(listId);
  }, [listId]);

  const filteredTasks = listTasks.filter((task) => {
    if (filter === 'active') return !task.isCompleted;
    if (filter === 'completed') return task.isCompleted;
    return true;
  });

  const handleTaskPress = (taskId: string) => {
    navigation.navigate('TaskDetail', { taskId, listId });
  };

  const handleToggleComplete = async (taskId: string) => {
    hapticService.success();
    await toggleTaskComplete(taskId);
  };

  const handleCreateTask = () => {
    navigation.navigate('TaskDetail', { listId });
  };

  const renderTask = ({ item }: any) => (
    <TouchableOpacity
      style={styles.taskCard}
      onPress={() => handleTaskPress(item.id)}
      activeOpacity={0.7}>
      <View style={styles.taskContent}>
        <Checkbox
          checked={item.isCompleted}
          onToggle={() => handleToggleComplete(item.id)}
          size="medium"
        />
        <View style={styles.taskDetails}>
          <Text
            style={[
              styles.taskTitle,
              item.isCompleted && styles.taskTitleCompleted,
            ]}>
            {item.title}
          </Text>
          {(item.dueDate || item.priority > 0) && (
            <View style={styles.taskMeta}>
              {item.dueDate && (
                <Text style={styles.taskDate}>{formatTaskDate(item.dueDate)}</Text>
              )}
              {item.priority > 0 && (
                <View
                  style={[
                    styles.priorityBadge,
                    { backgroundColor: getPriorityColor(item.priority, lightColors) },
                  ]}
                />
              )}
            </View>
          )}
        </View>
        {item.isFlagged && <Text style={styles.flag}>🚩</Text>}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{list?.name || 'List'}</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.filterContainer}>
        {(['all', 'active', 'completed'] as const).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterTab, filter === f && styles.filterTabActive]}
            onPress={() => setFilter(f)}>
            <Text
              style={[
                styles.filterText,
                filter === f && styles.filterTextActive,
              ]}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredTasks}
        renderItem={renderTask}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No tasks yet</Text>
            <Text style={styles.emptySubtext}>Tap + to create your first task</Text>
          </View>
        }
      />

      <FAB onPress={handleCreateTask} />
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
    paddingVertical: spacing.md,
  },
  backButton: {
    padding: spacing.sm,
  },
  backIcon: {
    fontSize: 28,
    color: lightColors.primary,
  },
  title: {
    ...typography.title2,
    color: lightColors.textPrimary,
  },
  placeholder: {
    width: 44,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  filterTab: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    borderRadius: borderRadius.round,
    backgroundColor: lightColors.backgroundSecondary,
  },
  filterTabActive: {
    backgroundColor: lightColors.primary,
  },
  filterText: {
    ...typography.callout,
    color: lightColors.textSecondary,
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  listContainer: {
    padding: spacing.lg,
  },
  taskCard: {
    backgroundColor: lightColors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.small,
  },
  taskContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskDetails: {
    flex: 1,
    marginLeft: spacing.md,
  },
  taskTitle: {
    ...typography.body,
    color: lightColors.textPrimary,
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: lightColors.textTertiary,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  taskDate: {
    ...typography.footnote,
    color: lightColors.textSecondary,
    marginRight: spacing.sm,
  },
  priorityBadge: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  flag: {
    fontSize: 16,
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
});

export default ListDetailScreen;

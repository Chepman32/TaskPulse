import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  TextInput as RNTextInput,
  Switch,
  Platform,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList, Priority } from '@types/index';
import { useTasksStore } from '@store/tasks';
import { lightColors } from '@constants/colors';
import { typography } from '@constants/typography';
import { spacing, borderRadius } from '@constants/spacing';
import { Checkbox, Button } from '@components/common';
import { validateTaskTitle } from '@utils/validation';
import { hapticService } from '@services/haptics';
import { notificationService } from '@services/notifications';

type TaskDetailNavigationProp = StackNavigationProp<RootStackParamList, 'TaskDetail'>;
type TaskDetailRouteProp = RouteProp<RootStackParamList, 'TaskDetail'>;

const TaskDetailScreen: React.FC = () => {
  const navigation = useNavigation<TaskDetailNavigationProp>();
  const route = useRoute<TaskDetailRouteProp>();
  const { taskId, listId } = route.params;

  const { getTaskById, createTask, updateTask, deleteTask } = useTasksStore();
  const task = taskId ? getTaskById(taskId) : null;

  const [title, setTitle] = useState(task?.title || '');
  const [notes, setNotes] = useState(task?.notes || '');
  const [priority, setPriority] = useState<Priority>(task?.priority || 0);
  const [isFlagged, setIsFlagged] = useState(task?.isFlagged || false);
  const [hasReminder, setHasReminder] = useState(!!task?.reminderDate);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setNotes(task.notes);
      setPriority(task.priority);
      setIsFlagged(task.isFlagged);
      setHasReminder(!!task.reminderDate);
    }
  }, [task]);

  const handleSave = async () => {
    const validation = validateTaskTitle(title);
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    try {
      if (taskId) {
        await updateTask(taskId, { title, notes, priority, isFlagged });
        hapticService.success();
        navigation.goBack();
      } else if (listId) {
        const newTaskId = await createTask({ listId, title, notes, priority, isFlagged });
        if (hasReminder) {
          const newTask = getTaskById(newTaskId);
          if (newTask) {
            notificationService.scheduleTaskReminder(newTask);
          }
        }
        hapticService.success();
        navigation.goBack();
      }
    } catch (error) {
      console.error('Error saving task:', error);
      alert('Failed to save task');
    }
  };

  const handleDelete = async () => {
    if (taskId) {
      try {
        await deleteTask(taskId);
        notificationService.cancelTaskReminder(taskId);
        hapticService.heavy();
        navigation.goBack();
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const priorityOptions: { value: Priority; label: string }[] = [
    { value: 0, label: 'None' },
    { value: 1, label: 'Low' },
    { value: 2, label: 'Medium' },
    { value: 3, label: 'High' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.headerButton}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{taskId ? 'Edit Task' : 'New Task'}</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={[styles.headerButton, styles.headerButtonDone]}>Done</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <RNTextInput
            style={styles.titleInput}
            value={title}
            onChangeText={setTitle}
            placeholder="Task title"
            placeholderTextColor={lightColors.textTertiary}
            multiline
            autoFocus={!taskId}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Notes</Text>
          <RNTextInput
            style={styles.notesInput}
            value={notes}
            onChangeText={setNotes}
            placeholder="Add notes..."
            placeholderTextColor={lightColors.textTertiary}
            multiline
            textAlignVertical="top"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Priority</Text>
          <View style={styles.priorityContainer}>
            {priorityOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.priorityButton,
                  priority === option.value && styles.priorityButtonActive,
                ]}
                onPress={() => {
                  setPriority(option.value);
                  hapticService.selection();
                }}>
                <Text
                  style={[
                    styles.priorityButtonText,
                    priority === option.value && styles.priorityButtonTextActive,
                  ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.label}>Flag Task</Text>
            <Switch
              value={isFlagged}
              onValueChange={(value) => {
                setIsFlagged(value);
                hapticService.light();
              }}
              trackColor={{ false: lightColors.separator, true: lightColors.primary }}
            />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.label}>Remind Me</Text>
            <Switch
              value={hasReminder}
              onValueChange={(value) => {
                setHasReminder(value);
                hapticService.light();
              }}
              trackColor={{ false: lightColors.separator, true: lightColors.primary }}
            />
          </View>
        </View>

        {taskId && (
          <View style={styles.dangerZone}>
            <Button
              title="Delete Task"
              onPress={handleDelete}
              variant="outline"
              color={lightColors.error}
            />
          </View>
        )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: lightColors.separator,
  },
  headerButton: {
    ...typography.body,
    color: lightColors.primary,
  },
  headerButtonDone: {
    fontWeight: '600',
  },
  headerTitle: {
    ...typography.headline,
    color: lightColors.textPrimary,
  },
  content: {
    flex: 1,
  },
  section: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: lightColors.separator,
  },
  titleInput: {
    ...typography.title2,
    color: lightColors.textPrimary,
    minHeight: 60,
  },
  label: {
    ...typography.headline,
    color: lightColors.textPrimary,
    marginBottom: spacing.sm,
  },
  notesInput: {
    ...typography.body,
    color: lightColors.textPrimary,
    minHeight: 100,
    padding: spacing.md,
    backgroundColor: lightColors.backgroundSecondary,
    borderRadius: borderRadius.md,
  },
  priorityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priorityButton: {
    flex: 1,
    paddingVertical: spacing.md,
    marginHorizontal: spacing.xs,
    borderRadius: borderRadius.md,
    backgroundColor: lightColors.backgroundSecondary,
    alignItems: 'center',
  },
  priorityButtonActive: {
    backgroundColor: lightColors.primary,
  },
  priorityButtonText: {
    ...typography.callout,
    color: lightColors.textSecondary,
  },
  priorityButtonTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dangerZone: {
    padding: spacing.lg,
    marginTop: spacing.xl,
  },
});

export default TaskDetailScreen;

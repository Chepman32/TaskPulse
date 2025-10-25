import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '@types/index';
import { lightColors } from '@constants/colors';
import { typography } from '@constants/typography';
import { spacing, borderRadius } from '@constants/spacing';
import { APP_VERSION } from '@constants/index';
import { backupService } from '@services/backup';
import { hapticService } from '@services/haptics';
import { resetDatabase } from '@database/index';

type SettingsNavigationProp = StackNavigationProp<RootStackParamList, 'Settings'>;

const SettingsScreen: React.FC = () => {
  const navigation = useNavigation<SettingsNavigationProp>();
  const [hapticEnabled, setHapticEnabled] = React.useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);

  const handleExport = async (format: 'json' | 'csv') => {
    try {
      const filePath = format === 'json'
        ? await backupService.exportToJSON()
        : await backupService.exportToCSV();
      await backupService.shareFile(filePath);
      const formatUpper = format.toUpperCase();
      Alert.alert('Success', 'Data exported to ' + formatUpper);
    } catch (error) {
      Alert.alert('Error', 'Failed to export data');
    }
  };

  const handleResetData = () => {
    Alert.alert(
      'Reset All Data',
      'This will delete all your lists and tasks. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            try {
              await resetDatabase();
              Alert.alert('Success', 'All data has been reset');
            } catch (error) {
              Alert.alert('Error', 'Failed to reset data');
            }
          },
        },
      ]
    );
  };

  const SettingsSection: React.FC<{ title: string; children: React.ReactNode }> = ({
    title,
    children,
  }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );

  const SettingsRow: React.FC<{
    label: string;
    onPress?: () => void;
    rightElement?: React.ReactNode;
  }> = ({ label, onPress, rightElement }) => (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={onPress ? 0.7 : 1}>
      <Text style={styles.rowLabel}>{label}</Text>
      {rightElement || <Text style={styles.chevron}>›</Text>}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView>
        <SettingsSection title="PREFERENCES">
          <SettingsRow label="Theme" onPress={() => {}} />
          <SettingsRow label="Accent Color" onPress={() => {}} />
          <SettingsRow label="Default List" onPress={() => {}} />
        </SettingsSection>

        <SettingsSection title="NOTIFICATIONS">
          <SettingsRow
            label="Notifications"
            rightElement={
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: lightColors.separator, true: lightColors.primary }}
              />
            }
          />
          <SettingsRow label="Sounds" onPress={() => {}} />
          <SettingsRow label="Badge Count" onPress={() => {}} />
        </SettingsSection>

        <SettingsSection title="BEHAVIOR">
          <SettingsRow
            label="Haptic Feedback"
            rightElement={
              <Switch
                value={hapticEnabled}
                onValueChange={(value) => {
                  setHapticEnabled(value);
                  hapticService.setEnabled(value);
                  hapticService.light();
                }}
                trackColor={{ false: lightColors.separator, true: lightColors.primary }}
              />
            }
          />
          <SettingsRow label="Task Sort Order" onPress={() => {}} />
          <SettingsRow label="Completed Tasks" onPress={() => {}} />
        </SettingsSection>

        <SettingsSection title="DATA">
          <SettingsRow
            label="Export to JSON"
            onPress={() => handleExport('json')}
          />
          <SettingsRow
            label="Export to CSV"
            onPress={() => handleExport('csv')}
          />
          <SettingsRow label="Storage Used" rightElement={<Text style={styles.value}>2.4 MB</Text>} />
        </SettingsSection>

        <SettingsSection title="PREMIUM">
          <SettingsRow
            label="Upgrade to Premium"
            onPress={() => navigation.navigate('Premium')}
          />
          <SettingsRow label="Restore Purchases" onPress={() => {}} />
        </SettingsSection>

        <SettingsSection title="ABOUT">
          <SettingsRow
            label="Version"
            rightElement={<Text style={styles.value}>{APP_VERSION}</Text>}
          />
          <SettingsRow label="Rate TaskPulse" onPress={() => {}} />
          <SettingsRow label="Send Feedback" onPress={() => {}} />
          <SettingsRow label="Privacy Policy" onPress={() => {}} />
        </SettingsSection>

        <View style={styles.dangerZone}>
          <TouchableOpacity style={styles.dangerButton} onPress={handleResetData}>
            <Text style={styles.dangerText}>Reset All Data</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  backIcon: {
    fontSize: 28,
    color: lightColors.primary,
  },
  title: {
    ...typography.title2,
    color: lightColors.textPrimary,
  },
  section: {
    marginTop: spacing.xl,
    backgroundColor: lightColors.surface,
  },
  sectionTitle: {
    ...typography.caption1,
    color: lightColors.textTertiary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: lightColors.backgroundSecondary,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: lightColors.separator,
  },
  rowLabel: {
    ...typography.body,
    color: lightColors.textPrimary,
  },
  chevron: {
    ...typography.title2,
    color: lightColors.textTertiary,
  },
  value: {
    ...typography.body,
    color: lightColors.textSecondary,
  },
  dangerZone: {
    padding: spacing.lg,
    marginTop: spacing.xl,
  },
  dangerButton: {
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    borderColor: lightColors.error,
    alignItems: 'center',
  },
  dangerText: {
    ...typography.headline,
    color: lightColors.error,
  },
});

export default SettingsScreen;

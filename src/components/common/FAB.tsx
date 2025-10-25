import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { lightColors } from '@constants/colors';
import { spacing, shadows } from '@constants/spacing';
import { hapticService } from '@services/haptics';

interface FABProps {
  onPress: () => void;
  icon?: string;
  color?: string;
}

const FAB: React.FC<FABProps> = ({
  onPress,
  icon = '+',
  color = lightColors.primary,
}) => {
  const handlePress = () => {
    hapticService.medium();
    onPress();
  };

  return (
    <TouchableOpacity
      style={[styles.fab, { backgroundColor: color }]}
      onPress={handlePress}
      activeOpacity={0.8}>
      <Text style={styles.icon}>{icon}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.medium,
  },
  icon: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: '300',
  },
});

export default FAB;

import React from 'react';
import { TouchableOpacity, View, StyleSheet, Text } from 'react-native';
import { lightColors } from '@constants/colors';
import { typography } from '@constants/typography';
import { spacing } from '@constants/spacing';
import { hapticService } from '@services/haptics';

interface CheckboxProps {
  checked: boolean;
  onToggle: () => void;
  label?: string;
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onToggle,
  label,
  size = 'medium',
  disabled = false,
}) => {
  const handleToggle = () => {
    hapticService.light();
    onToggle();
  };

  const getSize = () => {
    switch (size) {
      case 'small':
        return 20;
      case 'large':
        return 28;
      default:
        return 24;
    }
  };

  const boxSize = getSize();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handleToggle}
      disabled={disabled}
      activeOpacity={0.7}>
      <View
        style={[
          styles.box,
          { width: boxSize, height: boxSize },
          checked && styles.boxChecked,
          disabled && styles.disabled,
        ]}>
        {checked && <Text style={styles.checkmark}>✓</Text>}
      </View>
      {label && <Text style={styles.label}>{label}</Text>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  box: {
    borderWidth: 2,
    borderColor: lightColors.separator,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  boxChecked: {
    backgroundColor: lightColors.primary,
    borderColor: lightColors.primary,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  label: {
    ...typography.body,
    color: lightColors.textPrimary,
    marginLeft: spacing.sm,
  },
  disabled: {
    opacity: 0.4,
  },
});

export default Checkbox;

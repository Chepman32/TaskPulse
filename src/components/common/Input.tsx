import React from 'react';
import { TextInput, View, Text, StyleSheet, TextInputProps } from 'react-native';
import { typography } from '@constants/typography';
import { spacing, borderRadius } from '@constants/spacing';
import { lightColors } from '@constants/colors';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({ label, error, style, ...props }) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={[
          styles.input,
          error && styles.inputError,
          style,
        ]}
        placeholderTextColor={lightColors.textTertiary}
        {...props}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.footnote,
    color: lightColors.textSecondary,
    marginBottom: spacing.xs,
  },
  input: {
    ...typography.body,
    height: 48,
    borderWidth: 1,
    borderColor: lightColors.separator,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    backgroundColor: lightColors.surface,
    color: lightColors.textPrimary,
  },
  inputError: {
    borderColor: lightColors.error,
  },
  error: {
    ...typography.caption1,
    color: lightColors.error,
    marginTop: spacing.xs,
  },
});

export default Input;

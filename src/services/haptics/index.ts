import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { Platform } from 'react-native';

/**
 * Haptic Feedback Service
 * Provides tactile feedback for user interactions
 */

export type HapticType =
  | 'impactLight'
  | 'impactMedium'
  | 'impactHeavy'
  | 'notificationSuccess'
  | 'notificationWarning'
  | 'notificationError'
  | 'selection';

const hapticOptions = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

class HapticService {
  private enabled: boolean = true;

  /**
   * Set haptic feedback enabled state
   */
  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  /**
   * Check if haptics are enabled
   */
  isEnabled(): boolean {
    return this.enabled && Platform.OS === 'ios';
  }

  /**
   * Trigger light impact feedback
   */
  light(): void {
    if (!this.isEnabled()) return;
    ReactNativeHapticFeedback.trigger('impactLight', hapticOptions);
  }

  /**
   * Trigger medium impact feedback
   */
  medium(): void {
    if (!this.isEnabled()) return;
    ReactNativeHapticFeedback.trigger('impactMedium', hapticOptions);
  }

  /**
   * Trigger heavy impact feedback
   */
  heavy(): void {
    if (!this.isEnabled()) return;
    ReactNativeHapticFeedback.trigger('impactHeavy', hapticOptions);
  }

  /**
   * Trigger selection feedback (ratcheting)
   */
  selection(): void {
    if (!this.isEnabled()) return;
    ReactNativeHapticFeedback.trigger('selection', hapticOptions);
  }

  /**
   * Trigger success notification feedback
   */
  success(): void {
    if (!this.isEnabled()) return;
    ReactNativeHapticFeedback.trigger('notificationSuccess', hapticOptions);
  }

  /**
   * Trigger warning notification feedback
   */
  warning(): void {
    if (!this.isEnabled()) return;
    ReactNativeHapticFeedback.trigger('notificationWarning', hapticOptions);
  }

  /**
   * Trigger error notification feedback
   */
  error(): void {
    if (!this.isEnabled()) return;
    ReactNativeHapticFeedback.trigger('notificationError', hapticOptions);
  }

  /**
   * Trigger haptic feedback by type
   */
  trigger(type: HapticType): void {
    if (!this.isEnabled()) return;

    switch (type) {
      case 'impactLight':
        this.light();
        break;
      case 'impactMedium':
        this.medium();
        break;
      case 'impactHeavy':
        this.heavy();
        break;
      case 'selection':
        this.selection();
        break;
      case 'notificationSuccess':
        this.success();
        break;
      case 'notificationWarning':
        this.warning();
        break;
      case 'notificationError':
        this.error();
        break;
    }
  }
}

export const hapticService = new HapticService();
export default hapticService;

import { Model } from '@nozbe/watermelondb';
import { field, writer } from '@nozbe/watermelondb/decorators';
import type { ThemeMode, SortBy } from '@types/index';

/**
 * Settings Model
 * Singleton model for app settings
 */
export default class Settings extends Model {
  static table = 'settings';

  @field('theme') theme!: ThemeMode;
  @field('accent_color') accentColor!: string;
  @field('default_list') defaultList!: string | null;
  @field('sort_by') sortBy!: SortBy;
  @field('notifications_enabled') notificationsEnabled!: boolean;
  @field('haptic_enabled') hapticEnabled!: boolean;
  @field('sound_enabled') soundEnabled!: boolean;
  @field('badge_count') badgeCount!: boolean;
  @field('first_launch') firstLaunch!: boolean;
  @field('premium_unlocked') premiumUnlocked!: boolean;
  @field('version') version!: string;

  /**
   * Update settings
   */
  @writer async updateSettings(updates: {
    theme?: ThemeMode;
    accentColor?: string;
    defaultList?: string | null;
    sortBy?: SortBy;
    notificationsEnabled?: boolean;
    hapticEnabled?: boolean;
    soundEnabled?: boolean;
    badgeCount?: boolean;
    firstLaunch?: boolean;
    premiumUnlocked?: boolean;
    version?: string;
  }): Promise<void> {
    await this.update(settings => {
      if (updates.theme !== undefined) settings.theme = updates.theme;
      if (updates.accentColor !== undefined) settings.accentColor = updates.accentColor;
      if (updates.defaultList !== undefined) settings.defaultList = updates.defaultList;
      if (updates.sortBy !== undefined) settings.sortBy = updates.sortBy;
      if (updates.notificationsEnabled !== undefined)
        settings.notificationsEnabled = updates.notificationsEnabled;
      if (updates.hapticEnabled !== undefined) settings.hapticEnabled = updates.hapticEnabled;
      if (updates.soundEnabled !== undefined) settings.soundEnabled = updates.soundEnabled;
      if (updates.badgeCount !== undefined) settings.badgeCount = updates.badgeCount;
      if (updates.firstLaunch !== undefined) settings.firstLaunch = updates.firstLaunch;
      if (updates.premiumUnlocked !== undefined)
        settings.premiumUnlocked = updates.premiumUnlocked;
      if (updates.version !== undefined) settings.version = updates.version;
    });
  }

  /**
   * Reset settings to defaults
   */
  @writer async resetToDefaults(): Promise<void> {
    await this.update(settings => {
      settings.theme = 'auto';
      settings.accentColor = '#007AFF';
      settings.sortBy = 'manual';
      settings.notificationsEnabled = true;
      settings.hapticEnabled = true;
      settings.soundEnabled = true;
      settings.badgeCount = true;
    });
  }
}

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { ThemeConfig } from '@types/index';

/**
 * Global App Store
 * Manages UI state, theme, and global app settings
 */

interface AppState {
  // UI State
  activeScreen: string;
  isLoading: boolean;
  showModal: boolean;
  modalContent: React.ReactNode | null;

  // User Preferences
  theme: ThemeConfig | null;
  hapticEnabled: boolean;

  // Error state
  error: { message: string; code?: string } | null;

  // Actions
  setActiveScreen: (screen: string) => void;
  setLoading: (loading: boolean) => void;
  showModalContent: (content: React.ReactNode) => void;
  hideModal: () => void;
  updateTheme: (theme: ThemeConfig) => void;
  setHapticEnabled: (enabled: boolean) => void;
  setError: (error: { message: string; code?: string } | null) => void;
  clearError: () => void;
}

export const useAppStore = create<AppState>()(
  immer((set) => ({
    // Initial state
    activeScreen: 'Home',
    isLoading: false,
    showModal: false,
    modalContent: null,
    theme: null,
    hapticEnabled: true,
    error: null,

    // Actions
    setActiveScreen: (screen: string) =>
      set((state) => {
        state.activeScreen = screen;
      }),

    setLoading: (loading: boolean) =>
      set((state) => {
        state.isLoading = loading;
      }),

    showModalContent: (content: React.ReactNode) =>
      set((state) => {
        state.showModal = true;
        state.modalContent = content;
      }),

    hideModal: () =>
      set((state) => {
        state.showModal = false;
        state.modalContent = null;
      }),

    updateTheme: (theme: ThemeConfig) =>
      set((state) => {
        state.theme = theme;
      }),

    setHapticEnabled: (enabled: boolean) =>
      set((state) => {
        state.hapticEnabled = enabled;
      }),

    setError: (error: { message: string; code?: string } | null) =>
      set((state) => {
        state.error = error;
      }),

    clearError: () =>
      set((state) => {
        state.error = null;
      }),
  }))
);

export default useAppStore;

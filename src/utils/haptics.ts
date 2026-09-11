import * as Haptics from 'expo-haptics';
import { useReaderStore } from '../store/useReaderStore';

/**
 * Trigger haptic feedback only if user has enabled vibration/haptics in settings.
 */
export const triggerHaptic = {
  selection: () => {
    try {
      if (!useReaderStore.getState().hapticsEnabled) return;
      Haptics.selectionAsync().catch(() => {});
    } catch {}
  },
  impactLight: () => {
    try {
      if (!useReaderStore.getState().hapticsEnabled) return;
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    } catch {}
  },
  impactMedium: () => {
    try {
      if (!useReaderStore.getState().hapticsEnabled) return;
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    } catch {}
  },
  success: () => {
    try {
      if (!useReaderStore.getState().hapticsEnabled) return;
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    } catch {}
  },
  warning: () => {
    try {
      if (!useReaderStore.getState().hapticsEnabled) return;
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
    } catch {}
  },
};

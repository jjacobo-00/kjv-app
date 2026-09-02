import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system/legacy';

const CRASH_STORAGE_KEY = 'KJV_APP_LAST_FATAL_CRASH';
const CRASH_LOG_FILE = `${FileSystem.documentDirectory}kjv_crash_dump.txt`;

export interface CrashReport {
  timestamp: string;
  isFatal: boolean;
  message: string;
  stack?: string;
  componentStack?: string;
}

let isHandlerConfigured = false;

/**
 * Attaches a bulletproof global error interceptor to capture any crash
 * even before React renders or inside async background operations.
 */
export function setupGlobalCrashHandler(): void {
  if (isHandlerConfigured) return;
  isHandlerConfigured = true;

  const defaultHandler = (globalThis as any).ErrorUtils?.getGlobalHandler?.();

  (globalThis as any).ErrorUtils?.setGlobalHandler?.(async (error: any, isFatal?: boolean) => {
    const report: CrashReport = {
      timestamp: new Date().toISOString(),
      isFatal: !!isFatal,
      message: error?.message || String(error),
      stack: error?.stack || 'No stack trace available',
    };

    console.error('[CRASH LOGGER CAPTURED FATAL ERROR]', report);

    try {
      const json = JSON.stringify(report, null, 2);
      await AsyncStorage.setItem(CRASH_STORAGE_KEY, json);
      await FileSystem.writeAsStringAsync(CRASH_LOG_FILE, json, {
        encoding: FileSystem.EncodingType.UTF8,
      });
    } catch (writeErr) {
      console.error('Failed to write crash dump:', writeErr);
    }

    // Call default handler if it exists
    if (defaultHandler) {
      defaultHandler(error, isFatal);
    }
  });
}

/**
 * Record an ErrorBoundary or component level crash report.
 */
export async function recordManualCrash(error: Error, componentStack?: string): Promise<void> {
  const report: CrashReport = {
    timestamp: new Date().toISOString(),
    isFatal: false,
    message: error?.message || String(error),
    stack: error?.stack || 'No stack trace available',
    componentStack,
  };

  try {
    const json = JSON.stringify(report, null, 2);
    await AsyncStorage.setItem(CRASH_STORAGE_KEY, json);
    await FileSystem.writeAsStringAsync(CRASH_LOG_FILE, json, {
      encoding: FileSystem.EncodingType.UTF8,
    });
  } catch (err) {
    console.error('Failed to write manual crash report:', err);
  }
}

/**
 * Retrieves the last recorded crash report if one exists.
 */
export async function getLastCrashReport(): Promise<CrashReport | null> {
  try {
    const json = await AsyncStorage.getItem(CRASH_STORAGE_KEY);
    if (json) {
      return JSON.parse(json);
    }

    const fileInfo = await FileSystem.getInfoAsync(CRASH_LOG_FILE);
    if (fileInfo.exists) {
      const content = await FileSystem.readAsStringAsync(CRASH_LOG_FILE);
      return JSON.parse(content);
    }
  } catch (err) {
    console.warn('Error reading crash report:', err);
  }
  return null;
}

/**
 * Clears the stored crash report.
 */
export async function clearLastCrashReport(): Promise<void> {
  try {
    await AsyncStorage.removeItem(CRASH_STORAGE_KEY);
    const fileInfo = await FileSystem.getInfoAsync(CRASH_LOG_FILE);
    if (fileInfo.exists) {
      await FileSystem.deleteAsync(CRASH_LOG_FILE, { idempotent: true });
    }
  } catch (err) {
    console.warn('Error clearing crash report:', err);
  }
}

import * as Speech from 'expo-speech';
import { Linking, Platform } from 'react-native';
import { useReaderStore } from '../store/useReaderStore';

export interface VoiceOption {
  identifier: string;
  name: string;
  language: string;
  label: string;
  isMaleLikely: boolean;
}

// Target primary default male voice requested by user
export const PREFERRED_DEFAULT_MALE_VOICE = 'en-gb-x-gbd-network';

let cachedMaleVoiceId: string | null = null;
let isInitialized = false;

// Verified Google, Samsung, and Apple Male Voice Identifiers
const VERIFIED_MALE_VOICE_IDS = [
  'en-gb-x-gbd-network',
  'en-gb-x-gbd-local',
  'en-gb-x-gbd',
  'en-gb-x-rjs-network',
  'en-gb-x-rjs-local',
  'en-gb-x-rjs',
  'en-us-x-tpd-network',
  'en-us-x-tpd-local',
  'en-us-x-tpd',
  'en-us-x-iob-network',
  'en-us-x-iob-local',
  'en-us-x-iob',
  'en-au-x-aub-network',
  'en-au-x-aub-local',
  'en-au-x-aub',
  'en-in-x-cah-network',
  'en-in-x-cah-local',
  'en-in-x-cah',
  'en-ng-x-tpd-network',
  'en-ng-x-tpd-local',
  'daniel',
  'oliver',
  'george',
  'david',
  'arthur',
  'guy',
  'rishi',
  'aaron',
  'fred',
  'smt_en_us_m01',
  'smt_en_gb_m01',
];

/**
 * Initializes voice subsystem lazily. No-op on startup to prevent native Android TTS race conditions.
 */
export async function initializeVoiceEngine(): Promise<void> {
  // Voice preferences are persisted in useReaderStore. No startup TTS querying needed.
  return;
}

/**
 * Returns all English voices available on the system with accurate human labels and verified gender.
 */
export async function getAvailableEnglishVoices(): Promise<VoiceOption[]> {
  try {
    const available = await Speech.getAvailableVoicesAsync();
    if (!available || available.length === 0) return [];

    const englishVoices = available.filter(
      (v) =>
        v.language.toLowerCase().startsWith('en') ||
        v.language.toUpperCase().includes('ENG')
    );

    return englishVoices.map((v) => {
      const idLower = (v.identifier || '').toLowerCase();
      const nameLower = (v.name || '').toLowerCase();

      // Check if verified male
      const isMale = VERIFIED_MALE_VOICE_IDS.some(
        (mId) => idLower.includes(mId) || nameLower.includes(mId)
      ) || (nameLower.includes('male') && !nameLower.includes('female'));

      // Accurate Human-Friendly Labeling
      let label = v.name || v.identifier;

      if (idLower.includes('en-gb-x-gbd')) {
        label = '👑 British Deep Male Narrator (Default)';
      } else if (idLower.includes('en-gb-x-rjs')) {
        label = '🧔 British Male Narrator (Voice 2)';
      } else if (idLower.includes('en-us-x-tpd')) {
        label = '🧔 American Deep Male (Voice 4)';
      } else if (idLower.includes('en-us-x-iob')) {
        label = '🧔 American Male (Voice 2)';
      } else if (idLower.includes('en-au-x-aub')) {
        label = '🧔 Australian Male Narrator';
      } else if (idLower.includes('en-in-x-cah')) {
        label = '🧔 Indian English Male Narrator';
      } else if (idLower.includes('daniel') || nameLower.includes('daniel')) {
        label = '👑 British Male Narrator (Daniel)';
      } else if (idLower.includes('oliver') || nameLower.includes('oliver')) {
        label = '🧔 British Male (Oliver)';
      } else if (idLower.includes('george') || nameLower.includes('george')) {
        label = '🧔 British Male (George)';
      } else if (idLower.includes('arthur') || nameLower.includes('arthur')) {
        label = '🧔 British Male (Arthur)';
      } else if (idLower.includes('david') || nameLower.includes('david')) {
        label = '🧔 American Male (David)';
      } else if (idLower.includes('samantha') || nameLower.includes('samantha')) {
        label = '👩 American Female (Samantha)';
      } else if (idLower.includes('serena') || nameLower.includes('serena')) {
        label = '👩 British Female (Serena)';
      } else if (idLower.includes('karen') || nameLower.includes('karen')) {
        label = '👩 Australian Female (Karen)';
      } else if (idLower.includes('en-gb-x-fis')) {
        label = '👩 British Female (Voice 1)';
      } else if (idLower.includes('en-gb-x-gba')) {
        label = '👩 British Female (Voice 3)';
      } else if (idLower.includes('en-us-x-sfg')) {
        label = '👩 American Female (Voice 1)';
      } else if (idLower.includes('en-us-x-iol')) {
        label = '👩 American Female (Voice 1)';
      } else if (idLower.includes('en-us-x-iom')) {
        label = '👩 American Female (Voice 3)';
      } else if (idLower.includes('en-au-x-afh')) {
        label = '👩 Australian Female';
      } else if (idLower.includes('en-in-x-enc')) {
        label = '👩 Indian English Female';
      } else if (isMale) {
        label = `🧔 ${label}`;
      } else {
        label = `👩 ${label}`;
      }

      return {
        identifier: v.identifier,
        name: v.name,
        language: v.language,
        label,
        isMaleLikely: isMale,
      };
    });
  } catch (error) {
    console.warn('Failed to fetch voices:', error);
    return [];
  }
}

/**
 * Finds the default male voice identifier (prioritizing en-gb-x-gbd-network on Android and British/English male voices on iOS).
 */
export async function getMaleVoiceIdentifier(): Promise<string | undefined> {
  const selectedVoiceId = useReaderStore.getState().selectedVoiceId;
  if (selectedVoiceId) return selectedVoiceId;

  if (Platform.OS === 'android') {
    return PREFERRED_DEFAULT_MALE_VOICE;
  }
  return undefined; // On iOS, expo-speech automatically selects best match with language: 'en-GB'
}

/**
 * Opens system TTS voice settings with 1 tap.
 */
export async function openSystemTtsSettings(): Promise<void> {
  if (Platform.OS === 'android') {
    try {
      await Linking.sendIntent('com.android.settings.TTS_SETTINGS');
    } catch {
      await Linking.openSettings();
    }
  } else {
    await Linking.openSettings();
  }
}

/**
 * Speaks text using the user's preferred or deep male voice profile.
 */
export async function speakMaleVoice(
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
    voice?: string;
    onDone?: () => void;
    onStopped?: () => void;
    onError?: (error: Error) => void;
  }
): Promise<void> {
  const readerState = useReaderStore.getState();
  const voice = options?.voice ?? (await getMaleVoiceIdentifier());
  
  // Natural pitch and cadence for en-gb-x-gbd (which already has rich native deep bass)
  const pitch = options?.pitch ?? readerState.audioPitch ?? 0.95;
  const rate = options?.rate ?? readerState.audioRate ?? 0.88;

  Speech.speak(text, {
    voice,
    language: 'en-GB',
    rate,
    pitch,
    onDone: options?.onDone,
    onStopped: options?.onStopped,
    onError: options?.onError,
  });
}

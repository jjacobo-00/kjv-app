import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, Switch, ScrollView, Platform, Linking } from 'react-native';
import { Minus, Plus, X, Check, Volume2, Sparkles, Type, Sliders, Info, Play, Square } from 'lucide-react-native';
import * as Speech from 'expo-speech';
import { useThemeStore } from '../../store/useThemeStore';
import { useReaderStore } from '../../store/useReaderStore';
import { ThemeMode } from '../../types';
import { getAvailableEnglishVoices, VoiceOption, speakMaleVoice } from '../../utils/audioVoice';

interface Props {
  visible: boolean;
  onClose: () => void;
}

const THEME_OPTIONS: Array<{ id: ThemeMode; label: string; previewBg: string; previewText: string }> = [
  { id: 'light', label: 'Light', previewBg: '#FFFFFF', previewText: '#0F172A' },
  { id: 'sepia', label: 'Sepia', previewBg: '#FBF0D9', previewText: '#3B2A14' },
  { id: 'parchment', label: 'Parchment', previewBg: '#F5EBE1', previewText: '#2D241E' },
  { id: 'dark', label: 'Dark', previewBg: '#0F172A', previewText: '#F8FAFC' },
  { id: 'olive', label: 'Olive', previewBg: '#151E1C', previewText: '#E2ECE9' },
  { id: 'sinai', label: 'Sinai', previewBg: '#0B132B', previewText: '#E0E1DD' },
  { id: 'oled', label: 'OLED', previewBg: '#000000', previewText: '#FAFAFA' },
];

export const TypographyModal: React.FC<Props> = ({ visible, onClose }) => {
  const { palette, mode, setMode } = useThemeStore();
  const {
    fontSize,
    increaseFontSize,
    decreaseFontSize,
    lineHeightMultiplier,
    setLineHeightMultiplier,
    fontFamily,
    setFontFamily,
    showRedLetters,
    setShowRedLetters,
    showArchaicUnderlines,
    setShowArchaicUnderlines,
    hapticsEnabled,
    setHapticsEnabled,
    audioPitch,
    audioRate,
    selectedVoiceId,
    setAudioPitch,
    setAudioRate,
    setSelectedVoiceId,
  } = useReaderStore();

  const [activeTab, setActiveTab] = useState<'appearance' | 'audio'>('appearance');
  const [deviceVoices, setDeviceVoices] = useState<VoiceOption[]>([]);
  const [testingVoiceId, setTestingVoiceId] = useState<string | null>(null);

  useEffect(() => {
    if (visible) {
      getAvailableEnglishVoices().then(setDeviceVoices).catch(console.error);
    } else {
      Speech.stop();
      setTestingVoiceId(null);
    }
  }, [visible]);

  const handleTestSpecificVoice = (voiceId: string, customPitch?: number, customRate?: number) => {
    Speech.stop();
    setTestingVoiceId(voiceId);

    Speech.speak("The LORD is my shepherd; I shall not want. He leadeth me beside the still waters.", {
      voice: voiceId,
      language: 'en-US',
      pitch: customPitch ?? audioPitch,
      rate: customRate ?? audioRate,
      onDone: () => setTestingVoiceId(null),
      onStopped: () => setTestingVoiceId(null),
      onError: () => setTestingVoiceId(null),
    });
  };

  const handleTestGeneralPreset = (pitch: number, rate: number, voiceId?: string) => {
    Speech.stop();
    setTestingVoiceId('general_preset');

    speakMaleVoice("The LORD is my shepherd; I shall not want. He maketh me to lie down in green pastures.", {
      pitch,
      rate,
      voice: voiceId ?? selectedVoiceId ?? undefined,
      onDone: () => setTestingVoiceId(null),
      onStopped: () => setTestingVoiceId(null),
      onError: () => setTestingVoiceId(null),
    });
  };

  const handleOpenVoiceSettings = async () => {
    if (Platform.OS === 'android') {
      try {
        await Linking.sendIntent('com.android.settings.TTS_SETTINGS');
      } catch {
        await Linking.openSettings();
      }
    } else {
      await Linking.openSettings();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View
          style={[
            styles.modalContainer,
            {
              backgroundColor: palette.card,
              borderColor: palette.border,
            },
          ]}
        >
          {/* Header */}
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: palette.textPrimary }]}>Reader Settings</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn} accessibilityLabel="Close settings" hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <X size={20} color={palette.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Segmented Tab Switcher */}
          <View style={[styles.segmentedContainer, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <TouchableOpacity
              onPress={() => setActiveTab('appearance')}
              style={[
                styles.segmentBtn,
                activeTab === 'appearance' && { backgroundColor: palette.card, borderColor: palette.border, borderWidth: 1 },
              ]}
            >
              <Type size={15} color={activeTab === 'appearance' ? palette.accent : palette.textSecondary} style={{ marginRight: 6 }} />
              <Text
                style={[
                  styles.segmentText,
                  { color: activeTab === 'appearance' ? palette.textPrimary : palette.textSecondary, fontWeight: activeTab === 'appearance' ? '700' : '500' },
                ]}
              >
                Appearance
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveTab('audio')}
              style={[
                styles.segmentBtn,
                activeTab === 'audio' && { backgroundColor: palette.card, borderColor: palette.border, borderWidth: 1 },
              ]}
            >
              <Volume2 size={15} color={activeTab === 'audio' ? palette.accent : palette.textSecondary} style={{ marginRight: 6 }} />
              <Text
                style={[
                  styles.segmentText,
                  { color: activeTab === 'audio' ? palette.textPrimary : palette.textSecondary, fontWeight: activeTab === 'audio' ? '700' : '500' },
                ]}
              >
                Voice & Audio
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 420 }}>
            {activeTab === 'appearance' ? (
              <View>
                {/* Theme Selector */}
                <Text style={[styles.sectionTitle, { color: palette.textSecondary }]}>THEME</Text>
                <View style={styles.themeGrid}>
                  {THEME_OPTIONS.map((item) => {
                    const isSelected = mode === item.id;
                    return (
                      <TouchableOpacity
                        key={item.id}
                        onPress={() => setMode(item.id)}
                        style={[
                          styles.themeCard,
                          { backgroundColor: item.previewBg, borderColor: isSelected ? palette.accent : palette.border },
                        ]}
                        accessibilityLabel={`Switch to ${item.label} theme`}
                      >
                        <Text style={[styles.themeCardText, { color: item.previewText }]}>{item.label}</Text>
                        {isSelected ? <Check size={16} color={palette.accent} style={{ marginTop: 4 }} /> : null}
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {/* Font Size Adjuster */}
                <Text style={[styles.sectionTitle, { color: palette.textSecondary, marginTop: 16 }]}>TEXT SIZE</Text>
                <View style={[styles.stepperContainer, { backgroundColor: palette.surface, borderColor: palette.border }]}>
                  <TouchableOpacity
                    onPress={decreaseFontSize}
                    disabled={fontSize <= 14}
                    style={[styles.stepperBtn, { opacity: fontSize <= 14 ? 0.35 : 1 }]}
                    accessibilityLabel="Decrease font size"
                  >
                    <Minus size={20} color={palette.textPrimary} />
                  </TouchableOpacity>

                  <View style={styles.sizeIndicator}>
                    <Text style={[styles.sizeNumber, { color: palette.textPrimary }]}>{fontSize} pt</Text>
                  </View>

                  <TouchableOpacity
                    onPress={increaseFontSize}
                    disabled={fontSize >= 32}
                    style={[styles.stepperBtn, { opacity: fontSize >= 32 ? 0.35 : 1 }]}
                    accessibilityLabel="Increase font size"
                  >
                    <Plus size={20} color={palette.textPrimary} />
                  </TouchableOpacity>
                </View>

                {/* Line Spacing Adjuster */}
                <Text style={[styles.sectionTitle, { color: palette.textSecondary, marginTop: 16 }]}>LINE SPACING</Text>
                <View style={[styles.stepperContainer, { backgroundColor: palette.surface, borderColor: palette.border }]}>
                  <TouchableOpacity
                    onPress={() => setLineHeightMultiplier(Math.max(1.2, Math.round((lineHeightMultiplier - 0.1) * 10) / 10))}
                    disabled={lineHeightMultiplier <= 1.2}
                    style={[styles.stepperBtn, { opacity: lineHeightMultiplier <= 1.2 ? 0.35 : 1 }]}
                    accessibilityLabel="Decrease line spacing"
                  >
                    <Minus size={20} color={palette.textPrimary} />
                  </TouchableOpacity>

                  <View style={styles.sizeIndicator}>
                    <Text style={[styles.sizeNumber, { color: palette.textPrimary }]}>{lineHeightMultiplier.toFixed(1)}x</Text>
                  </View>

                  <TouchableOpacity
                    onPress={() => setLineHeightMultiplier(Math.min(2.2, Math.round((lineHeightMultiplier + 0.1) * 10) / 10))}
                    disabled={lineHeightMultiplier >= 2.2}
                    style={[styles.stepperBtn, { opacity: lineHeightMultiplier >= 2.2 ? 0.35 : 1 }]}
                    accessibilityLabel="Increase line spacing"
                  >
                    <Plus size={20} color={palette.textPrimary} />
                  </TouchableOpacity>
                </View>

                {/* Font Family Toggle */}
                <Text style={[styles.sectionTitle, { color: palette.textSecondary, marginTop: 16 }]}>FONT STYLE</Text>
                <View style={styles.fontFamilyRow}>
                  <TouchableOpacity
                    onPress={() => setFontFamily('serif')}
                    style={[
                      styles.fontFamilyBtn,
                      {
                        backgroundColor: fontFamily === 'serif' ? palette.accent : palette.surface,
                        borderColor: palette.border,
                      },
                    ]}
                    accessibilityLabel="Select Serif font"
                  >
                    <Text
                      style={[
                        styles.fontFamilyLabel,
                        {
                          fontFamily: 'serif',
                          color: fontFamily === 'serif' ? palette.accentForeground : palette.textPrimary,
                        },
                      ]}
                    >
                      Serif (Classic)
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => setFontFamily('sans')}
                    style={[
                      styles.fontFamilyBtn,
                      {
                        backgroundColor: fontFamily === 'sans' ? palette.accent : palette.surface,
                        borderColor: palette.border,
                      },
                    ]}
                    accessibilityLabel="Select Sans-serif font"
                  >
                    <Text
                      style={[
                        styles.fontFamilyLabel,
                        {
                          color: fontFamily === 'sans' ? palette.accentForeground : palette.textPrimary,
                        },
                      ]}
                    >
                      Sans-Serif (Modern)
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Red Letter Words of Jesus Toggle */}
                <View style={[styles.switchRow, { borderTopColor: palette.borderSubtle, borderTopWidth: 1, marginTop: 20 }]}>
                  <View style={{ flex: 1, marginRight: 12 }}>
                    <Text style={[styles.switchLabel, { color: palette.textPrimary }]}>Red Letter Bible</Text>
                    <Text style={[styles.switchSubLabel, { color: palette.textSecondary }]}>Highlight the words of Jesus Christ in red</Text>
                  </View>
                  <Switch
                    value={showRedLetters}
                    onValueChange={setShowRedLetters}
                    thumbColor={showRedLetters ? palette.accent : '#F4F4F5'}
                    trackColor={{ false: '#71717A', true: palette.accentSubtle }}
                  />
                </View>

                {/* Archaic Word Underlines Toggle */}
                <View style={[styles.switchRow, { borderTopColor: palette.borderSubtle, borderTopWidth: 1, marginTop: 12 }]}>
                  <View style={{ flex: 1, marginRight: 12 }}>
                    <Text style={[styles.switchLabel, { color: palette.textPrimary }]}>Word Study Underlines</Text>
                    <Text style={[styles.switchSubLabel, { color: palette.textSecondary }]}>Show subtle underlines for archaic words & Greek/Hebrew terms</Text>
                  </View>
                  <Switch
                    value={showArchaicUnderlines}
                    onValueChange={setShowArchaicUnderlines}
                    thumbColor={showArchaicUnderlines ? palette.accent : '#F4F4F5'}
                    trackColor={{ false: '#71717A', true: palette.accentSubtle }}
                  />
                </View>

                {/* Haptic Feedback Toggle */}
                <View style={[styles.switchRow, { borderTopColor: palette.borderSubtle, borderTopWidth: 1, marginTop: 12 }]}>
                  <View style={{ flex: 1, marginRight: 12 }}>
                    <Text style={[styles.switchLabel, { color: palette.textPrimary }]}>Haptic Feedback / Vibration</Text>
                    <Text style={[styles.switchSubLabel, { color: palette.textSecondary }]}>Vibrate on clicks, selections, and devotional actions</Text>
                  </View>
                  <Switch
                    value={hapticsEnabled}
                    onValueChange={setHapticsEnabled}
                    thumbColor={hapticsEnabled ? palette.accent : '#F4F4F5'}
                    trackColor={{ false: '#71717A', true: palette.accentSubtle }}
                  />
                </View>
              </View>
            ) : (
              <View>
                {/* Installed Device Voices Picker */}
                <Text style={[styles.sectionTitle, { color: palette.textSecondary }]}>SELECT SPECIFIC INSTALLED VOICE</Text>
                
                {deviceVoices.length > 0 ? (
                  deviceVoices.map((v) => {
                    const isSelected = selectedVoiceId === v.identifier;
                    const isPlayingThis = testingVoiceId === v.identifier;
                    return (
                      <View
                        key={v.identifier}
                        style={[
                          styles.voiceItemRow,
                          {
                            backgroundColor: isSelected ? palette.accentSubtle : palette.surface,
                            borderColor: isSelected ? palette.accent : palette.border,
                          },
                        ]}
                      >
                        <TouchableOpacity
                          onPress={() => {
                            setSelectedVoiceId(v.identifier);
                            handleTestSpecificVoice(v.identifier);
                          }}
                          style={{ flex: 1, paddingVertical: 4 }}
                        >
                          <Text style={[styles.voiceItemLabel, { color: palette.textPrimary }]}>
                            {v.label}
                          </Text>
                          <Text style={[styles.voiceItemLang, { color: palette.textMuted }]}>
                            {v.identifier}
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          onPress={() => handleTestSpecificVoice(v.identifier)}
                          style={[styles.voicePlaySampleBtn, { backgroundColor: palette.card, borderColor: palette.border }]}
                          accessibilityLabel={`Play sample of ${v.name}`}
                        >
                          {isPlayingThis ? (
                            <Square size={13} color={palette.accent} fill={palette.accent} />
                          ) : (
                            <Play size={13} color={palette.accent} fill={palette.accent} />
                          )}
                          <Text style={[styles.voicePlaySampleText, { color: palette.accent }]}>
                            {isPlayingThis ? 'Stop' : 'Test'}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    );
                  })
                ) : (
                  <View style={[styles.infoBanner, { backgroundColor: palette.surface, borderColor: palette.border }]}>
                    <Text style={[styles.infoBannerText, { color: palette.textSecondary }]}>
                      Loading installed English voices on your device...
                    </Text>
                  </View>
                )}

                {/* Tone / Cadence Profiles */}
                <Text style={[styles.sectionTitle, { color: palette.textSecondary, marginTop: 16 }]}>PRESET TONE & CADENCE</Text>
                
                <TouchableOpacity
                  onPress={() => {
                    const gbd = deviceVoices.find(v => v.identifier.includes('en-gb-x-gbd'));
                    if (gbd) setSelectedVoiceId(gbd.identifier);
                    setAudioPitch(0.95);
                    setAudioRate(0.88);
                    handleTestGeneralPreset(0.95, 0.88, gbd?.identifier);
                  }}
                  style={[
                    styles.voiceCard,
                    {
                      backgroundColor: selectedVoiceId?.includes('en-gb-x-gbd') ? palette.accentSubtle : palette.surface,
                      borderColor: selectedVoiceId?.includes('en-gb-x-gbd') ? palette.accent : palette.border,
                    },
                  ]}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 22, marginRight: 10 }}>👑</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.voiceCardTitle, { color: palette.textPrimary }]}>British Deep Male Narrator</Text>
                      <Text style={[styles.voiceCardDesc, { color: palette.textSecondary }]}>Rich, natural deep baritone voice (Default)</Text>
                    </View>
                  </View>
                  {selectedVoiceId?.includes('en-gb-x-gbd') ? <Check size={18} color={palette.accent} /> : null}
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    setAudioPitch(0.74);
                    setAudioRate(0.80);
                    handleTestGeneralPreset(0.74, 0.80);
                  }}
                  style={[
                    styles.voiceCard,
                    {
                      backgroundColor: audioPitch === 0.74 ? palette.accentSubtle : palette.surface,
                      borderColor: audioPitch === 0.74 ? palette.accent : palette.border,
                    },
                  ]}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 22, marginRight: 10 }}>🎬</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.voiceCardTitle, { color: palette.textPrimary }]}>Cinematic Narrator (Morgan Freeman Style)</Text>
                      <Text style={[styles.voiceCardDesc, { color: palette.textSecondary }]}>Ultra-deep resonant bass & dramatic cadence</Text>
                    </View>
                  </View>
                  {audioPitch === 0.74 ? <Check size={18} color={palette.accent} /> : null}
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    const tpd = deviceVoices.find(v => v.identifier.includes('en-us-x-tpd'));
                    if (tpd) setSelectedVoiceId(tpd.identifier);
                    setAudioPitch(0.90);
                    setAudioRate(0.88);
                    handleTestGeneralPreset(0.90, 0.88, tpd?.identifier);
                  }}
                  style={[
                    styles.voiceCard,
                    {
                      backgroundColor: selectedVoiceId?.includes('en-us-x-tpd') ? palette.accentSubtle : palette.surface,
                      borderColor: selectedVoiceId?.includes('en-us-x-tpd') ? palette.accent : palette.border,
                    },
                  ]}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 22, marginRight: 10 }}>🧔</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.voiceCardTitle, { color: palette.textPrimary }]}>American Deep Male (Voice 4)</Text>
                      <Text style={[styles.voiceCardDesc, { color: palette.textSecondary }]}>Warm US baritone narration</Text>
                    </View>
                  </View>
                  {selectedVoiceId?.includes('en-us-x-tpd') ? <Check size={18} color={palette.accent} /> : null}
                </TouchableOpacity>

                {/* Speech Rate / Speed */}
                <Text style={[styles.sectionTitle, { color: palette.textSecondary, marginTop: 16 }]}>READING SPEED</Text>
                <View style={styles.speedRow}>
                  {[
                    { rate: 0.75, label: '0.75x' },
                    { rate: 0.82, label: '0.82x' },
                    { rate: 0.88, label: '0.9x' },
                    { rate: 1.0, label: '1.0x' },
                  ].map((speed) => {
                    const isSelected = Math.abs(audioRate - speed.rate) < 0.03;
                    return (
                      <TouchableOpacity
                        key={speed.label}
                        onPress={() => {
                          setAudioRate(speed.rate);
                          handleTestGeneralPreset(audioPitch, speed.rate, selectedVoiceId ?? undefined);
                        }}
                        style={[
                          styles.speedBtn,
                          {
                            backgroundColor: isSelected ? palette.accent : palette.surface,
                            borderColor: isSelected ? palette.accent : palette.border,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.speedBtnText,
                            { color: isSelected ? palette.accentForeground : palette.textPrimary },
                          ]}
                        >
                          {speed.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {/* Cross-Platform Voice Installation Helper Banner */}
                <View style={[styles.infoBanner, { backgroundColor: palette.surface, borderColor: palette.border, marginTop: 12 }]}>
                  <Info size={16} color={palette.accent} style={{ marginRight: 8, marginTop: 2 }} />
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.infoBannerHeading, { color: palette.textPrimary }]}>
                      {Platform.OS === 'ios'
                        ? 'Want Enhanced Studio Voices (Apple / Siri)?'
                        : 'Want Studio Male Voices (Google / Samsung)?'}
                    </Text>
                    <Text style={[styles.infoBannerText, { color: palette.textSecondary, marginBottom: 10 }]}>
                      {Platform.OS === 'ios'
                        ? 'To download Apple high-fidelity voices (Daniel, Oliver, Arthur, Siri), open Settings > Accessibility > Spoken Content > Voices.'
                        : "Tap the button below to open your phone's voice installer and download Google's male studio voices (Voice II / Voice IV) with one tap!"}
                    </Text>
                    <TouchableOpacity
                      onPress={handleOpenVoiceSettings}
                      style={{
                        backgroundColor: palette.accent,
                        paddingVertical: 8,
                        paddingHorizontal: 14,
                        borderRadius: 8,
                        alignSelf: 'flex-start',
                      }}
                    >
                      <Text style={{ color: palette.accentForeground, fontWeight: '700', fontSize: 12 }}>
                        {Platform.OS === 'ios' ? '⚙️ Open System Voice Settings' : '⚙️ Open Android Voice Installer'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContainer: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 4,
  },
  segmentedContainer: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 3,
    marginBottom: 16,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    height: 36,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentText: {
    fontSize: 13,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 8,
  },
  themeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  themeCard: {
    width: '22.8%',
    height: 54,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  themeCardText: {
    fontSize: 11,
    fontWeight: '700',
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    borderWidth: 1,
    height: 48,
    paddingHorizontal: 8,
  },
  stepperBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizeIndicator: {
    flex: 1,
    alignItems: 'center',
  },
  sizeNumber: {
    fontSize: 16,
    fontWeight: '700',
  },
  fontFamilyRow: {
    flexDirection: 'row',
    gap: 8,
  },
  fontFamilyBtn: {
    flex: 1,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fontFamilyLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
  },
  switchLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  switchSubLabel: {
    fontSize: 12,
    marginTop: 2,
  },
  voiceItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 6,
  },
  voiceItemLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  voiceItemLang: {
    fontSize: 10,
    marginTop: 1,
  },
  voicePlaySampleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    marginLeft: 8,
  },
  voicePlaySampleText: {
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
  voiceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  voiceCardTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  voiceCardDesc: {
    fontSize: 11,
    marginTop: 2,
  },
  speedRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  speedBtn: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  speedBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  infoBanner: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  infoBannerHeading: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 3,
  },
  infoBannerText: {
    fontSize: 11,
    lineHeight: 16,
  },
});

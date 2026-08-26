import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
  Share,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSQLiteContext } from 'expo-sqlite';
import * as Haptics from 'expo-haptics';
import {
  X,
  Share2,
  Trash2,
  Check,
  BookOpen,
  Sparkles,
  Link2,
  Tag,
  PenTool,
  Plus,
  Search,
} from 'lucide-react-native';
import { useThemeStore } from '../../store/useThemeStore';
import { useUserDataStore } from '../../store/useUserDataStore';
import { Book, ConnectedVerse, DevotionItem, Verse } from '../../types';
import { getSingleVerse } from '../../db/sqlite';
import { parseScriptureReference } from '../../utils/referenceParser';

interface Props {
  visible: boolean;
  verse: Verse | null;
  bookName: string;
  books?: Book[];
  existingDevotion?: DevotionItem | null;
  onClose: () => void;
  onSaved?: (devotion: DevotionItem) => void;
  onDeleted?: (id: string) => void;
}

const PRESET_TAGS = ['Faith', 'Peace', 'Gratitude', 'Strength', 'Wisdom', 'Love', 'Promises', 'Hope', 'Comfort'];

export const DevotionModal: React.FC<Props> = ({
  visible,
  verse,
  bookName,
  books = [],
  existingDevotion,
  onClose,
  onSaved,
  onDeleted,
}) => {
  const db = useSQLiteContext();
  const { palette } = useThemeStore();
  const { saveDevotion, deleteDevotion } = useUserDataStore();

  const [title, setTitle] = useState('');
  const [reflection, setReflection] = useState('');
  const [connectedVerses, setConnectedVerses] = useState<ConnectedVerse[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [customTagInput, setCustomTagInput] = useState('');
  const [verseSearchQuery, setVerseSearchQuery] = useState('');
  const [isAddingVerse, setIsAddingVerse] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Sync state whenever modal opens or existing devotion changes
  useEffect(() => {
    if (visible && verse) {
      if (existingDevotion) {
        setTitle(existingDevotion.title || '');
        setReflection(existingDevotion.reflection || '');
        setConnectedVerses(existingDevotion.connectedVerses || []);
        setSelectedTags(existingDevotion.tags || []);
      } else {
        setTitle('');
        setReflection('');
        setConnectedVerses([]);
        setSelectedTags([]);
      }
      setVerseSearchQuery('');
      setCustomTagInput('');
    }
  }, [visible, verse, existingDevotion]);

  // Real-time scripture reference parser for connected verses
  const parsedCandidateRef = useMemo(() => {
    if (!books || books.length === 0 || verseSearchQuery.trim().length < 2) return null;
    return parseScriptureReference(verseSearchQuery, books);
  }, [verseSearchQuery, books]);

  if (!verse) return null;

  const handleToggleTag = (tag: string) => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleAddCustomTag = () => {
    const cleaned = customTagInput.trim().replace(/^#+/, '').trim();
    if (!cleaned) return;

    if (selectedTags.some((t) => t.toLowerCase() === cleaned.toLowerCase())) {
      setCustomTagInput('');
      return;
    }

    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    setSelectedTags((prev) => [...prev, cleaned]);
    setCustomTagInput('');
  };

  const handleRemoveTag = (tagToRemove: string) => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    setSelectedTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleAddConnectedVerse = async () => {
    if (!parsedCandidateRef) return;
    const targetBook = parsedCandidateRef.book;
    const targetChapter = parsedCandidateRef.chapter;
    const targetVerse = parsedCandidateRef.verse || 1;

    // Check if duplicate
    const isDuplicate = connectedVerses.some(
      (cv) => cv.bookId === targetBook.id && cv.chapter === targetChapter && cv.verse === targetVerse
    );

    if (isDuplicate) {
      Alert.alert('Already Added', `${targetBook.name} ${targetChapter}:${targetVerse} is already connected.`);
      return;
    }

    setIsAddingVerse(true);
    try {
      const v = await getSingleVerse(db, targetBook.id, targetChapter, targetVerse);
      try {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch {}

      setConnectedVerses((prev) => [
        ...prev,
        {
          bookId: targetBook.id,
          bookName: targetBook.name,
          chapter: targetChapter,
          verse: targetVerse,
          text: v?.text || '',
        },
      ]);
      setVerseSearchQuery('');
    } catch (err) {
      console.warn('Error adding connected verse:', err);
    } finally {
      setIsAddingVerse(false);
    }
  };

  const handleRemoveConnectedVerse = (index: number) => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    setConnectedVerses((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    if (!reflection.trim() && !title.trim()) {
      Alert.alert('Empty Devotion', 'Please write your thoughts or reflection before saving.');
      return;
    }

    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {}
    setIsSaving(true);

    const saved = saveDevotion({
      id: existingDevotion?.id,
      verseId: verse.id,
      bookId: verse.bookId,
      bookName,
      chapter: verse.chapter,
      verse: verse.verse,
      verseText: verse.text,
      title: title.trim() || undefined,
      reflection: reflection.trim(),
      connectedVerses,
      tags: selectedTags,
    });

    setIsSaving(false);
    if (onSaved) onSaved(saved);
    onClose();
  };

  const handleDelete = () => {
    if (!existingDevotion) return;
    Alert.alert(
      'Delete Devotion',
      'Are you sure you want to delete this devotional reflection?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            try {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            } catch {}
            deleteDevotion(existingDevotion.id);
            if (onDeleted) onDeleted(existingDevotion.id);
            onClose();
          },
        },
      ]
    );
  };

  const handleShare = () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}

    const titleLine = title.trim() ? `✨ ${title.trim()}\n\n` : '';
    
    let connectedSection = '';
    if (connectedVerses.length > 0) {
      connectedSection =
        '\n\n🔗 Connected Scriptures:\n' +
        connectedVerses
          .map((cv) => `• ${cv.bookName} ${cv.chapter}:${cv.verse}${cv.text ? ` - "${cv.text}"` : ''}`)
          .join('\n');
    }

    const tagsSection = selectedTags.length > 0 ? `\n\n🏷️ ${selectedTags.map((t) => `#${t}`).join(' ')}` : '';

    const formattedMessage =
      `📖 ${bookName} ${verse.chapter}:${verse.verse} (KJV)\n` +
      `"${verse.text}"\n\n` +
      titleLine +
      `✍️ Reflection:\n${reflection.trim()}` +
      connectedSection +
      tagsSection +
      `\n\n— My King James Devotion`;

    Share.share({
      message: formattedMessage,
      title: title.trim() || `${bookName} ${verse.chapter}:${verse.verse} Devotion`,
    });
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]} edges={['top', 'bottom']}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: palette.border }]}>
          <View style={styles.headerTitleRow}>
            <PenTool size={18} color={palette.accent} style={{ marginRight: 8 }} />
            <Text style={[styles.headerTitle, { color: palette.textPrimary }]}>
              {existingDevotion ? 'Edit Devotion' : 'New Devotion'}
            </Text>
          </View>

          <View style={styles.headerActions}>
            {existingDevotion && (
              <TouchableOpacity
                onPress={handleDelete}
                style={styles.headerIconBtn}
                accessibilityRole="button"
                accessibilityLabel="Delete devotion"
              >
                <Trash2 size={18} color="#EF4444" />
              </TouchableOpacity>
            )}

            {(reflection.trim() || existingDevotion) && (
              <TouchableOpacity
                onPress={handleShare}
                style={styles.headerIconBtn}
                accessibilityRole="button"
                accessibilityLabel="Share devotion"
              >
                <Share2 size={18} color={palette.textPrimary} />
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={onClose}
              style={styles.headerIconBtn}
              accessibilityRole="button"
              accessibilityLabel="Close modal"
            >
              <X size={20} color={palette.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            {/* Main Scripture Reference Quote Card */}
            <View
              style={[
                styles.scriptureCard,
                { backgroundColor: palette.accentSubtle, borderColor: palette.accent },
              ]}
            >
              <View style={styles.scriptureHeader}>
                <BookOpen size={14} color={palette.accent} style={{ marginRight: 6 }} />
                <Text style={[styles.scriptureRef, { color: palette.accent }]}>
                  {bookName} {verse.chapter}:{verse.verse} (Main Verse)
                </Text>
              </View>
              <Text style={[styles.scriptureText, { color: palette.textPrimary }]}>
                "{verse.text}"
              </Text>
            </View>

            {/* Title Input */}
            <View style={styles.section}>
              <Text style={[styles.sectionLabel, { color: palette.textSecondary }]}>
                TITLE / TOPIC (OPTIONAL)
              </Text>
              <TextInput
                placeholder="e.g., Finding Peace, Trusting God's Plan..."
                placeholderTextColor={palette.textMuted}
                value={title}
                onChangeText={setTitle}
                style={[
                  styles.input,
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                    color: palette.textPrimary,
                  },
                ]}
              />
            </View>

            {/* Reflection Body */}
            <View style={styles.section}>
              <View style={styles.sectionLabelRow}>
                <Sparkles size={13} color={palette.accent} style={{ marginRight: 4 }} />
                <Text style={[styles.sectionLabel, { color: palette.textSecondary }]}>
                  PERSONAL REFLECTION & INSIGHTS
                </Text>
              </View>
              <TextInput
                placeholder="What is God speaking to you through this scripture? Write your insights, meditation, and life application..."
                placeholderTextColor={palette.textMuted}
                value={reflection}
                onChangeText={setReflection}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
                style={[
                  styles.multilineInput,
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                    color: palette.textPrimary,
                  },
                ]}
              />
            </View>

            {/* Connected Verses / Cross-References Section */}
            <View style={styles.section}>
              <View style={styles.sectionLabelRow}>
                <Link2 size={14} color={palette.accent} style={{ marginRight: 4 }} />
                <Text style={[styles.sectionLabel, { color: palette.textSecondary }]}>
                  CONNECTED VERSES / CROSS-REFERENCES
                </Text>
              </View>

              {/* Reference Search Input */}
              <View style={[styles.searchBox, { backgroundColor: palette.surface, borderColor: palette.border }]}>
                <Search size={16} color={palette.textSecondary} style={{ marginRight: 8 }} />
                <TextInput
                  placeholder="Link verse (e.g. 'Jer 29:11', 'Phil 4:6')..."
                  placeholderTextColor={palette.textMuted}
                  value={verseSearchQuery}
                  onChangeText={setVerseSearchQuery}
                  style={[styles.searchInput, { color: palette.textPrimary }]}
                />
                {verseSearchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => setVerseSearchQuery('')} style={{ padding: 4 }}>
                    <X size={14} color={palette.textMuted} />
                  </TouchableOpacity>
                )}
              </View>

              {/* Candidate Verse Quick-Add Button */}
              {parsedCandidateRef && (
                <TouchableOpacity
                  onPress={handleAddConnectedVerse}
                  disabled={isAddingVerse}
                  style={[
                    styles.addCandidateBtn,
                    { backgroundColor: palette.accentSubtle, borderColor: palette.accent },
                  ]}
                >
                  {isAddingVerse ? (
                    <ActivityIndicator size="small" color={palette.accent} style={{ marginRight: 6 }} />
                  ) : (
                    <Plus size={16} color={palette.accent} style={{ marginRight: 6 }} />
                  )}
                  <Text style={[styles.addCandidateText, { color: palette.accent }]}>
                    Link {parsedCandidateRef.book.name} {parsedCandidateRef.chapter}
                    {parsedCandidateRef.verse ? `:${parsedCandidateRef.verse}` : ':1'}
                  </Text>
                </TouchableOpacity>
              )}

              {/* Connected Verses List */}
              {connectedVerses.length > 0 ? (
                <View style={styles.connectedVersesList}>
                  {connectedVerses.map((cv, idx) => (
                    <View
                      key={`${cv.bookId}_${cv.chapter}_${cv.verse}_${idx}`}
                      style={[
                        styles.connectedVerseCard,
                        { backgroundColor: palette.surface, borderColor: palette.border },
                      ]}
                    >
                      <View style={{ flex: 1 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 2 }}>
                          <BookOpen size={12} color={palette.accent} style={{ marginRight: 4 }} />
                          <Text style={[styles.connectedVerseRef, { color: palette.accent }]}>
                            {cv.bookName} {cv.chapter}:{cv.verse}
                          </Text>
                        </View>
                        {cv.text ? (
                          <Text numberOfLines={2} style={[styles.connectedVerseText, { color: palette.textSecondary }]}>
                            "{cv.text}"
                          </Text>
                        ) : null}
                      </View>

                      <TouchableOpacity
                        onPress={() => handleRemoveConnectedVerse(idx)}
                        style={styles.removeCvBtn}
                        accessibilityLabel="Remove connected verse"
                      >
                        <X size={16} color="#EF4444" />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              ) : null}
            </View>

            {/* Tags & Themes Section */}
            <View style={styles.section}>
              <View style={styles.sectionLabelRow}>
                <Tag size={13} color={palette.accent} style={{ marginRight: 4 }} />
                <Text style={[styles.sectionLabel, { color: palette.textSecondary }]}>
                  TAGS & THEMES
                </Text>
              </View>

              {/* Custom Tag Input Field */}
              <View style={[styles.customTagInputRow, { backgroundColor: palette.surface, borderColor: palette.border }]}>
                <Text style={[styles.tagPrefix, { color: palette.accent }]}>#</Text>
                <TextInput
                  placeholder="Add custom tag (e.g. 'Healing', 'Family')..."
                  placeholderTextColor={palette.textMuted}
                  value={customTagInput}
                  onChangeText={setCustomTagInput}
                  onSubmitEditing={handleAddCustomTag}
                  returnKeyType="done"
                  style={[styles.customTagTextInput, { color: palette.textPrimary }]}
                />
                {customTagInput.trim().length > 0 && (
                  <TouchableOpacity
                    onPress={handleAddCustomTag}
                    style={[styles.addCustomTagBtn, { backgroundColor: palette.accent }]}
                    accessibilityLabel="Add custom tag"
                  >
                    <Plus size={14} color={palette.accentForeground} />
                  </TouchableOpacity>
                )}
              </View>

              {/* Active Selected Tags */}
              {selectedTags.length > 0 ? (
                <View style={{ marginBottom: 12 }}>
                  <Text style={[styles.subSectionLabel, { color: palette.textSecondary }]}>
                    ACTIVE TAGS ({selectedTags.length})
                  </Text>
                  <View style={styles.tagsContainer}>
                    {selectedTags.map((tag) => (
                      <TouchableOpacity
                        key={tag}
                        onPress={() => handleRemoveTag(tag)}
                        style={[
                          styles.activeTagChip,
                          {
                            backgroundColor: palette.accent,
                            borderColor: palette.accent,
                          },
                        ]}
                      >
                        <Text style={[styles.activeTagChipText, { color: palette.accentForeground }]}>
                          #{tag}
                        </Text>
                        <X size={12} color={palette.accentForeground} style={{ marginLeft: 4 }} />
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              ) : null}

              {/* Preset Tag Suggestions */}
              <Text style={[styles.subSectionLabel, { color: palette.textSecondary }]}>
                PRESET SUGGESTIONS
              </Text>
              <View style={styles.tagsContainer}>
                {PRESET_TAGS.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <TouchableOpacity
                      key={tag}
                      onPress={() => handleToggleTag(tag)}
                      style={[
                        styles.tagChip,
                        {
                          backgroundColor: isSelected ? palette.accentSubtle : palette.surface,
                          borderColor: isSelected ? palette.accent : palette.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.tagChipText,
                          {
                            color: isSelected ? palette.accent : palette.textSecondary,
                            fontWeight: isSelected ? '700' : '500',
                          },
                        ]}
                      >
                        {isSelected ? '✓ ' : '+ '}#{tag}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Footer Actions */}
        <View style={[styles.footer, { borderTopColor: palette.border, backgroundColor: palette.background }]}>
          <TouchableOpacity
            onPress={onClose}
            style={[styles.cancelBtn, { borderColor: palette.border }]}
          >
            <Text style={[styles.cancelBtnText, { color: palette.textSecondary }]}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleSave}
            disabled={isSaving}
            style={[styles.saveBtn, { backgroundColor: palette.accent }]}
            accessibilityRole="button"
            accessibilityLabel="Save devotion"
          >
            <Check size={18} color={palette.accentForeground} style={{ marginRight: 6 }} />
            <Text style={[styles.saveBtnText, { color: palette.accentForeground }]}>
              {existingDevotion ? 'Update Devotion' : 'Save Devotion'}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIconBtn: {
    padding: 6,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  scriptureCard: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  scriptureHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  scriptureRef: {
    fontSize: 13,
    fontWeight: '800',
  },
  scriptureText: {
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  section: {
    marginBottom: 16,
  },
  sectionLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  input: {
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 14,
  },
  multilineInput: {
    minHeight: 120,
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
    fontSize: 14,
    lineHeight: 20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
  },
  addCandidateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 10,
  },
  addCandidateText: {
    fontSize: 13,
    fontWeight: '700',
  },
  connectedVersesList: {
    gap: 8,
    marginTop: 4,
  },
  connectedVerseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  connectedVerseRef: {
    fontSize: 12,
    fontWeight: '700',
  },
  connectedVerseText: {
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 2,
  },
  removeCvBtn: {
    padding: 6,
    marginLeft: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  customTagInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 42,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 12,
  },
  tagPrefix: {
    fontSize: 16,
    fontWeight: '800',
    marginRight: 6,
  },
  customTagTextInput: {
    flex: 1,
    fontSize: 13,
    height: '100%',
  },
  addCustomTagBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  subSectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
    marginBottom: 8,
  },
  activeTagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  activeTagChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  tagChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  tagChipText: {
    fontSize: 12,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  saveBtn: {
    flex: 2,
    flexDirection: 'row',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    fontSize: 14,
    fontWeight: '800',
  },
});

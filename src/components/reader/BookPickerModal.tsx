import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, FlatList, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Search } from 'lucide-react-native';
import { useThemeStore } from '../../store/useThemeStore';
import { Book, Testament } from '../../types';

interface Props {
  visible: boolean;
  books: Book[];
  currentBookId: number;
  currentChapter: number;
  onSelectBookChapter: (bookId: number, bookName: string, chapter: number) => void;
  onClose: () => void;
}

export const BookPickerModal: React.FC<Props> = ({
  visible,
  books,
  currentBookId,
  currentChapter,
  onSelectBookChapter,
  onClose,
}) => {
  const { palette } = useThemeStore();
  const [activeTestament, setActiveTestament] = useState<Testament>('OT');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const currentSelected = selectedBook || books.find((b) => b.id === currentBookId) || books[0];

  const filteredBooks = books.filter((b) => {
    const matchesTestament = b.testament === activeTestament;
    const matchesSearch =
      searchQuery.trim().length === 0 ||
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.abbreviation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTestament && matchesSearch;
  });

  const chaptersArray = Array.from({ length: currentSelected?.totalChapters || 1 }, (_, i) => i + 1);

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={[styles.container, { backgroundColor: palette.background }]} edges={['top', 'bottom']}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: palette.border }]}>
          <Text style={[styles.title, { color: palette.textPrimary }]}>Choose Passage</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn} accessibilityLabel="Close book picker">
            <X size={22} color={palette.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Testament Switcher */}
        <View style={[styles.segmentContainer, { backgroundColor: palette.surface }]}>
          <TouchableOpacity
            style={[
              styles.segmentBtn,
              activeTestament === 'OT' ? { backgroundColor: palette.accent } : null,
            ]}
            onPress={() => {
              setActiveTestament('OT');
              const firstOt = books.find((b) => b.testament === 'OT');
              if (firstOt) setSelectedBook(firstOt);
            }}
          >
            <Text
              style={[
                styles.segmentText,
                { color: activeTestament === 'OT' ? palette.accentForeground : palette.textSecondary },
              ]}
            >
              Old Testament (39)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.segmentBtn,
              activeTestament === 'NT' ? { backgroundColor: palette.accent } : null,
            ]}
            onPress={() => {
              setActiveTestament('NT');
              const firstNt = books.find((b) => b.testament === 'NT');
              if (firstNt) setSelectedBook(firstNt);
            }}
          >
            <Text
              style={[
                styles.segmentText,
                { color: activeTestament === 'NT' ? palette.accentForeground : palette.textSecondary },
              ]}
            >
              New Testament (27)
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search Input */}
        <View style={[styles.searchBox, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Search size={18} color={palette.textSecondary} style={{ marginRight: 8 }} />
          <TextInput
            placeholder="Search book name..."
            placeholderTextColor={palette.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={[styles.searchInput, { color: palette.textPrimary }]}
          />
        </View>

        {/* Two-Column Selector: Books List & Chapter Grid */}
        <View style={styles.contentRow}>
          {/* Books List */}
          <View style={[styles.booksColumn, { borderRightColor: palette.border }]}>
            <FlatList
              keyboardShouldPersistTaps='handled'
              data={filteredBooks}
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => {
                const isItemActive = currentSelected?.id === item.id;
                return (
                  <TouchableOpacity
                    onPress={() => setSelectedBook(item)}
                    style={[
                      styles.bookItem,
                      isItemActive
                        ? { backgroundColor: palette.accentSubtle, borderLeftColor: palette.accent, borderLeftWidth: 3 }
                        : null,
                    ]}
                  >
                    <Text
                      style={[
                        styles.bookName,
                        {
                          color: isItemActive ? palette.accent : palette.textPrimary,
                          fontWeight: isItemActive ? '700' : '500',
                        },
                      ]}
                    >
                      {item.name}
                    </Text>
                    <Text style={[styles.genreText, { color: palette.textMuted }]}>{item.genre}</Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>

          {/* Chapters Grid */}
          <View style={styles.chaptersColumn}>
            <Text style={[styles.chapterHeader, { color: palette.textSecondary }]}>
              {currentSelected?.name} Chapters
            </Text>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.gridContainer} keyboardShouldPersistTaps='handled'>
              {chaptersArray.map((ch) => {
                const isCurrent =
                  currentSelected?.id === currentBookId && ch === currentChapter;
                return (
                  <TouchableOpacity
                    key={ch}
                    onPress={() => {
                      if (currentSelected) {
                        onSelectBookChapter(currentSelected.id, currentSelected.name, ch);
                        onClose();
                      }
                    }}
                    style={[
                      styles.chapterSquare,
                      {
                        backgroundColor: isCurrent ? palette.accent : palette.surface,
                        borderColor: palette.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.chapterNumber,
                        {
                          color: isCurrent ? palette.accentForeground : palette.textPrimary,
                          fontWeight: isCurrent ? '800' : '600',
                        },
                      ]}
                    >
                      {ch}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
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
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 6,
  },
  segmentContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 10,
    padding: 3,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 10,
    paddingHorizontal: 12,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  contentRow: {
    flex: 1,
    flexDirection: 'row',
  },
  booksColumn: {
    width: '45%',
    borderRightWidth: 1,
  },
  bookItem: {
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  bookName: {
    fontSize: 15,
  },
  genreText: {
    fontSize: 11,
    marginTop: 2,
  },
  chaptersColumn: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  chapterHeader: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingBottom: 32,
  },
  chapterSquare: {
    width: 44,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chapterNumber: {
    fontSize: 15,
  },
});

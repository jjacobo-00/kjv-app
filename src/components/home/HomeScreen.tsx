import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { BookOpen, Flame, Sparkles, ArrowRight, Bookmark, Compass, AlertTriangle, X, PenTool } from 'lucide-react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { useThemeStore } from '../../store/useThemeStore';
import { useReaderStore } from '../../store/useReaderStore';
import { useUserDataStore } from '../../store/useUserDataStore';
import { getTopics } from '../../db/sqlite';
import { ActiveTab, Topic } from '../../types';
import { Header } from '../common/Header';
import { getLastCrashReport, clearLastCrashReport, CrashReport } from '../../utils/crashLogger';

interface Props {
  onNavigateTab: (tab: ActiveTab, topic?: Topic) => void;
}

const DAILY_VERSES = [
  { bookId: 43, bookName: 'John', chapter: 3, verse: 16, text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life." },
  { bookId: 19, bookName: 'Psalms', chapter: 23, verse: 1, text: "The LORD is my shepherd; I shall not want." },
  { bookId: 20, bookName: 'Proverbs', chapter: 3, verse: 5, text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding." },
  { bookId: 50, bookName: 'Philippians', chapter: 4, verse: 13, text: "I can do all things through Christ which strengtheneth me." },
  { bookId: 45, bookName: 'Romans', chapter: 8, verse: 28, text: "And we know that all things work together for good to them that love God, to them who are the called according to his purpose." },
  { bookId: 23, bookName: 'Isaiah', chapter: 40, verse: 31, text: "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint." },
  { bookId: 24, bookName: 'Jeremiah', chapter: 29, verse: 11, text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end." },
  { bookId: 19, bookName: 'Psalms', chapter: 46, verse: 1, text: "God is our refuge and strength, a very present help in trouble." },
  { bookId: 40, bookName: 'Matthew', chapter: 11, verse: 28, text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest." },
  { bookId: 55, bookName: '2 Timothy', chapter: 1, verse: 7, text: "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind." },
  { bookId: 6, bookName: 'Joshua', chapter: 1, verse: 9, text: "Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest." },
  { bookId: 19, bookName: 'Psalms', chapter: 119, verse: 105, text: "Thy word is a lamp unto my feet, and a light unto my path." },
  { bookId: 45, bookName: 'Romans', chapter: 12, verse: 2, text: "And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God." },
  { bookId: 48, bookName: 'Galatians', chapter: 5, verse: 22, text: "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith," },
  { bookId: 49, bookName: 'Ephesians', chapter: 2, verse: 8, text: "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God:" },
  { bookId: 46, bookName: '1 Corinthians', chapter: 13, verse: 4, text: "Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up," },
  { bookId: 58, bookName: 'Hebrews', chapter: 11, verse: 1, text: "Now faith is the substance of things hoped for, the evidence of things not seen." },
  { bookId: 19, bookName: 'Psalms', chapter: 37, verse: 4, text: "Delight thyself also in the LORD; and he shall give thee the desires of thine heart." },
  { bookId: 20, bookName: 'Proverbs', chapter: 18, verse: 10, text: "The name of the LORD is a strong tower: the righteous runneth into it, and is safe." },
  { bookId: 23, bookName: 'Isaiah', chapter: 41, verse: 10, text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness." },
  { bookId: 19, bookName: 'Psalms', chapter: 27, verse: 1, text: "The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?" },
  { bookId: 40, bookName: 'Matthew', chapter: 6, verse: 33, text: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you." },
  { bookId: 43, bookName: 'John', chapter: 14, verse: 6, text: "Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me." },
  { bookId: 45, bookName: 'Romans', chapter: 5, verse: 8, text: "But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us." },
  { bookId: 47, bookName: '2 Corinthians', chapter: 5, verse: 17, text: "Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new." },
  { bookId: 50, bookName: 'Philippians', chapter: 4, verse: 6, text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God." },
  { bookId: 60, bookName: '1 Peter', chapter: 5, verse: 7, text: "Casting all your care upon him; for he careth for you." },
  { bookId: 19, bookName: 'Psalms', chapter: 34, verse: 8, text: "O taste and see that the LORD is good: blessed is the man that trusteth in him." },
  { bookId: 25, bookName: 'Lamentations', chapter: 3, verse: 22, text: "It is of the LORD's mercies that we are not consumed, because his compassions fail not." },
  { bookId: 59, bookName: 'James', chapter: 1, verse: 5, text: "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him." }
];

const getVerseOfDay = () => {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
  return DAILY_VERSES[dayOfYear % DAILY_VERSES.length];
};

export const HomeScreen: React.FC<Props> = ({ onNavigateTab }) => {
  const db = useSQLiteContext();
  const { palette } = useThemeStore();
  const { lastRead, setBookAndChapter } = useReaderStore();
  const { readingStreak, bookmarks, devotions } = useUserDataStore();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [crashReport, setCrashReport] = useState<CrashReport | null>(null);

  useEffect(() => {
    getTopics(db).then(setTopics).catch(console.error);
    getLastCrashReport().then((report) => {
      if (report) setCrashReport(report);
    });
  }, []);

  const handleContinueReading = () => {
    if (!lastRead || !lastRead.bookName) {
      setBookAndChapter(1, 'Genesis', 1, 1);
    } else {
      setBookAndChapter(lastRead.bookId, lastRead.bookName, lastRead.chapter, lastRead.verse);
    }
    onNavigateTab('read');
  };

  const verseOfDay = getVerseOfDay();

  return (
    <View style={[styles.container, { backgroundColor: palette.background }]}>
      <Header title="Holy Bible" subtitle="King James Version" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Previous Crash Diagnostic Banner (if available) */}
        {crashReport ? (
          <View style={[styles.crashBanner, { backgroundColor: '#7F1D1D', borderColor: '#DC2626' }]}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <AlertTriangle size={18} color="#FEF2F2" style={{ marginRight: 8 }} />
                <Text style={styles.crashBannerTitle}>Previous App Error Captured</Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  clearLastCrashReport();
                  setCrashReport(null);
                }}
              >
                <X size={18} color="#FEF2F2" />
              </TouchableOpacity>
            </View>
            <Text style={styles.crashBannerMessage} numberOfLines={2}>
              {crashReport.message}
            </Text>
            <TouchableOpacity
              style={styles.crashDetailsBtn}
              onPress={() => {
                Alert.alert(
                  'Crash Diagnostic Dump',
                  `Error: ${crashReport.message}\n\nStack:\n${crashReport.stack?.substring(0, 500) || 'N/A'}`,
                  [{ text: 'Dismiss', onPress: () => { clearLastCrashReport(); setCrashReport(null); } }]
                );
              }}
            >
              <Text style={styles.crashDetailsBtnText}>View Full Diagnostic Stack</Text>
            </TouchableOpacity>
          </View>
        ) : null}
        {/* Daily Scripture of the Day */}
        <View
          style={[
            styles.verseOfDayCard,
            {
              backgroundColor: palette.card,
              borderColor: palette.border,
            },
          ]}
        >
          <View style={styles.cardHeaderRow}>
            <View style={[styles.badge, { backgroundColor: palette.accentSubtle }]}>
              <Sparkles size={14} color={palette.accent} style={{ marginRight: 4 }} />
              <Text style={[styles.badgeText, { color: palette.accent }]}>VERSE OF THE DAY</Text>
            </View>
            <Text style={[styles.referenceText, { color: palette.textSecondary }]}>{verseOfDay.bookName} {verseOfDay.chapter}:{verseOfDay.verse}</Text>
          </View>

          <Text style={[styles.verseText, { color: palette.textPrimary }]}>
            “{verseOfDay.text}”
          </Text>

          <TouchableOpacity
            style={[styles.readVerseBtn, { borderTopColor: palette.borderSubtle }]}
            onPress={() => {
              setBookAndChapter(verseOfDay.bookId, verseOfDay.bookName, verseOfDay.chapter, verseOfDay.verse);
              onNavigateTab('read');
            }}
          >
            <Text style={[styles.readVerseBtnText, { color: palette.accent }]}>Read in Context</Text>
            <ArrowRight size={16} color={palette.accent} />
          </TouchableOpacity>
        </View>

        {/* Continue Reading Hero Card */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleContinueReading}
          style={[
            styles.continueCard,
            {
              backgroundColor: palette.accent,
            },
          ]}
          accessibilityLabel={(!lastRead || !lastRead.bookName) ? 'Start reading from Genesis chapter 1' : `Continue reading from ${lastRead.bookName} chapter ${lastRead.chapter}`}
          accessibilityRole="button"
          accessibilityHint="Navigates to the reader screen to continue where you left off"
        >
          <View style={styles.continueLeft}>
            <View style={[styles.continueIconWrapper, { backgroundColor: 'rgba(0,0,0,0.15)' }]}>
              <BookOpen size={24} color={palette.accentForeground} />
            </View>
            <View>
              <Text style={[styles.continueTitle, { color: palette.accentForeground }]}>
                {(!lastRead || !lastRead.bookName) ? 'Start Reading' : 'Continue Reading'}
              </Text>
              <Text style={[styles.continueSubtitle, { color: palette.accentForeground, opacity: 0.9 }]}>
                {(!lastRead || !lastRead.bookName) ? 'Genesis Chapter 1' : `${lastRead.bookName} Chapter ${lastRead.chapter}`}
              </Text>
            </View>
          </View>
          <ArrowRight size={20} color={palette.accentForeground} />
        </TouchableOpacity>

        {/* Daily Proverb of the Day (Day 1-31 matches Proverbs 1-31) */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => {
            const dayOfMonth = new Date().getDate();
            setBookAndChapter(20, 'Proverbs', dayOfMonth, 1, 31);
            onNavigateTab('read');
          }}
          style={[
            styles.proverbCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Read Proverbs chapter ${new Date().getDate()} for today`}
        >
          <View style={styles.proverbLeft}>
            <View style={[styles.proverbIconBadge, { backgroundColor: palette.accentSubtle }]}>
              <Sparkles size={18} color={palette.accent} />
            </View>
            <View>
              <Text style={[styles.proverbBadgeText, { color: palette.accent }]}>DAILY WISDOM</Text>
              <Text style={[styles.proverbTitle, { color: palette.textPrimary }]}>
                Proverbs Chapter {new Date().getDate()}
              </Text>
            </View>
          </View>
          <View style={styles.proverbRight}>
            <Text style={[styles.proverbActionText, { color: palette.accent }]}>Read</Text>
            <ArrowRight size={14} color={palette.accent} style={{ marginLeft: 4 }} />
          </View>
        </TouchableOpacity>

        {/* Streak & Chapters Tracker */}
        <View style={styles.statsRow}>
          <View
            style={[
              styles.statCard,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
              },
            ]}
          >
            <View style={[styles.statIconBadge, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
              <Flame size={20} color="#EF4444" />
            </View>
            <View style={styles.statInfo}>
              <Text style={[styles.statNumber, { color: palette.textPrimary }]}>
                {readingStreak.currentStreak} {readingStreak.currentStreak === 1 ? 'Day' : 'Days'}
              </Text>
              <Text style={[styles.statLabel, { color: palette.textSecondary }]}>Reading Streak</Text>
            </View>
          </View>

          <View
            style={[
              styles.statCard,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
              },
            ]}
          >
            <View style={[styles.statIconBadge, { backgroundColor: palette.accentSubtle }]}>
              <BookOpen size={20} color={palette.accent} />
            </View>
            <View style={styles.statInfo}>
              <Text style={[styles.statNumber, { color: palette.textPrimary }]}>
                {readingStreak.totalChaptersRead}
              </Text>
              <Text style={[styles.statLabel, { color: palette.textSecondary }]}>Chapters Read</Text>
            </View>
          </View>
        </View>

        {/* Explore Biblical Topics */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Compass size={18} color={palette.accent} style={{ marginRight: 6 }} />
            <Text style={[styles.sectionTitle, { color: palette.textPrimary }]}>Biblical Themes</Text>
          </View>
          <TouchableOpacity onPress={() => onNavigateTab('search')}>
            <Text style={[styles.seeAllText, { color: palette.accent }]}>See all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.topicsScroll}>
          {topics.map((t) => {
            const catIcons: Record<string, string> = {
              'Comfort & Peace': '🕊️',
              'Spiritual Foundations': '⚓',
              'Christian Doctrines': '✝️',
              'Virtues & Character': '💎',
              'Life & Relationships': '🏡',
              'Prophecy & Promises': '📜',
            };
            const icon = catIcons[t.category] || '✨';
            return (
              <TouchableOpacity
                key={t.id}
                onPress={() => onNavigateTab('search', t)}
                accessibilityRole="button"
                accessibilityHint={`Browse scripture for ${t.title}`}
                style={[
                  styles.topicPill,
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                  },
                ]}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                  <Text style={{ fontSize: 14, marginRight: 6 }}>{icon}</Text>
                  <Text style={[styles.topicCategory, { color: palette.accent, fontWeight: '700' }]}>
                    {t.category.toUpperCase()}
                  </Text>
                </View>
                <Text style={[styles.topicTitle, { color: palette.textPrimary }]}>{t.title}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Recent Devotions / Journal */}
        <View style={[styles.sectionHeader, { marginTop: 24 }]}>
          <View style={styles.sectionTitleRow}>
            <PenTool size={18} color={palette.accent} style={{ marginRight: 6 }} />
            <Text style={[styles.sectionTitle, { color: palette.textPrimary }]}>My Devotions</Text>
          </View>
          <TouchableOpacity onPress={() => onNavigateTab('library')}>
            <Text style={[styles.seeAllText, { color: palette.accent }]}>View journal</Text>
          </TouchableOpacity>
        </View>

        {devotions.length === 0 ? (
          <TouchableOpacity
            onPress={() => onNavigateTab('read')}
            style={[styles.emptyBox, { backgroundColor: palette.surface }]}
          >
            <Text style={[styles.emptyText, { color: palette.textSecondary }]}>
              Start your devotional journal. Tap any verse in the reader and select "Devotion" to record your prayers and insights!
            </Text>
          </TouchableOpacity>
        ) : (
          devotions.slice(0, 2).map((d) => (
            <TouchableOpacity
              key={d.id}
              onPress={() => {
                setBookAndChapter(d.bookId, d.bookName, d.chapter, d.verse);
                onNavigateTab('read');
              }}
              style={[
                styles.bookmarkCard,
                {
                  backgroundColor: palette.card,
                  borderColor: palette.border,
                },
              ]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                <Text style={[styles.bookmarkRef, { color: palette.accent }]}>
                  {d.bookName} {d.chapter}:{d.verse}
                </Text>
                {d.title ? (
                  <Text style={{ fontSize: 12, fontWeight: '700', color: palette.textSecondary }}>
                    {d.title}
                  </Text>
                ) : null}
              </View>
              <Text numberOfLines={2} style={[styles.bookmarkExcerpt, { color: palette.textPrimary }]}>
                {d.reflection || d.verseText}
              </Text>
            </TouchableOpacity>
          ))
        )}

        {/* Recent Bookmarks */}
        <View style={[styles.sectionHeader, { marginTop: 24 }]}>
          <View style={styles.sectionTitleRow}>
            <Bookmark size={18} color={palette.accent} style={{ marginRight: 6 }} />
            <Text style={[styles.sectionTitle, { color: palette.textPrimary }]}>Saved Verses</Text>
          </View>
          <TouchableOpacity onPress={() => onNavigateTab('library')}>
            <Text style={[styles.seeAllText, { color: palette.accent }]}>View library</Text>
          </TouchableOpacity>
        </View>

        {bookmarks.length === 0 ? (
          <View style={[styles.emptyBox, { backgroundColor: palette.surface }]}>
            <Text style={[styles.emptyText, { color: palette.textSecondary }]}>
              No saved bookmarks yet. Tap any verse in the reader to bookmark it!
            </Text>
          </View>
        ) : (
          bookmarks.slice(0, 3).map((b) => (
            <TouchableOpacity
              key={b.id}
              onPress={() => {
                setBookAndChapter(b.bookId, b.bookName, b.chapter, b.verse);
                onNavigateTab('read');
              }}
              style={[
                styles.bookmarkCard,
                {
                  backgroundColor: palette.card,
                  borderColor: palette.border,
                },
              ]}
            >
              <Text style={[styles.bookmarkRef, { color: palette.accent }]}>
                {b.bookName} {b.chapter}:{b.verse}
              </Text>
              <Text numberOfLines={2} style={[styles.bookmarkExcerpt, { color: palette.textPrimary }]}>
                {b.text}
              </Text>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  verseOfDayCard: {
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    marginBottom: 16,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  referenceText: {
    fontSize: 14,
    fontWeight: '700',
  },
  verseText: {
    fontSize: 17,
    lineHeight: 26,
    fontFamily: 'serif',
    fontStyle: 'italic',
    marginBottom: 14,
  },
  readVerseBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: 12,
    borderTopWidth: 1,
    gap: 4,
  },
  readVerseBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  crashBanner: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 16,
  },
  crashBannerTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FEF2F2',
  },
  crashBannerMessage: {
    fontSize: 12,
    color: '#FEE2E2',
    marginTop: 6,
    marginBottom: 10,
    fontFamily: 'monospace',
  },
  crashDetailsBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  crashDetailsBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  continueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 18,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  continueLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  continueIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    opacity: 0.9,
  },
  continueSubtitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  proverbCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  proverbLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  proverbIconBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  proverbBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  proverbTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: 1,
  },
  proverbRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  proverbActionText: {
    fontSize: 13,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
  },
  statIconBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statInfo: {
    flex: 1,
  },
  statNumber: {
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
  },
  topicsScroll: {
    gap: 10,
  },
  topicPill: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    marginRight: 8,
  },
  topicTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  topicCategory: {
    fontSize: 11,
    marginTop: 2,
  },
  emptyBox: {
    padding: 20,
    borderRadius: 14,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  bookmarkCard: {
    width: '100%',
    alignSelf: 'stretch',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 8,
  },
  bookmarkRef: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  bookmarkExcerpt: {
    fontSize: 14,
    lineHeight: 20,
  },
});

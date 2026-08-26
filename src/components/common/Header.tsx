import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { ChevronDown, Type, Volume2, VolumeX, Moon, Sun, PenTool } from 'lucide-react-native';
import { useThemeStore } from '../../store/useThemeStore';
import { useReaderStore } from '../../store/useReaderStore';

interface Props {
  onOpenBookPicker?: () => void;
  onOpenTypography?: () => void;
  onOpenDevotionsList?: () => void;
  onToggleAudio?: () => void;
  title?: string;
  subtitle?: string;
  showReaderControls?: boolean;
}

export const Header: React.FC<Props> = ({
  onOpenBookPicker,
  onOpenTypography,
  onOpenDevotionsList,
  onToggleAudio,
  title,
  subtitle,
  showReaderControls = false,
}) => {
  const { palette, toggleDarkLight, mode } = useThemeStore();
  const { currentBookName, currentChapter, isAudioPlaying } = useReaderStore();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: palette.background,
          borderBottomColor: palette.border,
        },
      ]}
    >
      {showReaderControls ? (
        <TouchableOpacity
          style={[styles.bookSelector, { backgroundColor: palette.surface }]}
          onPress={onOpenBookPicker}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel={`Select book and chapter. Currently ${currentBookName} chapter ${currentChapter}`}
        >
          <Text style={[styles.bookTitle, { color: palette.textPrimary }]}>
            {currentBookName} {currentChapter}
          </Text>
          <ChevronDown size={18} color={palette.textSecondary} style={{ marginLeft: 4 }} />
        </TouchableOpacity>
      ) : (
        <View style={styles.titleContainer}>
          <Image
            source={require('../../../assets/splash-icon.png')}
            style={styles.headerLogo}
            resizeMode="contain"
          />
          <View>
            <Text style={[styles.mainTitle, { color: palette.textPrimary }]}>{title || 'Holy Bible'}</Text>
            {subtitle ? <Text style={[styles.subtitle, { color: palette.textSecondary }]}>{subtitle}</Text> : null}
          </View>
        </View>
      )}

      <View style={styles.rightActions}>
        {showReaderControls && onOpenDevotionsList ? (
          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: palette.surface }]}
            onPress={onOpenDevotionsList}
            accessibilityRole="button"
            accessibilityLabel="Open My Devotions Journal"
          >
            <PenTool size={18} color={palette.textPrimary} />
          </TouchableOpacity>
        ) : null}

        {showReaderControls && onToggleAudio ? (
          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: palette.surface }]}
            onPress={onToggleAudio}
            accessibilityRole="button"
            accessibilityLabel={isAudioPlaying ? 'Pause Audio' : 'Play Chapter Audio'}
          >
            {isAudioPlaying ? (
              <VolumeX size={20} color={palette.accent} />
            ) : (
              <Volume2 size={20} color={palette.textPrimary} />
            )}
          </TouchableOpacity>
        ) : null}

        {showReaderControls && onOpenTypography ? (
          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: palette.surface }]}
            onPress={onOpenTypography}
            accessibilityRole="button"
            accessibilityLabel="Adjust typography and theme settings"
          >
            <Type size={20} color={palette.textPrimary} />
          </TouchableOpacity>
        ) : null}

        <TouchableOpacity
          style={[styles.iconButton, { backgroundColor: palette.surface }]}
          onPress={toggleDarkLight}
          accessibilityRole="button"
          accessibilityLabel={`Toggle theme mode. Current mode is ${mode}`}
        >
          {palette.isDark ? (
            <Sun size={20} color="#FBBF24" />
          ) : (
            <Moon size={20} color={palette.textPrimary} />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  bookSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  bookTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerLogo: {
    width: 34,
    height: 34,
    borderRadius: 8,
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 12,
    marginTop: 1,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

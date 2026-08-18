import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { BookOpen, Search, Bookmark, Home } from 'lucide-react-native';
import { ActiveTab } from '../../types';
import { useThemeStore } from '../../store/useThemeStore';

interface Props {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

export const BottomTabBar: React.FC<Props> = ({ activeTab, onSelectTab }) => {
  const { palette } = useThemeStore();
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 8);

  const tabs: Array<{ id: ActiveTab; label: string; icon: React.ComponentType<{ size?: number; color?: string }> }> = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'read', label: 'Read', icon: BookOpen },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'library', label: 'Library', icon: Bookmark },
  ];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: palette.tabBarBackground,
          borderTopColor: palette.tabBarBorder,
          paddingBottom: bottomPadding,
          height: 54 + bottomPadding,
        },
      ]}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const IconComponent = tab.icon;
        const color = isActive ? palette.tabBarActive : palette.tabBarInactive;

        return (
          <TouchableOpacity
            key={tab.id}
            activeOpacity={0.7}
            style={styles.tabButton}
            onPress={() => {
              try { Haptics.selectionAsync(); } catch {}
              onSelectTab(tab.id);
            }}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={tab.label}
          >
            <IconComponent size={24} color={color} />
            <Text
              style={[
                styles.tabLabel,
                {
                  color,
                  fontWeight: isActive ? '700' : '500',
                },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingTop: 8,
    borderTopWidth: 1,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  tabLabel: {
    fontSize: 12,
    marginTop: 4,
  },
});

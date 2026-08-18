import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, BackHandler } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ActiveTab, Topic } from './src/types';
import { useThemeStore } from './src/store/useThemeStore';
import { BottomTabBar } from './src/components/common/BottomTabBar';
import { HomeScreen } from './src/components/home/HomeScreen';
import { ReaderScreen } from './src/components/reader/ReaderScreen';
import { SearchScreen } from './src/components/search/SearchScreen';
import { LibraryScreen } from './src/components/library/LibraryScreen';
import { ErrorBoundary } from './src/components/common/ErrorBoundary';
import { DatabaseBootstrap } from './src/db/DatabaseBootstrap';

function AppContent() {
  const { palette } = useThemeStore();
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [initialSearchQuery, setInitialSearchQuery] = useState<string | null>(null);

  React.useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (activeTab !== 'home') {
        setActiveTab('home');
        return true;
      }
      return false;
    });
    return () => handler.remove();
  }, [activeTab]);

  const handleNavigateTab = (tab: ActiveTab, payload?: Topic | string) => {
    if (typeof payload === 'string') {
      setInitialSearchQuery(payload);
      setSelectedTopic(null);
    } else if (payload && typeof payload === 'object') {
      setSelectedTopic(payload);
      setInitialSearchQuery(null);
    }
    setActiveTab(tab);
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: palette.background }]}
      edges={['top', 'left', 'right']}
    >
      <StatusBar style={palette.statusBar} />
      <View style={[styles.mainContent, { backgroundColor: palette.background }]}>
        {activeTab === 'home' && <HomeScreen onNavigateTab={handleNavigateTab} />}
        {activeTab === 'read' && <ReaderScreen onNavigateTab={handleNavigateTab} />}
        {activeTab === 'search' && (
          <SearchScreen
            onNavigateTab={handleNavigateTab}
            initialTopic={selectedTopic}
            initialQuery={initialSearchQuery}
            onClearInitialTopic={() => setSelectedTopic(null)}
            onClearInitialQuery={() => setInitialSearchQuery(null)}
          />
        )}
        {activeTab === 'library' && <LibraryScreen onNavigateTab={handleNavigateTab} />}
      </View>
      <BottomTabBar activeTab={activeTab} onSelectTab={(tab) => handleNavigateTab(tab)} />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <DatabaseBootstrap>
          <AppContent />
        </DatabaseBootstrap>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  mainContent: {
    flex: 1,
  },
});

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import { Asset } from 'expo-asset';
import { SQLiteProvider } from 'expo-sqlite';
import { BookOpen, AlertCircle } from 'lucide-react-native';

const DB_NAME = 'kjv_v21.db';

interface Props {
  children: React.ReactNode;
}

export const DatabaseBootstrap: React.FC<Props> = ({ children }) => {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusText, setStatusText] = useState('Initializing Holy Bible...');

  const initializeDatabase = async () => {
    try {
      setError(null);
      setIsReady(false);

      // On Web, SQLiteProvider handles asset downloading via wasm worker
      if (Platform.OS === 'web') {
        setStatusText('Ready!');
        setIsReady(true);
        return;
      }

      setStatusText('Setting up Scripture database...');

      const dbDir = `${FileSystem.documentDirectory}SQLite/`;
      const dbPath = `${dbDir}${DB_NAME}`;

      // 1. Ensure SQLite directory exists
      const dirInfo = await FileSystem.getInfoAsync(dbDir);
      if (!dirInfo.exists) {
        await FileSystem.makeDirectoryAsync(dbDir, { intermediates: true });
      }

      // 2. Check if database file already exists and is valid (>1MB)
      const fileInfo = await FileSystem.getInfoAsync(dbPath);
      const isInvalidDb = !fileInfo.exists || !fileInfo.size || fileInfo.size < 1_000_000;
      if (isInvalidDb) {
        setStatusText('Unpacking 31,100 verses & dictionary...');
        const dbAsset = Asset.fromModule(require('../../assets/databases/kjv.db'));
        await dbAsset.downloadAsync();

        if (!dbAsset.localUri) {
          throw new Error('Unable to resolve local asset path for Holy Bible database.');
        }

        await FileSystem.copyAsync({
          from: dbAsset.localUri,
          to: dbPath,
        });
      }

      setStatusText('Ready!');
      setIsReady(true);
    } catch (err: any) {
      console.error('Database bootstrap error:', err);
      setError(err?.message || 'Failed to initialize offline Bible database.');
    }
  };

  useEffect(() => {
    initializeDatabase();
  }, []);

  if (error) {
    return (
      <View style={styles.container}>
        <AlertCircle size={56} color="#E06C75" style={{ marginBottom: 16 }} />
        <Text style={styles.errorTitle}>Database Initialization Failed</Text>
        <Text style={styles.errorMessage}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={initializeDatabase}>
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!isReady) {
    return (
      <View style={styles.container}>
        <View style={styles.logoCircle}>
          <BookOpen size={40} color="#C8A86B" />
        </View>
        <Text style={styles.appTitle}>Holy Bible (KJV)</Text>
        <ActivityIndicator size="large" color="#C8A86B" style={{ marginVertical: 20 }} />
        <Text style={styles.statusText}>{statusText}</Text>
      </View>
    );
  }

  return (
    <SQLiteProvider
      databaseName={DB_NAME}
      assetSource={Platform.OS === 'web' ? { assetId: require('../../assets/databases/kjv.db') } : undefined}
      onInit={async (db) => {
        try {
          if (Platform.OS !== 'web') {
            // Enable WAL mode for high-performance reading on native
            await db.execAsync('PRAGMA journal_mode = WAL;');
          }
          await db.execAsync('PRAGMA foreign_keys = ON;');
        } catch (err) {
          console.warn('DB onInit warning:', err);
        }
      }}
    >
      {children}
    </SQLiteProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#C8A86B',
    marginBottom: 16,
  },
  appTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#F8FAFC',
    letterSpacing: 0.5,
  },
  statusText: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  retryButton: {
    backgroundColor: '#C8A86B',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  retryButtonText: {
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 15,
  },
});

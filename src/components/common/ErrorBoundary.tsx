import React, { Component, ErrorInfo, ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { AlertTriangle, Copy, RefreshCw } from 'lucide-react-native';
import { recordManualCrash } from '../../utils/crashLogger';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  componentStack?: string;
  copied: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, copied: false };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught error:', error, errorInfo);
    this.setState({ componentStack: errorInfo.componentStack || undefined });
    recordManualCrash(error, errorInfo.componentStack || undefined);
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null, copied: false });
  };

  render() {
    if (this.state.hasError) {
      const errorDetails = `Error: ${this.state.error?.message}\n\nStack:\n${this.state.error?.stack || 'N/A'}\n\nComponent Stack:\n${this.state.componentStack || 'N/A'}`;

      return (
        <View style={styles.container}>
          <AlertTriangle size={52} color="#E06C75" style={styles.icon} />
          <Text style={styles.title}>App Encountered an Issue</Text>
          <Text style={styles.subtitle}>Here is the exact diagnostic information:</Text>

          <View style={styles.logCard}>
            <ScrollView style={styles.scrollArea}>
              <Text selectable style={styles.logText}>{errorDetails}</Text>
            </ScrollView>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.reloadButton} onPress={this.handleReload}>
              <RefreshCw size={16} color="#0F172A" style={{ marginRight: 6 }} />
              <Text style={styles.reloadButtonText}>Restart App</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  icon: {
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 16,
    textAlign: 'center',
  },
  logCard: {
    width: '100%',
    maxHeight: 280,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 12,
    marginBottom: 20,
  },
  scrollArea: {
    flexGrow: 0,
  },
  logText: {
    fontSize: 11,
    color: '#E2E8F0',
    fontFamily: 'monospace',
    lineHeight: 16,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  reloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#C8A86B',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  reloadButtonText: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

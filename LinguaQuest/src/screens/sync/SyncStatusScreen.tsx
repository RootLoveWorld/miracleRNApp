import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { DataSyncService } from '../../storage/DataSyncService';
import { DataAccessLayer } from '../../storage/DataAccessLayer';

interface SyncStatusScreenProps {
  navigation: any;
}

const SyncStatusScreen: React.FC<SyncStatusScreenProps> = ({ navigation }) => {
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');
  const [lastSync, setLastSync] = useState<string>('');
  const [syncProgress, setSyncProgress] = useState<number>(0);
  const [conflicts, setConflicts] = useState<number>(0);

  useEffect(() => {
    loadSyncStatus();
  }, []);

  const loadSyncStatus = async () => {
    try {
      // In a real app, this would load the actual sync status
      setLastSync(new Date().toLocaleString());
      setConflicts(0);
    } catch (error) {
      console.error('Failed to load sync status', error);
    }
  };

  const handleManualSync = async () => {
    setSyncStatus('syncing');
    setSyncProgress(0);
    
    try {
      // Simulate sync progress
      const interval = setInterval(() => {
        setSyncProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
      
      // In a real app, this would call the actual sync service
      // const dataSyncService = new DataSyncService(new DataAccessLayer());
      // await dataSyncService.synchronize();
      
      setTimeout(() => {
        clearInterval(interval);
        setSyncStatus('success');
        setLastSync(new Date().toLocaleString());
        Alert.alert('Success', 'Data synchronized successfully');
      }, 2500);
    } catch (error) {
      setSyncStatus('error');
      Alert.alert('Error', 'Failed to synchronize data');
    }
  };

  const handleResolveConflicts = () => {
    if (conflicts === 0) {
      Alert.alert('No Conflicts', 'There are no conflicts to resolve');
      return;
    }
    
    Alert.alert(
      'Resolve Conflicts',
      'This would open the conflict resolution interface',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Resolve', onPress: () => {
          setConflicts(0);
          Alert.alert('Success', 'Conflicts resolved');
        }}
      ]
    );
  };

  const getStatusColor = () => {
    switch (syncStatus) {
      case 'syncing': return '#FFC107';
      case 'success': return '#4CAF50';
      case 'error': return '#F44336';
      default: return '#9E9E9E';
    }
  };

  const getStatusText = () => {
    switch (syncStatus) {
      case 'syncing': return 'Syncing...';
      case 'success': return 'Up to date';
      case 'error': return 'Sync failed';
      default: return 'Last sync: ' + (lastSync || 'Never');
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Sync Status</Text>
        <Text style={styles.subtitle}>Manage your data synchronization</Text>
      </View>

      {/* Sync status card */}
      <View style={styles.statusCard}>
        <View style={[styles.statusIndicator, { backgroundColor: getStatusColor() }]} />
        <Text style={styles.statusText}>{getStatusText()}</Text>
        
        {syncStatus === 'syncing' && (
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${syncProgress}%` }
              ]} 
            />
          </View>
        )}
        
        <Text style={styles.lastSyncText}>
          Last sync: {lastSync || 'Never'}
        </Text>
      </View>

      {/* Sync controls */}
      <View style={styles.controlsContainer}>
        <TouchableOpacity 
          style={styles.syncButton} 
          onPress={handleManualSync}
          disabled={syncStatus === 'syncing'}
        >
          <Text style={styles.syncButtonText}>
            {syncStatus === 'syncing' ? 'Syncing...' : 'Sync Now'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.conflictsButton} 
          onPress={handleResolveConflicts}
        >
          <Text style={styles.conflictsButtonText}>
            Resolve Conflicts {conflicts > 0 ? `(${conflicts})` : ''}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Data overview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Overview</Text>
        <View style={styles.dataRow}>
          <Text style={styles.dataLabel}>Vocabulary Words</Text>
          <Text style={styles.dataValue}>124 words</Text>
        </View>
        <View style={styles.dataRow}>
          <Text style={styles.dataLabel}>Lessons Completed</Text>
          <Text style={styles.dataValue}>28 lessons</Text>
        </View>
        <View style={styles.dataRow}>
          <Text style={styles.dataLabel}>Grammar Topics</Text>
          <Text style={styles.dataValue}>3 topics</Text>
        </View>
        <View style={styles.dataRow}>
          <Text style={styles.dataLabel}>Practice Exercises</Text>
          <Text style={styles.dataValue}>89 exercises</Text>
        </View>
      </View>

      {/* Sync settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sync Settings</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Auto-sync</Text>
          <Text style={styles.settingValue}>Every 15 minutes</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Sync on Wi-Fi only</Text>
          <Text style={styles.settingValue}>Enabled</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Background sync</Text>
          <Text style={styles.settingValue}>Enabled</Text>
        </View>
      </View>

      {/* Offline data */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Offline Data</Text>
        <View style={styles.offlineInfo}>
          <Text style={styles.offlineText}>
            15 lessons downloaded for offline use
          </Text>
          <TouchableOpacity 
            style={styles.manageButton} 
            onPress={() => navigation.navigate('OfflineMode')}
          >
            <Text style={styles.manageButtonText}>Manage</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Help section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Need Help?</Text>
        <Text style={styles.helpText}>
          If you're experiencing sync issues, try the following:
        </Text>
        <Text style={styles.helpItem}>1. Check your internet connection</Text>
        <Text style={styles.helpItem}>2. Restart the app</Text>
        <Text style={styles.helpItem}>3. Check your account settings</Text>
        <Text style={styles.helpItem}>4. Contact support if issues persist</Text>
        
        <TouchableOpacity style={styles.contactButton}>
          <Text style={styles.contactButtonText}>Contact Support</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
  statusCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    margin: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusIndicator: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginBottom: 15,
  },
  statusText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 15,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4e65f0',
    borderRadius: 4,
  },
  lastSyncText: {
    fontSize: 14,
    color: '#666',
  },
  controlsContainer: {
    flexDirection: 'row',
    padding: 20,
  },
  syncButton: {
    backgroundColor: '#4e65f0',
    borderRadius: 8,
    padding: 15,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  syncButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  conflictsButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 15,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  conflictsButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dataLabel: {
    fontSize: 16,
    color: '#666',
  },
  dataValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  settingLabel: {
    fontSize: 16,
    color: '#666',
  },
  settingValue: {
    fontSize: 16,
    color: '#4e65f0',
    fontWeight: '500',
  },
  offlineInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  offlineText: {
    fontSize: 16,
    color: '#666',
  },
  manageButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  manageButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
  helpText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  helpItem: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
    marginLeft: 10,
  },
  contactButton: {
    backgroundColor: '#4e65f0',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 15,
  },
  contactButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SyncStatusScreen;
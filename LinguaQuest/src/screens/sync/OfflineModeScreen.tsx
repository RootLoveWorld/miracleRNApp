import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';

interface OfflineModeScreenProps {
  navigation: any;
}

const OfflineModeScreen: React.FC<OfflineModeScreenProps> = ({ navigation }) => {
  const [offlineModeEnabled, setOfflineModeEnabled] = useState(true);
  const [downloadedLessons, setDownloadedLessons] = useState(15);
  const [availableSpace, setAvailableSpace] = useState('250 MB');

  const handleToggleOfflineMode = () => {
    setOfflineModeEnabled(!offlineModeEnabled);
  };

  const handleDownloadLesson = () => {
    Alert.alert(
      'Download Lesson',
      'Download this lesson for offline use?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Download', 
          onPress: () => {
            setDownloadedLessons(downloadedLessons + 1);
            Alert.alert('Success', 'Lesson downloaded for offline use');
          }
        }
      ]
    );
  };

  const handleRemoveLesson = () => {
    Alert.alert(
      'Remove Lesson',
      'Remove this lesson from offline storage?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          onPress: () => {
            if (downloadedLessons > 0) {
              setDownloadedLessons(downloadedLessons - 1);
              Alert.alert('Success', 'Lesson removed from offline storage');
            }
          }
        }
      ]
    );
  };

  const handleDownloadAll = () => {
    Alert.alert(
      'Download All',
      'Download all available lessons for offline use? This may take some time.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Download All', 
          onPress: () => {
            Alert.alert('Downloading', 'Download started in background');
          }
        }
      ]
    );
  };

  const handleClearOfflineData = () => {
    Alert.alert(
      'Clear Offline Data',
      'Remove all downloaded lessons from your device?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear', 
          style: 'destructive',
          onPress: () => {
            setDownloadedLessons(0);
            Alert.alert('Success', 'Offline data cleared');
          }
        }
      ]
    );
  };

  // Mock data for downloaded content
  const downloadedContent = [
    {
      id: '1',
      title: 'Basics 1: Greetings',
      course: 'Basics',
      size: '12 MB',
      date: '2023-05-15',
    },
    {
      id: '2',
      title: 'Food & Drink: Ordering',
      course: 'Food & Drink',
      size: '18 MB',
      date: '2023-05-18',
    },
    {
      id: '3',
      title: 'Travel: Directions',
      course: 'Travel',
      size: '15 MB',
      date: '2023-05-20',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Offline Mode</Text>
        <Text style={styles.subtitle}>Learn without an internet connection</Text>
      </View>

      {/* Offline mode toggle */}
      <View style={styles.toggleContainer}>
        <Text style={styles.toggleLabel}>Enable Offline Mode</Text>
        <Switch
          value={offlineModeEnabled}
          onValueChange={handleToggleOfflineMode}
        />
      </View>

      {/* Storage info */}
      <View style={styles.storageCard}>
        <Text style={styles.storageTitle}>Offline Storage</Text>
        <View style={styles.storageInfo}>
          <Text style={styles.storageText}>{downloadedLessons} lessons downloaded</Text>
          <Text style={styles.storageText}>{availableSpace} available</Text>
        </View>
        <View style={styles.storageBar}>
          <View 
            style={[
              styles.storageFill, 
              { width: `${(downloadedLessons / 50) * 100}%` }
            ]} 
          />
        </View>
      </View>

      {/* Download controls */}
      <View style={styles.controlsContainer}>
        <TouchableOpacity style={styles.controlButton} onPress={handleDownloadAll}>
          <Text style={styles.controlButtonText}>Download All</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton} onPress={handleClearOfflineData}>
          <Text style={styles.controlButtonText}>Clear Offline Data</Text>
        </TouchableOpacity>
      </View>

      {/* Downloaded content */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Downloaded Content</Text>
          <Text style={styles.sectionCount}>{downloadedLessons} items</Text>
        </View>
        
        {downloadedContent.map((item) => (
          <View key={item.id} style={styles.contentCard}>
            <View style={styles.contentInfo}>
              <Text style={styles.contentTitle}>{item.title}</Text>
              <Text style={styles.contentCourse}>{item.course}</Text>
              <Text style={styles.contentMeta}>
                {item.size} • Downloaded: {item.date}
              </Text>
            </View>
            <TouchableOpacity 
              style={styles.removeButton} 
              onPress={handleRemoveLesson}
            >
              <Text style={styles.removeButtonText}>Remove</Text>
            </TouchableOpacity>
          </View>
        ))}
        
        {downloadedLessons > downloadedContent.length && (
          <View style={styles.moreContent}>
            <Text style={styles.moreText}>
              + {downloadedLessons - downloadedContent.length} more lessons
            </Text>
          </View>
        )}
      </View>

      {/* Offline tips */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Offline Learning Tips</Text>
        <Text style={styles.tipText}>
          • Download lessons when you have a stable internet connection
        </Text>
        <Text style={styles.tipText}>
          • Offline mode works best with downloaded content
        </Text>
        <Text style={styles.tipText}>
          • Your progress will sync when you reconnect to the internet
        </Text>
        <Text style={styles.tipText}>
          • Manage storage by removing old lessons you've completed
        </Text>
      </View>

      {/* Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Offline Settings</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Auto-download on Wi-Fi</Text>
          <Switch value={true} onValueChange={() => {}} />
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Download over cellular</Text>
          <Switch value={false} onValueChange={() => {}} />
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Storage limit</Text>
          <Text style={styles.settingValue}>500 MB</Text>
        </View>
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
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  toggleLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  storageCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    margin: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  storageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  storageInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  storageText: {
    fontSize: 16,
    color: '#666',
  },
  storageBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
  },
  storageFill: {
    height: '100%',
    backgroundColor: '#4e65f0',
    borderRadius: 4,
  },
  controlsContainer: {
    flexDirection: 'row',
    padding: 20,
  },
  controlButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 15,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  controlButtonText: {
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  sectionCount: {
    fontSize: 16,
    color: '#666',
  },
  contentCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  contentInfo: {
    flex: 1,
  },
  contentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  contentCourse: {
    fontSize: 14,
    color: '#4e65f0',
    marginTop: 3,
  },
  contentMeta: {
    fontSize: 12,
    color: '#999',
    marginTop: 3,
  },
  removeButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  removeButtonText: {
    color: '#F44336',
    fontSize: 14,
    fontWeight: '600',
  },
  moreContent: {
    padding: 15,
    alignItems: 'center',
  },
  moreText: {
    fontSize: 14,
    color: '#666',
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    marginLeft: 10,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
});

export default OfflineModeScreen;
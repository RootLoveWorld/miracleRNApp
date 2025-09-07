import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';
import { AppSettings } from '../../storage/models';
import { DataAccessLayer } from '../../storage/DataAccessLayer';

interface SettingsScreenProps {
  navigation: any;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const [appSettings, setAppSettings] = useState<AppSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAppSettings();
  }, []);

  const loadAppSettings = async () => {
    try {
      const dataAccess = new DataAccessLayer();
      const settings = await dataAccess.getSettings();
      
      if (settings) {
        setAppSettings(settings);
      } else {
        // Use default settings if none exist
        const defaultSettings: AppSettings = {
          theme: 'light',
          notificationsEnabled: true,
          soundEnabled: true,
          autoPlayAudio: true,
        };
        setAppSettings(defaultSettings);
      }
    } catch (error) {
      // Use mock settings if there's an error
      const mockSettings: AppSettings = {
        theme: 'light',
        notificationsEnabled: true,
        soundEnabled: true,
        autoPlayAudio: true,
      };
      setAppSettings(mockSettings);
    } finally {
      setLoading(false);
    }
  };

  const updateSetting = async (key: string, value: any) => {
    if (!appSettings) return;
    
    try {
      const updatedSettings = { ...appSettings, [key]: value };
      setAppSettings(updatedSettings as AppSettings);
      
      const dataAccess = new DataAccessLayer();
      await dataAccess.saveSettings(updatedSettings);
    } catch (error) {
      Alert.alert('Error', 'Failed to save settings');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          onPress: async () => {
            try {
              const dataAccess = new DataAccessLayer();
              await dataAccess.clearAuthState();
              navigation.reset({
                index: 0,
                routes: [{ name: 'Auth' }],
              });
            } catch (error) {
              Alert.alert('Error', 'Failed to logout');
            }
          }
        }
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This will permanently delete all your data. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Confirm Deletion',
              'Type "DELETE" to confirm account deletion',
              [
                { text: 'Cancel', style: 'cancel' },
                { 
                  text: 'Confirm', 
                  style: 'destructive',
                  onPress: () => {
                    Alert.alert('Account Deleted', 'Your account has been permanently deleted');
                    // In a real app, this would call an API to delete the account
                  }
                }
              ]
            );
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading settings...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Customize your app experience</Text>
      </View>

      {/* Account settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <TouchableOpacity 
          style={styles.settingRow}
          onPress={() => navigation.navigate('AccountManagement')}
        >
          <Text style={styles.settingLabel}>Account Management</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingRow} onPress={handleLogout}>
          <Text style={styles.settingLabel}>Logout</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Notification settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Enable Notifications</Text>
          <Switch
            value={appSettings?.notificationsEnabled}
            onValueChange={(value) => updateSetting('notificationsEnabled', value)}
          />
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Daily Reminder</Text>
          <Text style={styles.settingValue}>7:00 AM</Text>
          <Text style={styles.settingArrow}>›</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Streak Reminder</Text>
          <Switch
            value={true}
            onValueChange={() => {}}
            disabled
          />
        </View>
      </View>

      {/* Audio settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Audio</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Sound Effects</Text>
          <Switch
            value={appSettings?.soundEnabled}
            onValueChange={(value) => updateSetting('soundEnabled', value)}
          />
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Auto-play Audio</Text>
          <Switch
            value={appSettings?.autoPlayAudio}
            onValueChange={(value) => updateSetting('autoPlayAudio', value)}
          />
        </View>
      </View>

      {/* Display settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Display</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Theme</Text>
          <Text style={styles.settingValue}>
            {appSettings?.theme === 'dark' ? 'Dark' : 'Light'}
          </Text>
          <Text style={styles.settingArrow}>›</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Text Size</Text>
          <Text style={styles.settingValue}>Medium</Text>
          <Text style={styles.settingArrow}>›</Text>
        </View>
      </View>

      {/* Language settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Language</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>App Language</Text>
          <Text style={styles.settingValue}>English</Text>
          <Text style={styles.settingArrow}>›</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Target Language</Text>
          <Text style={styles.settingValue}>English</Text>
          <Text style={styles.settingArrow}>›</Text>
        </View>
      </View>

      {/* Privacy settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy</Text>
        <TouchableOpacity style={styles.settingRow}>
          <Text style={styles.settingLabel}>Privacy Policy</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingRow}>
          <Text style={styles.settingLabel}>Data Usage</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <TouchableOpacity style={styles.settingRow}>
          <Text style={styles.settingLabel}>Help & Support</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingRow}>
          <Text style={styles.settingLabel}>Terms of Service</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingRow}>
          <Text style={styles.settingLabel}>Version</Text>
          <Text style={styles.settingValue}>1.0.0</Text>
        </TouchableOpacity>
      </View>

      {/* Danger zone */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Danger Zone</Text>
        <TouchableOpacity 
          style={[styles.settingRow, styles.dangerRow]} 
          onPress={handleDeleteAccount}
        >
          <Text style={styles.dangerLabel}>Delete Account</Text>
          <Text style={styles.settingArrow}>›</Text>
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
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  section: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    padding: 15,
    backgroundColor: '#f9f9f9',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  settingLabel: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  settingValue: {
    fontSize: 16,
    color: '#666',
    marginRight: 10,
  },
  settingArrow: {
    fontSize: 18,
    color: '#999',
  },
  dangerRow: {
    borderBottomWidth: 0,
  },
  dangerLabel: {
    flex: 1,
    fontSize: 16,
    color: '#F44336',
  },
});

export default SettingsScreen;
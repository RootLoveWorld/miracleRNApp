import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { UserProfile, UserPermissions } from '../../storage/models';
import { DataAccessLayer } from '../../storage/DataAccessLayer';

interface AccountManagementScreenProps {
  navigation: any;
}

const AccountManagementScreen: React.FC<AccountManagementScreenProps> = ({ navigation }) => {
  const [userProfile, setUserProfile] = useState<Partial<UserProfile>>({
    displayName: 'Language Learner',
    email: 'learner@example.com',
  });
  
  const [userPermissions, setUserPermissions] = useState<UserPermissions | null>(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSaveProfile = async () => {
    try {
      // In a real app, this would save to the backend
      Alert.alert('Success', 'Profile updated successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile');
    }
  };

  const handleChangePassword = async () => {
    if (!newPassword || !currentPassword) {
      Alert.alert('Error', 'Please fill in all password fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    try {
      // In a real app, this would call an API to change the password
      Alert.alert(
        'Success', 
        'Password changed successfully',
        [
          { text: 'OK', onPress: () => {
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
          }}
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to change password');
    }
  };

  const handleUpdateEmail = async () => {
    if (!userProfile.email) {
      Alert.alert('Error', 'Please enter a valid email');
      return;
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userProfile.email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    try {
      // In a real app, this would call an API to update the email
      Alert.alert('Success', 'Email updated successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to update email');
    }
  };

  const handleSubscriptionManagement = () => {
    Alert.alert(
      'Subscription Management',
      'Manage your subscription plan',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Manage', onPress: () => navigation.navigate('SubscriptionPlans') }
      ]
    );
  };

  const handleDataExport = () => {
    Alert.alert(
      'Export Data',
      'Export all your learning data as a JSON file?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Export', onPress: () => Alert.alert('Success', 'Data export started') }
      ]
    );
  };

  const handleDataDeletion = () => {
    Alert.alert(
      'Delete Data',
      'This will delete all your learning progress. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive' }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Account Management</Text>
        <Text style={styles.subtitle}>Manage your account settings</Text>
      </View>

      {/* Profile information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile Information</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Display Name</Text>
          <TextInput
            style={styles.input}
            value={userProfile.displayName}
            onChangeText={(text) => setUserProfile({...userProfile, displayName: text})}
            placeholder="Enter your name"
          />
        </View>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Email</Text>
          <TextInput
            style={styles.input}
            value={userProfile.email}
            onChangeText={(text) => setUserProfile({...userProfile, email: text})}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>
        
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </View>

      {/* Password management */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Password</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Current Password</Text>
          <TextInput
            style={styles.input}
            value={currentPassword}
            onChangeText={setCurrentPassword}
            placeholder="Enter current password"
            secureTextEntry
          />
        </View>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>New Password</Text>
          <TextInput
            style={styles.input}
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="Enter new password"
            secureTextEntry
          />
        </View>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Confirm New Password</Text>
          <TextInput
            style={styles.input}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Confirm new password"
            secureTextEntry
          />
        </View>
        
        <TouchableOpacity style={styles.saveButton} onPress={handleChangePassword}>
          <Text style={styles.saveButtonText}>Change Password</Text>
        </TouchableOpacity>
      </View>

      {/* Subscription */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Subscription</Text>
        <View style={styles.subscriptionInfo}>
          <Text style={styles.subscriptionLabel}>Current Plan</Text>
          <Text style={styles.subscriptionValue}>Free Account</Text>
        </View>
        <TouchableOpacity 
          style={styles.subscriptionButton} 
          onPress={handleSubscriptionManagement}
        >
          <Text style={styles.subscriptionButtonText}>Manage Subscription</Text>
        </TouchableOpacity>
      </View>

      {/* Data management */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Management</Text>
        <TouchableOpacity style={styles.dataButton} onPress={handleDataExport}>
          <Text style={styles.dataButtonText}>Export Learning Data</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.dataButton} onPress={handleDataDeletion}>
          <Text style={styles.dataButtonText}>Delete Learning Data</Text>
        </TouchableOpacity>
      </View>

      {/* Connected accounts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Connected Accounts</Text>
        <View style={styles.accountRow}>
          <Text style={styles.accountLabel}>Google</Text>
          <Text style={styles.accountStatus}>Not connected</Text>
          <TouchableOpacity style={styles.connectButton}>
            <Text style={styles.connectButtonText}>Connect</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.accountRow}>
          <Text style={styles.accountLabel}>Facebook</Text>
          <Text style={styles.accountStatus}>Not connected</Text>
          <TouchableOpacity style={styles.connectButton}>
            <Text style={styles.connectButtonText}>Connect</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.accountRow}>
          <Text style={styles.accountLabel}>Apple</Text>
          <Text style={styles.accountStatus}>Not connected</Text>
          <TouchableOpacity style={styles.connectButton}>
            <Text style={styles.connectButtonText}>Connect</Text>
          </TouchableOpacity>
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
  inputGroup: {
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  saveButton: {
    backgroundColor: '#4e65f0',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  subscriptionInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  subscriptionLabel: {
    fontSize: 16,
    color: '#666',
  },
  subscriptionValue: {
    fontSize: 16,
    color: '#4e65f0',
    fontWeight: '600',
  },
  subscriptionButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 15,
  },
  subscriptionButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
  dataButton: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginBottom: 10,
  },
  dataButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  accountLabel: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  accountStatus: {
    fontSize: 14,
    color: '#999',
    marginRight: 10,
  },
  connectButton: {
    backgroundColor: '#4e65f0',
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 15,
  },
  connectButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default AccountManagementScreen;
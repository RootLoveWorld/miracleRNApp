import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
} from 'react-native';
import { UserProfile, UserPermissions } from '../../storage/models';
import { useDataAccess } from '../../hooks/useDataAccess';

interface UserProfileScreenProps {
  navigation: any;
}

const UserProfileScreen: React.FC<UserProfileScreenProps> = ({ navigation }) => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [userPermissions, setUserPermissions] = useState<UserPermissions | null>(null);
  const [loading, setLoading] = useState(true);
  const { getUserProfile, getUserPermissions, isLoading, error } = useDataAccess();

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const profile = await getUserProfile();
      const permissions = await getUserPermissions();
      
      setUserProfile(profile);
      setUserPermissions(permissions);
    } catch (error) {
      // Use mock data if there's an error
      const mockProfile: UserProfile = {
        userId: 'user-123',
        username: 'learner',
        email: 'learner@example.com',
        displayName: 'Language Learner',
        avatarUrl: '',
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        learningLevel: 'A2',
        targetLanguage: 'en',
        learningGoals: ['career'],
        dailyGoalMinutes: 15,
        streakCount: 7,
        totalXP: 450,
      };
      
      const mockPermissions: UserPermissions = {
        userId: 'user-123',
        roles: ['user'],
        permissions: ['access_basic_content'],
        subscriptionStatus: 'free',
        subscriptionExpiry: '',
      };
      
      setUserProfile(mockProfile);
      setUserPermissions(mockPermissions);
    } finally {
      setLoading(false);
    }
  };

  const handleEditProfile = () => {
    navigation.navigate('AccountManagement');
  };

  const handleChangeAvatar = () => {
    Alert.alert('Change Avatar', 'This feature would allow you to change your profile picture');
  };

  const getSubscriptionStatus = () => {
    if (!userPermissions) return 'Unknown';
    
    switch (userPermissions.subscriptionStatus) {
      case 'free': return 'Free Account';
      case 'premium': return 'Premium Account';
      case 'trial': return 'Trial Account';
      default: return 'Unknown';
    }
  };

  const getSubscriptionColor = () => {
    if (!userPermissions) return '#999';
    
    switch (userPermissions.subscriptionStatus) {
      case 'free': return '#4e65f0';
      case 'premium': return '#FFC107';
      case 'trial': return '#8BC34A';
      default: return '#999';
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading profile...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Profile header */}
      <View style={styles.profileHeader}>
        <TouchableOpacity onPress={handleChangeAvatar}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarPlaceholder}>👤</Text>
          </View>
        </TouchableOpacity>
        <Text style={styles.displayName}>{userProfile?.displayName || 'User'}</Text>
        <Text style={styles.username}>@{userProfile?.username || 'username'}</Text>
        
        <View style={[styles.subscriptionBadge, { backgroundColor: getSubscriptionColor() }]}>
          <Text style={styles.subscriptionText}>{getSubscriptionStatus()}</Text>
        </View>
      </View>

      {/* Stats overview */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{userProfile?.streakCount || 0}</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>{userProfile?.totalXP || 0}</Text>
          <Text style={styles.statLabel}>Total XP</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>{userProfile?.learningLevel || 'A1'}</Text>
          <Text style={styles.statLabel}>Level</Text>
        </View>
      </View>

      {/* Profile details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile Details</Text>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Email</Text>
          <Text style={styles.detailValue}>{userProfile?.email || 'Not set'}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Member Since</Text>
          <Text style={styles.detailValue}>
            {userProfile?.createdAt 
              ? new Date(userProfile.createdAt).toLocaleDateString() 
              : 'Unknown'}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Target Language</Text>
          <Text style={styles.detailValue}>
            {userProfile?.targetLanguage === 'en' ? 'English' : userProfile?.targetLanguage || 'Not set'}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Learning Goals</Text>
          <Text style={styles.detailValue}>
            {userProfile?.learningGoals?.join(', ') || 'Not set'}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Daily Goal</Text>
          <Text style={styles.detailValue}>
            {userProfile?.dailyGoalMinutes || 0} minutes
          </Text>
        </View>
      </View>

      {/* Learning progress */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Learning Progress</Text>
        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>Words Learned</Text>
          <Text style={styles.progressValue}>124</Text>
        </View>
        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>Lessons Completed</Text>
          <Text style={styles.progressValue}>28</Text>
        </View>
        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>Grammar Topics</Text>
          <Text style={styles.progressValue}>3/12</Text>
        </View>
      </View>

      {/* Action buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={handleEditProfile}>
          <Text style={styles.actionButtonText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={() => navigation.navigate('Settings')}
        >
          <Text style={styles.actionButtonText}>Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={() => navigation.navigate('Achievements')}
        >
          <Text style={styles.actionButtonText}>View Achievements</Text>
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
  profileHeader: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarPlaceholder: {
    fontSize: 40,
  },
  displayName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  username: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
  },
  subscriptionBadge: {
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
  },
  subscriptionText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    width: '30%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4e65f0',
  },
  statLabel: {
    fontSize: 14,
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
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  detailLabel: {
    fontSize: 16,
    color: '#666',
  },
  detailValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  progressLabel: {
    fontSize: 16,
    color: '#666',
  },
  progressValue: {
    fontSize: 16,
    color: '#4e65f0',
    fontWeight: '600',
  },
  actionsContainer: {
    padding: 20,
  },
  actionButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  actionButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default UserProfileScreen;
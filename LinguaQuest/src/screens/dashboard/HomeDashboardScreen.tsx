import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { UserProfile } from '../../storage/models';
import { useDataAccess } from '../../hooks/useDataAccess';
import NavigationMenu from './NavigationMenu';

interface HomeDashboardScreenProps {
  navigation: any;
}

const HomeDashboardScreen: React.FC<HomeDashboardScreenProps> = ({ navigation }) => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const { getUserProfile, isLoading, error } = useDataAccess();

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const profile = await getUserProfile();
      setUserProfile(profile);
    } catch (error) {
      Alert.alert('Error', 'Failed to load user profile');
    } finally {
      setLoading(false);
    }
  };

  const handleStreakPress = () => {
    Alert.alert('Streak Info', 'Your learning streak shows how many days in a row you\'ve practiced!');
  };

  const handleXPInfoPress = () => {
    Alert.alert('XP Info', 'Experience Points (XP) are earned by completing lessons and exercises.');
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header with greeting */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {userProfile?.displayName || 'Learner'}!</Text>
        <Text style={styles.date}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>
      </View>

      {/* Stats cards */}
      <View style={styles.statsContainer}>
        <TouchableOpacity style={styles.statCard} onPress={handleStreakPress}>
          <Text style={styles.statValue}>{userProfile?.streakCount || 0}</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.statCard} onPress={handleXPInfoPress}>
          <Text style={styles.statValue}>{userProfile?.totalXP || 0}</Text>
          <Text style={styles.statLabel}>XP</Text>
        </TouchableOpacity>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>{userProfile?.learningLevel || 'A1'}</Text>
          <Text style={styles.statLabel}>Level</Text>
        </View>
      </View>

      {/* Daily goal progress */}
      <View style={styles.goalContainer}>
        <View style={styles.goalHeader}>
          <Text style={styles.goalTitle}>Daily Goal</Text>
          <Text style={styles.goalMinutes}>{userProfile?.dailyGoalMinutes || 10} min</Text>
        </View>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { 
                width: userProfile?.dailyGoalMinutes ? 
                  `${Math.min(100, (30 / userProfile.dailyGoalMinutes) * 100)}%` : '30%' 
              }
            ]} 
          />
        </View>
        <Text style={styles.progressText}>30 min completed today</Text>
      </View>

      {/* Quick actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Continue Learning</Text>
        <TouchableOpacity 
          style={styles.lessonButton} 
          onPress={() => navigation.navigate('Courses')}
        >
          <Text style={styles.lessonButtonText}>Resume Last Lesson</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.practiceButton} 
          onPress={() => navigation.navigate('Vocabulary')}
        >
          <Text style={styles.practiceButtonText}>Practice Vocabulary</Text>
        </TouchableOpacity>
      </View>

      {/* Daily challenge */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Daily Challenge</Text>
        <View style={styles.challengeCard}>
          <Text style={styles.challengeText}>Learn 5 new words today</Text>
          <TouchableOpacity 
            style={styles.challengeButton} 
            onPress={() => navigation.navigate('Vocabulary')}
          >
            <Text style={styles.challengeButtonText}>Start</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Achievements preview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Achievements</Text>
        <View style={styles.achievementsContainer}>
          <View style={[styles.achievementBadge, styles.achievementLocked]}>
            <Text style={styles.achievementText}>7-Day Streak</Text>
          </View>
          <View style={styles.achievementBadge}>
            <Text style={styles.achievementText}>First Lesson</Text>
          </View>
          <View style={[styles.achievementBadge, styles.achievementLocked]}>
            <Text style={styles.achievementText}>Vocabulary Master</Text>
          </View>
        </View>
      </View>
    </ScrollView>
    <NavigationMenu navigation={navigation} activeTab="home" />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#4e65f0',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  date: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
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
    color: '#333',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  goalContainer: {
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
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  goalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  goalMinutes: {
    fontSize: 16,
    color: '#666',
  },
  progressBar: {
    height: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4e65f0',
    borderRadius: 5,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'right',
  },
  section: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  lessonButton: {
    backgroundColor: '#4e65f0',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  lessonButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  practiceButton: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  practiceButtonText: {
    color: '#333',
    fontSize: 18,
    fontWeight: 'bold',
  },
  challengeCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  challengeText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  challengeButton: {
    backgroundColor: '#4e65f0',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  challengeButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  achievementsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  achievementBadge: {
    backgroundColor: '#4e65f0',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  achievementLocked: {
    backgroundColor: '#e0e0e0',
  },
  achievementText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default HomeDashboardScreen;
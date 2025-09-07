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
import { DataAccessLayer } from '../../storage/DataAccessLayer';

interface ProgressDashboardScreenProps {
  navigation: any;
}

const ProgressDashboardScreen: React.FC<ProgressDashboardScreenProps> = ({ navigation }) => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const dataAccess = new DataAccessLayer();
      const profile = await dataAccess.getUserProfile();
      setUserProfile(profile);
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
      setUserProfile(mockProfile);
    } finally {
      setLoading(false);
    }
  };

  // Mock data for charts
  const weeklyActivity = [
    { day: 'Mon', minutes: 15 },
    { day: 'Tue', minutes: 20 },
    { day: 'Wed', minutes: 10 },
    { day: 'Thu', minutes: 25 },
    { day: 'Fri', minutes: 15 },
    { day: 'Sat', minutes: 30 },
    { day: 'Sun', minutes: 20 },
  ];

  const skillProgress = [
    { skill: 'Vocabulary', progress: 75 },
    { skill: 'Grammar', progress: 60 },
    { skill: 'Listening', progress: 45 },
    { skill: 'Speaking', progress: 30 },
    { skill: 'Reading', progress: 55 },
    { skill: 'Writing', progress: 25 },
  ];

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading progress data...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Your Progress</Text>
        <Text style={styles.subtitle}>Track your learning journey</Text>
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

      {/* Weekly activity chart */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Weekly Activity</Text>
        <View style={styles.chartContainer}>
          {weeklyActivity.map((day, index) => (
            <View key={index} style={styles.chartColumn}>
              <Text style={styles.chartValue}>{day.minutes}</Text>
              <View style={styles.chartBarContainer}>
                <View 
                  style={[
                    styles.chartBar, 
                    { height: `${(day.minutes / 30) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.chartLabel}>{day.day}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Skill progress */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Skill Progress</Text>
        {skillProgress.map((skill, index) => (
          <View key={index} style={styles.skillRow}>
            <Text style={styles.skillName}>{skill.skill}</Text>
            <View style={styles.skillProgressContainer}>
              <View style={styles.skillProgressBar}>
                <View 
                  style={[
                    styles.skillProgressFill, 
                    { width: `${skill.progress}%` }
                  ]} 
                />
              </View>
              <Text style={styles.skillProgressText}>{skill.progress}%</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Time spent */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Time Spent Learning</Text>
        <View style={styles.timeContainer}>
          <View style={styles.timeCard}>
            <Text style={styles.timeValue}>12h 30m</Text>
            <Text style={styles.timeLabel}>This Week</Text>
          </View>
          <View style={styles.timeCard}>
            <Text style={styles.timeValue}>45h 15m</Text>
            <Text style={styles.timeLabel}>This Month</Text>
          </View>
          <View style={styles.timeCard}>
            <Text style={styles.timeValue}>120h 45m</Text>
            <Text style={styles.timeLabel}>Total</Text>
          </View>
        </View>
      </View>

      {/* Accuracy */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Accuracy</Text>
        <View style={styles.accuracyContainer}>
          <View style={styles.accuracyCircle}>
            <Text style={styles.accuracyValue}>82%</Text>
            <Text style={styles.accuracyLabel}>Overall</Text>
          </View>
          <View style={styles.accuracyDetails}>
            <View style={styles.accuracyRow}>
              <Text style={styles.accuracyType}>Vocabulary</Text>
              <Text style={styles.accuracyPercent}>85%</Text>
            </View>
            <View style={styles.accuracyRow}>
              <Text style={styles.accuracyType}>Grammar</Text>
              <Text style={styles.accuracyPercent}>78%</Text>
            </View>
            <View style={styles.accuracyRow}>
              <Text style={styles.accuracyType}>Exercises</Text>
              <Text style={styles.accuracyPercent}>80%</Text>
            </View>
          </View>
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
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 150,
  },
  chartColumn: {
    alignItems: 'center',
    flex: 1,
  },
  chartValue: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  chartBarContainer: {
    height: 100,
    justifyContent: 'flex-end',
    width: 30,
  },
  chartBar: {
    backgroundColor: '#4e65f0',
    width: '100%',
  },
  chartLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  skillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  skillName: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  skillProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 2,
  },
  skillProgressBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginRight: 10,
  },
  skillProgressFill: {
    height: '100%',
    backgroundColor: '#4e65f0',
    borderRadius: 4,
  },
  skillProgressText: {
    fontSize: 14,
    color: '#666',
    minWidth: 35,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  timeValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  timeLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  accuracyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accuracyCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#e3f2fd',
    marginRight: 20,
  },
  accuracyValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4e65f0',
  },
  accuracyLabel: {
    fontSize: 14,
    color: '#666',
  },
  accuracyDetails: {
    flex: 1,
  },
  accuracyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  accuracyType: {
    fontSize: 16,
    color: '#333',
  },
  accuracyPercent: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4e65f0',
  },
});

export default ProgressDashboardScreen;
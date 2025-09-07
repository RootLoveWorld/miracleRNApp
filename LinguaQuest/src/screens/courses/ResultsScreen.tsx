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

interface ResultsScreenProps {
  navigation: any;
  route: any;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ navigation, route }) => {
  const { score, total, courseId } = route.params || {};
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [xpEarned, setXpEarned] = useState(0);

  useEffect(() => {
    loadUserProfile();
    calculateXpEarned();
  }, []);

  const loadUserProfile = async () => {
    try {
      const dataAccess = new DataAccessLayer();
      const profile = await dataAccess.getUserProfile();
      setUserProfile(profile);
    } catch (error) {
      Alert.alert('Error', 'Failed to load user profile');
    }
  };

  const calculateXpEarned = () => {
    // Simple XP calculation: 10 XP per correct answer
    const earned = score * 10;
    setXpEarned(earned);
  };

  const handleContinue = async () => {
    try {
      // Update user profile with new XP and streak
      if (userProfile) {
        const dataAccess = new DataAccessLayer();
        const updatedProfile: Partial<UserProfile> = {
          totalXP: userProfile.totalXP + xpEarned,
          streakCount: userProfile.streakCount + 1,
          lastUpdated: new Date().toISOString(),
        };
        
        await dataAccess.updateUserProfile(updatedProfile);
      }
      
      // Navigate back to course selection
      navigation.navigate('Courses');
    } catch (error) {
      Alert.alert('Error', 'Failed to save results. Please try again.');
    }
  };

  const handlePracticeAgain = () => {
    // Restart the lesson
    navigation.navigate('Lesson', { courseId });
  };

  const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Lesson Complete!</Text>
        
        {/* Performance summary */}
        <View style={styles.summaryCard}>
          <View style={styles.scoreContainer}>
            <Text style={styles.scoreText}>{score}/{total}</Text>
            <Text style={styles.scoreLabel}>Correct</Text>
          </View>
          
          <View style={styles.accuracyContainer}>
            <Text style={styles.accuracyText}>{accuracy}%</Text>
            <Text style={styles.accuracyLabel}>Accuracy</Text>
          </View>
          
          <View style={styles.xpContainer}>
            <Text style={styles.xpText}>+{xpEarned}</Text>
            <Text style={styles.xpLabel}>XP Earned</Text>
          </View>
        </View>
        
        {/* Streak info */}
        <View style={styles.streakContainer}>
          <Text style={styles.streakText}>🔥 {userProfile?.streakCount ? userProfile.streakCount + 1 : 1} day streak!</Text>
        </View>
        
        {/* Next lesson recommendation */}
        <View style={styles.recommendationContainer}>
          <Text style={styles.recommendationTitle}>Next Recommendation</Text>
          <View style={styles.recommendationCard}>
            <Text style={styles.recommendationText}>Basics 2: Everyday Activities</Text>
            <Text style={styles.recommendationDescription}>Continue building your foundation</Text>
          </View>
        </View>
        
        {/* Action buttons */}
        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.practiceAgainButton} onPress={handlePracticeAgain}>
          <Text style={styles.practiceAgainButtonText}>Practice Again</Text>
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
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  summaryCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scoreContainer: {
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4e65f0',
  },
  scoreLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  accuracyContainer: {
    alignItems: 'center',
  },
  accuracyText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: accuracy >= 80 ? '#4CAF50' : accuracy >= 60 ? '#FFC107' : '#F44336',
  },
  accuracyLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  xpContainer: {
    alignItems: 'center',
  },
  xpText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF9800',
  },
  xpLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  streakContainer: {
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginBottom: 20,
  },
  streakText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FF9800',
  },
  recommendationContainer: {
    marginBottom: 30,
  },
  recommendationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  recommendationCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#4e65f0',
  },
  recommendationText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  recommendationDescription: {
    fontSize: 14,
    color: '#666',
  },
  continueButton: {
    backgroundColor: '#4e65f0',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  continueButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  practiceAgainButton: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  practiceAgainButtonText: {
    color: '#333',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ResultsScreen;
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  TextInput,
} from 'react-native';
import { UserProfile } from '../../storage/models';
import { DataAccessLayer } from '../../storage/DataAccessLayer';
import { AppSettings } from '../../storage/models';

interface LearningGoalsScreenProps {
  navigation: any;
}

const LearningGoalsScreen: React.FC<LearningGoalsScreenProps> = ({ navigation }) => {
  const [dailyGoal, setDailyGoal] = useState<number>(10);
  const [selectedMotivation, setSelectedMotivation] = useState<string>('');
  const [customGoal, setCustomGoal] = useState<string>('');
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);

  const motivations = [
    { id: 'career', label: 'Career advancement' },
    { id: 'travel', label: 'Travel' },
    { id: 'education', label: 'Education' },
    { id: 'personal', label: 'Personal interest' },
    { id: 'other', label: 'Other' },
  ];

  const goalOptions = [
    { minutes: 5, label: '5 min/day' },
    { minutes: 10, label: '10 min/day' },
    { minutes: 15, label: '15 min/day' },
    { minutes: 20, label: '20 min/day' },
  ];

  const handleCompleteSetup = async () => {
    if (!selectedMotivation) {
      Alert.alert('Please select your motivation');
      return;
    }

    try {
      const dataAccess = new DataAccessLayer();
      const existingProfile = await dataAccess.getUserProfile();
      
      if (existingProfile) {
        const updatedProfile: Partial<UserProfile> = {
          learningGoals: [selectedMotivation],
          dailyGoalMinutes: dailyGoal,
          lastUpdated: new Date().toISOString(),
        };
        
        await dataAccess.updateUserProfile(updatedProfile);
      }
      
      // Save app settings
      const appSettings: AppSettings = {
        theme: 'light',
        notificationsEnabled,
        soundEnabled: true,
        autoPlayAudio: true,
      };
      
      await dataAccess.saveSettings(appSettings);
      
      // Navigate to main app
      navigation.replace('MainApp');
    } catch (error) {
      Alert.alert('Error', 'Failed to complete setup. Please try again.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Set Your Learning Goals</Text>
      <Text style={styles.subtitle}>Personalize your learning experience</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Daily Goal</Text>
        <Text style={styles.sectionSubtitle}>How much time can you commit each day?</Text>
        
        <View style={styles.goalOptionsContainer}>
          {goalOptions.map((option) => (
            <TouchableOpacity
              key={option.minutes}
              style={[
                styles.goalButton,
                dailyGoal === option.minutes && styles.selectedGoalButton,
              ]}
              onPress={() => setDailyGoal(option.minutes)}
            >
              <Text
                style={[
                  styles.goalText,
                  dailyGoal === option.minutes && styles.selectedGoalText,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <View style={styles.customGoalContainer}>
          <Text style={styles.customGoalLabel}>Custom:</Text>
          <TextInput
            style={styles.customGoalInput}
            value={dailyGoal.toString()}
            onChangeText={(text) => setDailyGoal(parseInt(text) || 0)}
            keyboardType="numeric"
          />
          <Text style={styles.minutesLabel}>minutes/day</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>What's your motivation?</Text>
        <Text style={styles.sectionSubtitle}>Why are you learning English?</Text>
        
        <View style={styles.motivationsContainer}>
          {motivations.map((motivation) => (
            <TouchableOpacity
              key={motivation.id}
              style={[
                styles.motivationButton,
                selectedMotivation === motivation.id && styles.selectedMotivationButton,
              ]}
              onPress={() => setSelectedMotivation(motivation.id)}
            >
              <Text
                style={[
                  styles.motivationText,
                  selectedMotivation === motivation.id && styles.selectedMotivationText,
                ]}
              >
                {motivation.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        
        {selectedMotivation === 'other' && (
          <TextInput
            style={styles.customMotivationInput}
            placeholder="Please specify..."
            value={customGoal}
            onChangeText={setCustomGoal}
          />
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <Text style={styles.sectionSubtitle}>Stay motivated with reminders</Text>
        
        <View style={styles.notificationOption}>
          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => setNotificationsEnabled(!notificationsEnabled)}
          >
            <View style={[styles.checkboxInner, notificationsEnabled && styles.checkboxChecked]} />
          </TouchableOpacity>
          <Text style={styles.checkboxLabel}>Send me daily reminders</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.completeButton} 
        onPress={handleCompleteSetup}
      >
        <Text style={styles.completeButtonText}>Complete Setup</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 20,
    color: '#666',
  },
  goalOptionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  goalButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 12,
    margin: 5,
    minWidth: 80,
    alignItems: 'center',
  },
  selectedGoalButton: {
    backgroundColor: '#4e65f0',
  },
  goalText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
  selectedGoalText: {
    color: 'white',
  },
  customGoalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  customGoalLabel: {
    fontSize: 16,
    marginRight: 10,
    color: '#333',
  },
  customGoalInput: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 10,
    width: 60,
    textAlign: 'center',
    fontSize: 16,
  },
  minutesLabel: {
    fontSize: 16,
    marginLeft: 10,
    color: '#333',
  },
  motivationsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  motivationButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
    margin: 5,
  },
  selectedMotivationButton: {
    backgroundColor: '#4e65f0',
  },
  motivationText: {
    color: '#333',
    fontSize: 14,
  },
  selectedMotivationText: {
    color: 'white',
  },
  customMotivationInput: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    fontSize: 16,
  },
  notificationOption: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxInner: {
    width: 12,
    height: 12,
    borderRadius: 2,
  },
  checkboxChecked: {
    backgroundColor: '#4e65f0',
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#333',
  },
  completeButton: {
    backgroundColor: '#4e65f0',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  completeButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default LearningGoalsScreen;
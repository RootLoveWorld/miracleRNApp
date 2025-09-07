import React, { useState } from 'react';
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

interface ProficiencyAssessmentScreenProps {
  navigation: any;
}

const ProficiencyAssessmentScreen: React.FC<ProficiencyAssessmentScreenProps> = ({ navigation }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{[key: number]: string}>({});
  
  const questions = [
    {
      id: 1,
      text: "How familiar are you with English?",
      options: [
        { value: "A1", label: "Beginner - I know very few words" },
        { value: "A2", label: "Elementary - I can understand basic phrases" },
        { value: "B1", label: "Intermediate - I can have simple conversations" },
        { value: "B2", label: "Upper Intermediate - I can express myself clearly" },
        { value: "C1", label: "Advanced - I can use complex grammar" },
        { value: "C2", label: "Proficient - I'm nearly fluent" },
      ]
    },
    {
      id: 2,
      text: "How often do you use English?",
      options: [
        { value: "never", label: "Never" },
        { value: "rarely", label: "Rarely" },
        { value: "sometimes", label: "Sometimes" },
        { value: "often", label: "Often" },
        { value: "daily", label: "Daily" },
      ]
    },
    {
      id: 3,
      text: "What's your main goal for learning English?",
      options: [
        { value: "career", label: "Career advancement" },
        { value: "travel", label: "Travel" },
        { value: "education", label: "Education" },
        { value: "personal", label: "Personal interest" },
        { value: "other", label: "Other" },
      ]
    }
  ];

  const handleAnswer = (value: string) => {
    setAnswers({
      ...answers,
      [currentQuestion]: value
    });
  };

  const handleNext = () => {
    if (!answers[currentQuestion]) {
      Alert.alert('Please select an answer');
      return;
    }
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      const dataAccess = new DataAccessLayer();
      const existingProfile = await dataAccess.getUserProfile();
      
      // Determine proficiency level based on answers
      // This is a simplified approach - in a real app, this would be more sophisticated
      const proficiencyLevel = answers[0] || 'A1';
      
      if (existingProfile) {
        const updatedProfile: Partial<UserProfile> = {
          learningLevel: proficiencyLevel as any,
          learningGoals: [answers[2] || 'personal'],
          lastUpdated: new Date().toISOString(),
        };
        
        await dataAccess.updateUserProfile(updatedProfile);
      }
      
      navigation.navigate('LearningGoals');
    } catch (error) {
      Alert.alert('Error', 'Failed to save proficiency assessment. Please try again.');
    }
  };

  const question = questions[currentQuestion];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          Question {currentQuestion + 1} of {questions.length}
        </Text>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${((currentQuestion + 1) / questions.length) * 100}%` }
            ]} 
          />
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{question.text}</Text>

        <View style={styles.optionsContainer}>
          {question.options.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.optionButton,
                answers[currentQuestion] === option.value && styles.selectedOption,
              ]}
              onPress={() => handleAnswer(option.value)}
            >
              <Text
                style={[
                  styles.optionText,
                  answers[currentQuestion] === option.value && styles.selectedOptionText,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.navigationContainer}>
          {currentQuestion > 0 && (
            <TouchableOpacity 
              style={styles.previousButton} 
              onPress={handlePrevious}
            >
              <Text style={styles.previousButtonText}>Previous</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity 
            style={styles.nextButton} 
            onPress={handleNext}
          >
            <Text style={styles.nextButtonText}>
              {currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
  },
  progressContainer: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  progressText: {
    textAlign: 'center',
    marginBottom: 10,
    color: '#666',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4e65f0',
    borderRadius: 3,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  optionsContainer: {
    marginBottom: 40,
  },
  optionButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  selectedOption: {
    backgroundColor: '#4e65f0',
    borderColor: '#4e65f0',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  selectedOptionText: {
    color: 'white',
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  previousButton: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  previousButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: '#4e65f0',
    padding: 15,
    borderRadius: 8,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  nextButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ProficiencyAssessmentScreen;
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

interface LessonScreenProps {
  navigation: any;
  route: any;
}

const LessonScreen: React.FC<LessonScreenProps> = ({ navigation, route }) => {
  const { courseId } = route.params || {};
  const [currentExercise, setCurrentExercise] = useState(0);
  const [score, setScore] = useState(0);
  
  // Mock exercises for demonstration
  const exercises = [
    {
      id: 1,
      type: 'multiple-choice',
      question: 'How do you say "Hello" in English?',
      options: ['Hola', 'Bonjour', 'Hello', 'Ciao'],
      correctAnswer: 2,
    },
    {
      id: 2,
      type: 'translation',
      question: 'Translate: "Mi nombre es Juan"',
      options: ['My name is John', 'I am Juan', 'His name is Juan', 'My name is Juan'],
      correctAnswer: 3,
    },
    {
      id: 3,
      type: 'fill-blank',
      question: 'Complete the sentence: "Good _____"',
      options: ['morning', 'evening', 'night', 'day'],
      correctAnswer: 0,
    },
  ];

  const currentExerciseData = exercises[currentExercise];

  const handleAnswerSelect = (selectedOption: number) => {
    // Check if answer is correct
    if (selectedOption === currentExerciseData.correctAnswer) {
      setScore(score + 1);
      Alert.alert('Correct!', 'Great job!', [{ text: 'Continue', onPress: handleNextExercise }]);
    } else {
      Alert.alert('Incorrect', 'Try again!', [{ text: 'OK' }]);
    }
  };

  const handleNextExercise = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(currentExercise + 1);
    } else {
      // Lesson completed
      navigation.navigate('Results', { 
        score, 
        total: exercises.length,
        courseId
      });
    }
  };

  const handleSkip = () => {
    Alert.alert(
      'Skip Exercise',
      'Are you sure you want to skip this exercise?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Skip', onPress: handleNextExercise }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Progress bar */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          Exercise {currentExercise + 1} of {exercises.length}
        </Text>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${((currentExercise + 1) / exercises.length) * 100}%` }
            ]} 
          />
        </View>
      </View>

      {/* Exercise content */}
      <ScrollView style={styles.content}>
        <Text style={styles.question}>{currentExerciseData.question}</Text>

        <View style={styles.optionsContainer}>
          {currentExerciseData.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.optionButton}
              onPress={() => handleAnswerSelect(index)}
            >
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Action buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipButtonText}>Skip</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.heartButton}>
          <Text style={styles.heartText}>❤️ 5</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  question: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  optionsContainer: {
    marginBottom: 20,
  },
  optionButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
  },
  optionText: {
    fontSize: 18,
    color: '#333',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  skipButton: {
    padding: 10,
  },
  skipButtonText: {
    color: '#666',
    fontSize: 16,
  },
  heartButton: {
    padding: 10,
  },
  heartText: {
    fontSize: 16,
  },
});

export default LessonScreen;
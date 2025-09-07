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

interface ExerciseScreenProps {
  navigation: any;
  route: any;
}

const ExerciseScreen: React.FC<ExerciseScreenProps> = ({ navigation, route }) => {
  const { exerciseType } = route.params || {};
  const [userAnswer, setUserAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);

  // Mock exercise data
  const exerciseData = {
    question: 'Translate: "Where is the bathroom?"',
    options: ['¿Dónde está el baño?', '¿Dónde está la cocina?', '¿Dónde está el dormitorio?', '¿Dónde está la sala de estar?'],
    correctAnswer: 0,
    hint: 'Think about the word for "bathroom" in Spanish',
  };

  const handleCheckAnswer = () => {
    if (!userAnswer.trim()) {
      Alert.alert('Please enter an answer');
      return;
    }

    // In a real app, we would check the answer against the correct one
    // For now, we'll just show a success message
    Alert.alert(
      'Great job!',
      'Your answer is correct!',
      [
        {
          text: 'Continue',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const handleSkip = () => {
    Alert.alert(
      'Skip Exercise',
      'Are you sure you want to skip this exercise?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Skip', 
          onPress: () => navigation.goBack() 
        }
      ]
    );
  };

  const renderExerciseByType = () => {
    switch (exerciseType) {
      case 'translation':
        return (
          <View style={styles.exerciseContainer}>
            <Text style={styles.question}>{exerciseData.question}</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your translation"
              value={userAnswer}
              onChangeText={setUserAnswer}
              multiline
            />
          </View>
        );
      
      case 'multiple-choice':
        return (
          <View style={styles.exerciseContainer}>
            <Text style={styles.question}>{exerciseData.question}</Text>
            {exerciseData.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={styles.optionButton}
                onPress={() => setUserAnswer(option)}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        );
      
      case 'fill-blank':
        return (
          <View style={styles.exerciseContainer}>
            <Text style={styles.question}>Complete the sentence:</Text>
            <View style={styles.sentenceContainer}>
              <Text style={styles.sentenceText}>Hello, my name</Text>
              <TextInput
                style={styles.blankInput}
                placeholder="___"
                value={userAnswer}
                onChangeText={setUserAnswer}
              />
              <Text style={styles.sentenceText}>John.</Text>
            </View>
          </View>
        );
      
      default:
        return (
          <View style={styles.exerciseContainer}>
            <Text style={styles.question}>{exerciseData.question}</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your answer"
              value={userAnswer}
              onChangeText={setUserAnswer}
            />
          </View>
        );
    }
  };

  return (
    <View style={styles.container}>
      {/* Header with progress */}
      <View style={styles.header}>
        <Text style={styles.progressText}>Exercise 1 of 5</Text>
        <View style={styles.heartsContainer}>
          <Text style={styles.heartsText}>❤️❤️❤️❤️❤️</Text>
        </View>
      </View>

      {/* Exercise content */}
      <ScrollView style={styles.content}>
        {renderExerciseByType()}

        {showHint && (
          <View style={styles.hintContainer}>
            <Text style={styles.hintText}>Hint: {exerciseData.hint}</Text>
          </View>
        )}
      </ScrollView>

      {/* Action buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={styles.hintButton} 
          onPress={() => setShowHint(!showHint)}
        >
          <Text style={styles.hintButtonText}>
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </Text>
        </TouchableOpacity>

        <View style={styles.mainActions}>
          <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <Text style={styles.skipButtonText}>Skip</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.checkButton} onPress={handleCheckAnswer}>
            <Text style={styles.checkButtonText}>Check</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  progressText: {
    color: '#666',
    fontSize: 16,
  },
  heartsContainer: {
    flexDirection: 'row',
  },
  heartsText: {
    fontSize: 16,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  exerciseContainer: {
    flex: 1,
  },
  question: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 15,
    fontSize: 18,
    textAlignVertical: 'top',
    minHeight: 100,
  },
  optionButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  optionText: {
    fontSize: 18,
    color: '#333',
  },
  sentenceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  sentenceText: {
    fontSize: 18,
    color: '#333',
    marginHorizontal: 5,
  },
  blankInput: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#4e65f0',
    borderRadius: 8,
    padding: 5,
    minWidth: 80,
    textAlign: 'center',
    fontSize: 18,
    marginHorizontal: 5,
  },
  hintContainer: {
    backgroundColor: '#e3f2fd',
    borderRadius: 12,
    padding: 15,
    marginTop: 20,
  },
  hintText: {
    color: '#1976d2',
    fontSize: 16,
  },
  actionsContainer: {
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  hintButton: {
    padding: 10,
    alignItems: 'flex-start',
  },
  hintButtonText: {
    color: '#4e65f0',
    fontSize: 16,
    fontWeight: '600',
  },
  mainActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  skipButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  skipButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  checkButton: {
    backgroundColor: '#4e65f0',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  checkButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ExerciseScreen;
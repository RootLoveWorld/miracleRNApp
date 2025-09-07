import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

interface GrammarLessonScreenProps {
  navigation: any;
  route: any;
}

const GrammarLessonScreen: React.FC<GrammarLessonScreenProps> = ({ navigation, route }) => {
  const { topicId } = route.params || {};
  const [currentSection, setCurrentSection] = useState(0);

  // Mock lesson data
  const lessonData = {
    title: 'Present Simple Tense',
    level: 'A1',
    description: 'Learn how to use the present simple tense for habits, routines, and general truths',
    sections: [
      {
        id: 1,
        title: 'Explanation',
        content: 'The present simple is used to talk about habits, routines, and general truths. It is the most basic tense in English.',
        examples: [
          'I work in a bank. (habit)',
          'The sun rises in the east. (general truth)',
          'She studies English every day. (routine)'
        ]
      },
      {
        id: 2,
        title: 'Form',
        content: 'For most verbs, add -s or -es to the base form for third person singular (he, she, it).',
        examples: [
          'I/You/We/They work',
          'He/She/It works',
          'I/You/We/They study',
          'He/She/It studies'
        ]
      },
      {
        id: 3,
        title: 'Practice',
        content: 'Test your understanding with these exercises.',
        exercise: {
          type: 'multiple-choice',
          question: 'Which sentence is correct?',
          options: [
            'She go to school every day.',
            'She goes to school every day.',
            'She going to school every day.',
            'She gone to school every day.'
          ],
          correctAnswer: 1
        }
      }
    ]
  };

  const currentSectionData = lessonData.sections[currentSection];

  const handleNextSection = () => {
    if (currentSection < lessonData.sections.length - 1) {
      setCurrentSection(currentSection + 1);
    } else {
      // Lesson completed
      Alert.alert(
        'Lesson Complete!',
        'Great job completing this grammar lesson!',
        [
          {
            text: 'Continue',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    }
  };

  const handleAnswerSelect = (selectedOption: number) => {
    if (currentSectionData.exercise) {
      if (selectedOption === currentSectionData.exercise.correctAnswer) {
        Alert.alert('Correct!', 'Well done!', [{ text: 'Continue', onPress: handleNextSection }]);
      } else {
        Alert.alert('Incorrect', 'Try again!', [{ text: 'OK' }]);
      }
    }
  };

  return (
    <View style={styles.container}>
      {/* Header with progress */}
      <View style={styles.header}>
        <Text style={styles.title}>{lessonData.title}</Text>
        <Text style={styles.level}>{lessonData.level}</Text>
      </View>

      {/* Progress indicator */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          Section {currentSection + 1} of {lessonData.sections.length}
        </Text>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${((currentSection + 1) / lessonData.sections.length) * 100}%` }
            ]} 
          />
        </View>
      </View>

      {/* Lesson content */}
      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>{currentSectionData.title}</Text>
        <Text style={styles.sectionContent}>{currentSectionData.content}</Text>

        {currentSectionData.examples && (
          <View style={styles.examplesContainer}>
            <Text style={styles.examplesTitle}>Examples:</Text>
            {currentSectionData.examples.map((example, index) => (
              <Text key={index} style={styles.exampleText}>• {example}</Text>
            ))}
          </View>
        )}

        {currentSectionData.exercise && (
          <View style={styles.exerciseContainer}>
            <Text style={styles.exerciseQuestion}>{currentSectionData.exercise.question}</Text>
            {currentSectionData.exercise.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={styles.optionButton}
                onPress={() => handleAnswerSelect(index)}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Navigation buttons */}
      <View style={styles.navigationContainer}>
        {currentSection > 0 && (
          <TouchableOpacity 
            style={styles.previousButton} 
            onPress={() => setCurrentSection(currentSection - 1)}
          >
            <Text style={styles.previousButtonText}>Previous</Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity 
          style={styles.nextButton} 
          onPress={handleNextSection}
        >
          <Text style={styles.nextButtonText}>
            {currentSection === lessonData.sections.length - 1 ? 'Finish' : 'Next'}
          </Text>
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
  header: {
    backgroundColor: 'white',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  level: {
    fontSize: 16,
    color: '#4e65f0',
    fontWeight: '600',
    marginTop: 5,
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
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  sectionContent: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 20,
  },
  examplesContainer: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  examplesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  exampleText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  exerciseContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  exerciseQuestion: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  optionButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  previousButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    paddingHorizontal: 20,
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
    paddingVertical: 12,
    paddingHorizontal: 20,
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

export default GrammarLessonScreen;
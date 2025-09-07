import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface QuizOption {
  id: string;
  text: string;
  isCorrect?: boolean;
}

interface QuizComponentProps {
  question: string;
  options: QuizOption[];
  onAnswer: (selectedOption: QuizOption, isCorrect: boolean) => void;
  explanation?: string;
}

const QuizComponent: React.FC<QuizComponentProps> = ({ 
  question, 
  options, 
  onAnswer,
  explanation
}) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const correctOption = options.find(option => option.isCorrect);
  
  const handleSelectOption = (optionId: string) => {
    if (!isSubmitted) {
      setSelectedOptionId(optionId);
    }
  };
  
  const handleSubmit = () => {
    if (selectedOptionId && !isSubmitted) {
      const selectedOption = options.find(option => option.id === selectedOptionId);
      if (selectedOption) {
        const isCorrect = selectedOption.isCorrect || false;
        onAnswer(selectedOption, isCorrect);
        setIsSubmitted(true);
        setShowExplanation(true);
      }
    }
  };
  
  const getOptionStyle = (optionId: string) => {
    if (!isSubmitted) {
      return selectedOptionId === optionId ? styles.selectedOption : styles.option;
    }
    
    // After submission, show correct/incorrect styling
    if (optionId === correctOption?.id) {
      return styles.correctOption;
    }
    
    if (optionId === selectedOptionId && selectedOptionId !== correctOption?.id) {
      return styles.incorrectOption;
    }
    
    return styles.option;
  };
  
  const getOptionTextStyle = (optionId: string) => {
    if (!isSubmitted) {
      return selectedOptionId === optionId ? styles.selectedOptionText : styles.optionText;
    }
    
    if (optionId === correctOption?.id) {
      return styles.correctOptionText;
    }
    
    if (optionId === selectedOptionId && selectedOptionId !== correctOption?.id) {
      return styles.incorrectOptionText;
    }
    
    return styles.optionText;
  };
  
  return (
    <View style={styles.container}>
      <Text style={styles.question}>{question}</Text>
      
      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={getOptionStyle(option.id)}
            onPress={() => handleSelectOption(option.id)}
            disabled={isSubmitted}
          >
            <Text style={getOptionTextStyle(option.id)}>{option.text}</Text>
          </TouchableOpacity>
        ))}
      </View>
      
      {!isSubmitted ? (
        <TouchableOpacity 
          style={[styles.submitButton, !selectedOptionId && styles.disabledButton]} 
          onPress={handleSubmit}
          disabled={!selectedOptionId}
        >
          <Text style={styles.submitButtonText}>Submit Answer</Text>
        </TouchableOpacity>
      ) : null}
      
      {showExplanation && explanation ? (
        <View style={styles.explanationContainer}>
          <Text style={styles.explanationTitle}>Explanation:</Text>
          <Text style={styles.explanationText}>{explanation}</Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginVertical: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  question: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
  },
  optionsContainer: {
    marginBottom: 20,
  },
  option: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 15,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  selectedOption: {
    backgroundColor: '#E3F2FD',
    borderColor: '#2196F3',
    borderWidth: 2,
  },
  correctOption: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
    borderWidth: 2,
  },
  incorrectOption: {
    backgroundColor: '#FFEBEE',
    borderColor: '#F44336',
    borderWidth: 2,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  selectedOptionText: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '500',
  },
  correctOptionText: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '500',
  },
  incorrectOptionText: {
    fontSize: 16,
    color: '#F44336',
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  disabledButton: {
    backgroundColor: '#BBDEFB',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  explanationContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2196F3',
    marginBottom: 5,
  },
  explanationText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
});

export default QuizComponent;
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { VocabularyItem } from '../../storage/models';
import { DataAccessLayer } from '../../storage/DataAccessLayer';

interface WordDetailScreenProps {
  navigation: any;
  route: any;
}

const WordDetailScreen: React.FC<WordDetailScreenProps> = ({ navigation, route }) => {
  const { wordId } = route.params || {};
  const [word, setWord] = useState<VocabularyItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWordDetail();
  }, []);

  const loadWordDetail = async () => {
    try {
      // In a real app, we would fetch the word by ID
      // For now, we'll use mock data
      const mockWord: VocabularyItem = {
        wordId: wordId || '1',
        word: 'Hello',
        language: 'en',
        translations: [
          {
            targetLanguage: 'es',
            meaning: 'Hola',
            examples: [
              'Hello, how are you? = Hola, ¿cómo estás?',
              'Hello, nice to meet you = Hola, mucho gusto'
            ]
          },
          {
            targetLanguage: 'fr',
            meaning: 'Bonjour',
            examples: [
              'Hello, good morning = Bonjour, bonne matinée'
            ]
          }
        ],
        partOfSpeech: 'interjection',
        pronunciation: 'həˈloʊ',
        difficulty: 1,
        memoryStrength: 0.8,
        lastReviewed: new Date().toISOString(),
        nextReview: new Date(Date.now() + 86400000).toISOString(),
        timesReviewed: 5,
        timesCorrect: 4
      };
      
      setWord(mockWord);
    } catch (error) {
      Alert.alert('Error', 'Failed to load word details');
    } finally {
      setLoading(false);
    }
  };

  const handlePracticeWord = () => {
    navigation.navigate('Exercise', { exerciseType: 'translation' });
  };

  const handleAddToList = () => {
    Alert.alert('Success', 'Word added to your personal list!');
  };

  const getDifficultyColor = (difficulty: number) => {
    switch (difficulty) {
      case 1: return '#4CAF50'; // Easy - Green
      case 2: return '#8BC34A'; // Medium - Light Green
      case 3: return '#FFC107'; // Hard - Yellow
      case 4: return '#FF9800'; // Very Hard - Orange
      case 5: return '#F44336'; // Expert - Red
      default: return '#9E9E9E'; // Unknown - Grey
    }
  };

  const getDifficultyLabel = (difficulty: number) => {
    switch (difficulty) {
      case 1: return 'Easy';
      case 2: return 'Medium';
      case 3: return 'Hard';
      case 4: return 'Very Hard';
      case 5: return 'Expert';
      default: return 'Unknown';
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading word details...</Text>
      </View>
    );
  }

  if (!word) {
    return (
      <View style={styles.container}>
        <Text>Word not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Word header */}
      <View style={styles.wordHeader}>
        <Text style={styles.wordText}>{word.word}</Text>
        <Text style={styles.pronunciationText}>/{word.pronunciation}/</Text>
      </View>

      {/* Part of speech */}
      <View style={styles.partOfSpeechContainer}>
        <Text style={styles.partOfSpeechText}>{word.partOfSpeech}</Text>
      </View>

      {/* Difficulty indicator */}
      <View style={styles.difficultyContainer}>
        <View style={styles.difficultyLabel}>
          <Text style={styles.difficultyLabelText}>Difficulty</Text>
        </View>
        <View style={styles.difficultyInfo}>
          <View style={[
            styles.difficultyIndicator,
            { backgroundColor: getDifficultyColor(word.difficulty) }
          ]} />
          <Text style={styles.difficultyText}>
            {getDifficultyLabel(word.difficulty)} ({word.difficulty}/5)
          </Text>
        </View>
      </View>

      {/* Memory strength */}
      <View style={styles.memoryContainer}>
        <View style={styles.memoryLabel}>
          <Text style={styles.memoryLabelText}>Memory Strength</Text>
        </View>
        <View style={styles.memoryProgressContainer}>
          <View style={styles.memoryProgressBar}>
            <View 
              style={[
                styles.memoryProgressFill, 
                { width: `${word.memoryStrength * 100}%` }
              ]} 
            />
          </View>
          <Text style={styles.memoryPercentage}>
            {Math.round(word.memoryStrength * 100)}%
          </Text>
        </View>
      </View>

      {/* Translations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Translations</Text>
        {word.translations.map((translation, index) => (
          <View key={index} style={styles.translationCard}>
            <View style={styles.translationHeader}>
              <Text style={styles.languageCode}>{translation.targetLanguage}</Text>
              <Text style={styles.translationText}>{translation.meaning}</Text>
            </View>
            {translation.examples.length > 0 && (
              <View style={styles.examplesContainer}>
                <Text style={styles.examplesTitle}>Examples:</Text>
                {translation.examples.map((example, exampleIndex) => (
                  <Text key={exampleIndex} style={styles.exampleText}>
                    • {example}
                  </Text>
                ))}
              </View>
            )}
          </View>
        ))}
      </View>

      {/* Related information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Related Words</Text>
        <View style={styles.relatedContainer}>
          <TouchableOpacity style={styles.relatedWord}>
            <Text style={styles.relatedWordText}>Hi</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.relatedWord}>
            <Text style={styles.relatedWordText}>Hey</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.relatedWord}>
            <Text style={styles.relatedWordText}>Greetings</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Action buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.practiceButton} onPress={handlePracticeWord}>
          <Text style={styles.practiceButtonText}>Practice</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.addToListButton} onPress={handleAddToList}>
          <Text style={styles.addToListButtonText}>Add to List</Text>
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
  wordHeader: {
    backgroundColor: 'white',
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  wordText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  pronunciationText: {
    fontSize: 18,
    color: '#666',
    fontStyle: 'italic',
  },
  partOfSpeechContainer: {
    backgroundColor: '#4e65f0',
    padding: 10,
    alignItems: 'center',
  },
  partOfSpeechText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  difficultyContainer: {
    backgroundColor: 'white',
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  difficultyLabel: {
    flex: 1,
  },
  difficultyLabelText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  difficultyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  difficultyIndicator: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  difficultyText: {
    fontSize: 16,
    color: '#666',
  },
  memoryContainer: {
    backgroundColor: 'white',
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  memoryLabel: {
    flex: 1,
  },
  memoryLabelText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  memoryProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  memoryProgressBar: {
    width: 100,
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginRight: 10,
  },
  memoryProgressFill: {
    height: '100%',
    backgroundColor: '#4e65f0',
    borderRadius: 4,
  },
  memoryPercentage: {
    fontSize: 16,
    color: '#666',
    minWidth: 35,
  },
  section: {
    backgroundColor: 'white',
    marginTop: 10,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  translationCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  translationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  languageCode: {
    fontSize: 14,
    color: '#4e65f0',
    fontWeight: '600',
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  translationText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  examplesContainer: {
    marginTop: 10,
  },
  examplesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 5,
  },
  exampleText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  relatedContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  relatedWord: {
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
    margin: 5,
  },
  relatedWordText: {
    color: '#333',
    fontSize: 14,
  },
  actionsContainer: {
    flexDirection: 'row',
    padding: 20,
  },
  practiceButton: {
    backgroundColor: '#4e65f0',
    borderRadius: 8,
    padding: 15,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  practiceButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  addToListButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 15,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  addToListButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default WordDetailScreen;
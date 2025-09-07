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

interface VocabularyListScreenProps {
  navigation: any;
}

const VocabularyListScreen: React.FC<VocabularyListScreenProps> = ({ navigation }) => {
  const [vocabularyItems, setVocabularyItems] = useState<VocabularyItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'learned' | 'review'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadVocabulary();
  }, []);

  const loadVocabulary = async () => {
    try {
      const dataAccess = new DataAccessLayer();
      const items = await dataAccess.getAllVocabulary();
      setVocabularyItems(items);
    } catch (error) {
      // If there's an error loading from storage, use mock data
      const mockVocabulary: VocabularyItem[] = [
        {
          wordId: '1',
          word: 'Hello',
          language: 'en',
          translations: [
            {
              targetLanguage: 'es',
              meaning: 'Hola',
              examples: ['Hello, how are you? = Hola, ¿cómo estás?']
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
        },
        {
          wordId: '2',
          word: 'Goodbye',
          language: 'en',
          translations: [
            {
              targetLanguage: 'es',
              meaning: 'Adiós',
              examples: ['Goodbye, see you tomorrow! = ¡Adiós, nos vemos mañana!']
            }
          ],
          partOfSpeech: 'interjection',
          pronunciation: 'ˌɡʊdˈbaɪ',
          difficulty: 1,
          memoryStrength: 0.7,
          lastReviewed: new Date().toISOString(),
          nextReview: new Date(Date.now() - 86400000).toISOString(), // Due for review
          timesReviewed: 3,
          timesCorrect: 2
        },
        {
          wordId: '3',
          word: 'Thank you',
          language: 'en',
          translations: [
            {
              targetLanguage: 'es',
              meaning: 'Gracias',
              examples: ['Thank you very much = Muchas gracias']
            }
          ],
          partOfSpeech: 'phrase',
          pronunciation: 'θæŋk ju',
          difficulty: 1,
          memoryStrength: 0.9,
          lastReviewed: new Date().toISOString(),
          nextReview: new Date(Date.now() + 86400000).toISOString(),
          timesReviewed: 7,
          timesCorrect: 7
        }
      ];
      setVocabularyItems(mockVocabulary);
    } finally {
      setLoading(false);
    }
  };

  const filterVocabulary = () => {
    switch (filter) {
      case 'learned':
        return vocabularyItems.filter(item => item.memoryStrength > 0.5);
      case 'review':
        return vocabularyItems.filter(item => 
          new Date(item.nextReview) <= new Date()
        );
      default:
        return vocabularyItems;
    }
  };

  const filteredItems = filterVocabulary();

  const handleWordPress = (word: VocabularyItem) => {
    navigation.navigate('WordDetail', { wordId: word.wordId });
  };

  const handlePractice = () => {
    const reviewItems = vocabularyItems.filter(item => 
      new Date(item.nextReview) <= new Date()
    );
    
    if (reviewItems.length === 0) {
      Alert.alert('No words to review', 'You\'re all caught up!');
      return;
    }
    
    navigation.navigate('Exercise', { exerciseType: 'vocabulary' });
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

  return (
    <View style={styles.container}>
      {/* Header with title and practice button */}
      <View style={styles.header}>
        <Text style={styles.title}>My Vocabulary</Text>
        <TouchableOpacity style={styles.practiceButton} onPress={handlePractice}>
          <Text style={styles.practiceButtonText}>Practice</Text>
        </TouchableOpacity>
      </View>

      {/* Filter tabs */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterButton, filter === 'all' && styles.activeFilterButton]}
          onPress={() => setFilter('all')}
        >
          <Text style={[styles.filterText, filter === 'all' && styles.activeFilterText]}>
            All Words
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, filter === 'learned' && styles.activeFilterButton]}
          onPress={() => setFilter('learned')}
        >
          <Text style={[styles.filterText, filter === 'learned' && styles.activeFilterText]}>
            Learned
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, filter === 'review' && styles.activeFilterButton]}
          onPress={() => setFilter('review')}
        >
          <Text style={[styles.filterText, filter === 'review' && styles.activeFilterText]}>
            Review ({vocabularyItems.filter(item => new Date(item.nextReview) <= new Date()).length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Vocabulary list */}
      <ScrollView style={styles.content}>
        {loading ? (
          <Text style={styles.loadingText}>Loading vocabulary...</Text>
        ) : filteredItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {filter === 'review' 
                ? 'No words need review right now' 
                : 'No vocabulary words yet'}
            </Text>
            <Text style={styles.emptySubtext}>
              {filter === 'review' 
                ? 'Complete more lessons to unlock review words' 
                : 'Start learning to build your vocabulary'}
            </Text>
          </View>
        ) : (
          filteredItems.map((item) => (
            <TouchableOpacity
              key={item.wordId}
              style={styles.wordCard}
              onPress={() => handleWordPress(item)}
            >
              <View style={styles.wordHeader}>
                <Text style={styles.wordText}>{item.word}</Text>
                <View style={[
                  styles.difficultyIndicator,
                  { backgroundColor: getDifficultyColor(item.difficulty) }
                ]} />
              </View>
              <Text style={styles.translationText}>
                {item.translations[0]?.meaning}
              </Text>
              <View style={styles.wordStats}>
                <Text style={styles.statText}>
                  Strength: {Math.round(item.memoryStrength * 100)}%
                </Text>
                <Text style={styles.statText}>
                  Reviewed: {item.timesReviewed} times
                </Text>
              </View>
              {new Date(item.nextReview) <= new Date() && (
                <View style={styles.reviewBadge}>
                  <Text style={styles.reviewBadgeText}>REVIEW</Text>
                </View>
              )}
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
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
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  practiceButton: {
    backgroundColor: '#4e65f0',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  practiceButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  activeFilterButton: {
    borderBottomWidth: 2,
    borderBottomColor: '#4e65f0',
  },
  filterText: {
    color: '#666',
    fontSize: 14,
  },
  activeFilterText: {
    color: '#4e65f0',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  loadingText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#666',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50,
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  wordCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    margin: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  wordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  wordText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  difficultyIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  translationText: {
    fontSize: 16,
    color: '#4e65f0',
    marginBottom: 10,
  },
  wordStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statText: {
    fontSize: 12,
    color: '#666',
  },
  reviewBadge: {
    backgroundColor: '#FFC107',
    borderRadius: 12,
    paddingVertical: 3,
    paddingHorizontal: 8,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  reviewBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default VocabularyListScreen;
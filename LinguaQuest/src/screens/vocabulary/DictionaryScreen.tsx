import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { VocabularyItem } from '../../storage/models';
import { DataAccessLayer } from '../../storage/DataAccessLayer';

interface DictionaryScreenProps {
  navigation: any;
}

const DictionaryScreen: React.FC<DictionaryScreenProps> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [vocabularyItems, setVocabularyItems] = useState<VocabularyItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<VocabularyItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadVocabulary();
  }, []);

  useEffect(() => {
    filterVocabulary();
  }, [searchQuery, vocabularyItems]);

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
          nextReview: new Date(Date.now() + 86400000).toISOString(),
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
    if (!searchQuery) {
      setFilteredItems(vocabularyItems);
      return;
    }

    const filtered = vocabularyItems.filter(item =>
      item.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.translations.some(translation =>
        translation.meaning.toLowerCase().includes(searchQuery.toLowerCase())
      )
    );

    setFilteredItems(filtered);
  };

  const handleWordPress = (word: VocabularyItem) => {
    navigation.navigate('WordDetail', { wordId: word.wordId });
  };

  const handleAddWord = () => {
    Alert.alert('Add Word', 'This feature would allow you to add new words to your dictionary');
  };

  return (
    <View style={styles.container}>
      {/* Search bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search dictionary..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchButtonText}>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Vocabulary list */}
      <ScrollView style={styles.content}>
        {loading ? (
          <Text style={styles.loadingText}>Loading vocabulary...</Text>
        ) : filteredItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No words found</Text>
            <Text style={styles.emptySubtext}>Try a different search term</Text>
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
                <Text style={styles.pronunciationText}>/{item.pronunciation}/</Text>
              </View>
              <Text style={styles.translationText}>
                {item.translations[0]?.meaning}
              </Text>
              <Text style={styles.partOfSpeechText}>{item.partOfSpeech}</Text>
              <View style={styles.difficultyContainer}>
                <Text style={styles.difficultyText}>
                  Difficulty: {item.difficulty}/5
                </Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Add word button */}
      <TouchableOpacity style={styles.addButton} onPress={handleAddWord}>
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchContainer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: 'white',
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#4e65f0',
    borderRadius: 8,
    padding: 12,
    marginLeft: 10,
    justifyContent: 'center',
  },
  searchButtonText: {
    fontSize: 18,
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
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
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
    marginBottom: 5,
  },
  wordText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  pronunciationText: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  translationText: {
    fontSize: 16,
    color: '#4e65f0',
    marginBottom: 5,
  },
  partOfSpeechText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  difficultyContainer: {
    alignSelf: 'flex-start',
  },
  difficultyText: {
    fontSize: 12,
    color: '#999',
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#4e65f0',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  addButtonText: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
  },
});

export default DictionaryScreen;
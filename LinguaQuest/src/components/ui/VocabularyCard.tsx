import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface VocabularyCardProps {
  word: string;
  translation: string;
  partOfSpeech: string;
  pronunciation: string;
  difficulty: number; // 1-5 scale
  memoryStrength: number; // 0-100
  onPress: () => void;
  onBookmark?: () => void;
  isBookmarked?: boolean;
}

const VocabularyCard: React.FC<VocabularyCardProps> = ({ 
  word, 
  translation, 
  partOfSpeech, 
  pronunciation,
  difficulty,
  memoryStrength,
  onPress,
  onBookmark,
  isBookmarked = false
}) => {
  // Render difficulty indicator
  const renderDifficulty = () => {
    const difficultyText = ['Beginner', 'Easy', 'Medium', 'Hard', 'Expert'][difficulty - 1] || 'Unknown';
    const difficultyColor = ['#4CAF50', '#8BC34A', '#FFC107', '#FF9800', '#F44336'][difficulty - 1] || '#999';
    
    return (
      <View style={[styles.difficultyBadge, { backgroundColor: difficultyColor }]}>
        <Text style={styles.difficultyText}>{difficultyText}</Text>
      </View>
    );
  };
  
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.wordContainer}>
          <Text style={styles.word}>{word}</Text>
          <Text style={styles.pronunciation}>{pronunciation}</Text>
        </View>
        {onBookmark && (
          <TouchableOpacity onPress={onBookmark}>
            <Icon 
              name={isBookmarked ? "bookmark" : "bookmark-border"} 
              size={24} 
              color={isBookmarked ? "#FFC107" : "#999"} 
            />
          </TouchableOpacity>
        )}
      </View>
      
      <View style={styles.content}>
        <Text style={styles.partOfSpeech}>{partOfSpeech}</Text>
        <Text style={styles.translation}>{translation}</Text>
      </View>
      
      <View style={styles.footer}>
        {renderDifficulty()}
        <View style={styles.memoryStrengthContainer}>
          <Text style={styles.memoryStrengthLabel}>Memory:</Text>
          <View style={styles.memoryStrengthBar}>
            <View 
              style={[
                styles.memoryStrengthFill, 
                { width: `${memoryStrength}%` }
              ]} 
            />
          </View>
          <Text style={styles.memoryStrengthText}>{memoryStrength}%</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  wordContainer: {
    flex: 1,
  },
  word: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  pronunciation: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 2,
  },
  content: {
    marginBottom: 15,
  },
  partOfSpeech: {
    fontSize: 12,
    color: '#999',
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  translation: {
    fontSize: 16,
    color: '#333',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  difficultyText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  memoryStrengthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  memoryStrengthLabel: {
    fontSize: 12,
    color: '#666',
    marginRight: 5,
  },
  memoryStrengthBar: {
    width: 60,
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
    marginRight: 5,
  },
  memoryStrengthFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
  },
  memoryStrengthText: {
    fontSize: 12,
    color: '#666',
    width: 30,
  },
});

export default VocabularyCard;
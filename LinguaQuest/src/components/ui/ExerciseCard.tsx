import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface ExerciseCardProps {
  title: string;
  type: string;
  difficulty: number; // 1-5 scale
  onPress: () => void;
  isCompleted?: boolean;
  timeEstimate?: string;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ 
  title, 
  type, 
  difficulty, 
  onPress, 
  isCompleted = false,
  timeEstimate
}) => {
  // Render difficulty stars
  const renderDifficulty = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text 
          key={i} 
          style={[styles.star, i > difficulty && styles.inactiveStar]}
        >
          ★
        </Text>
      );
    }
    return <View style={styles.difficultyContainer}>{stars}</View>;
  };
  
  return (
    <TouchableOpacity 
      style={[styles.container, isCompleted && styles.completed]}
      onPress={onPress}
    >
      <View style={styles.header}>
        <Text style={[styles.type, isCompleted && styles.completedText]}>
          {type}
        </Text>
        {timeEstimate && (
          <Text style={[styles.timeEstimate, isCompleted && styles.completedText]}>
            {timeEstimate}
          </Text>
        )}
      </View>
      <Text style={[styles.title, isCompleted && styles.completedText]}>
        {title}
      </Text>
      <View style={styles.footer}>
        {renderDifficulty()}
        {isCompleted && (
          <Text style={styles.completedBadge}>Completed</Text>
        )}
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
  completed: {
    backgroundColor: '#f0f8f0',
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  type: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    textTransform: 'uppercase',
  },
  timeEstimate: {
    fontSize: 12,
    color: '#999',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  difficultyContainer: {
    flexDirection: 'row',
  },
  star: {
    fontSize: 14,
    color: '#FFC107',
    marginRight: 2,
  },
  inactiveStar: {
    color: '#E0E0E0',
  },
  completedText: {
    color: '#4CAF50',
  },
  completedBadge: {
    backgroundColor: '#4CAF50',
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
});

export default ExerciseCard;
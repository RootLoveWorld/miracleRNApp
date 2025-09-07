import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

interface MatchingExerciseProps {
  pairs: MatchingPair[];
  onCompleted: (correctCount: number, totalCount: number) => void;
}

const MatchingExercise: React.FC<MatchingExerciseProps> = ({ 
  pairs, 
  onCompleted
}) => {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  
  const handleSelectLeft = (id: string) => {
    if (matchedPairs[id]) return; // Already matched
    
    if (selectedLeft === id) {
      setSelectedLeft(null);
    } else {
      setSelectedLeft(id);
      // If right is already selected, try to match
      if (selectedRight) {
        handleMatch(id, selectedRight);
      }
    }
  };
  
  const handleSelectRight = (id: string) => {
    const matchedPair = Object.values(matchedPairs).find(rightId => rightId === id);
    if (matchedPair) return; // Already matched
    
    if (selectedRight === id) {
      setSelectedRight(null);
    } else {
      setSelectedRight(id);
      // If left is already selected, try to match
      if (selectedLeft) {
        handleMatch(selectedLeft, id);
      }
    }
  };
  
  const handleMatch = (leftId: string, rightId: string) => {
    // In a real implementation, we would check if the match is correct
    // For now, we'll assume all matches are correct for demonstration
    
    const newMatchedPairs = { ...matchedPairs, [leftId]: rightId };
    setMatchedPairs(newMatchedPairs);
    
    // Reset selections
    setSelectedLeft(null);
    setSelectedRight(null);
    
    // Check if all pairs are matched
    if (Object.keys(newMatchedPairs).length === pairs.length) {
      setIsCompleted(true);
      onCompleted(pairs.length, pairs.length); // All correct for demo
    }
  };
  
  const isLeftSelected = (id: string) => {
    return selectedLeft === id;
  };
  
  const isRightSelected = (id: string) => {
    return selectedRight === id;
  };
  
  const isLeftMatched = (id: string) => {
    return matchedPairs[id] !== undefined;
  };
  
  const isRightMatched = (id: string) => {
    return Object.values(matchedPairs).includes(id);
  };
  
  const getLeftItemStyle = (id: string) => {
    if (isLeftMatched(id)) {
      return [styles.matchItem, styles.matchedItem];
    }
    if (isLeftSelected(id)) {
      return [styles.matchItem, styles.selectedItem];
    }
    return styles.matchItem;
  };
  
  const getRightItemStyle = (id: string) => {
    if (isRightMatched(id)) {
      return [styles.matchItem, styles.matchedItem];
    }
    if (isRightSelected(id)) {
      return [styles.matchItem, styles.selectedItem];
    }
    return styles.matchItem;
  };
  
  return (
    <View style={styles.container}>
      <View style={styles.columnsContainer}>
        {/* Left column */}
        <View style={styles.column}>
          <Text style={styles.columnTitle}>Column A</Text>
          {pairs.map((pair) => (
            <TouchableOpacity
              key={`left-${pair.id}`}
              style={getLeftItemStyle(pair.id)}
              onPress={() => handleSelectLeft(pair.id)}
              disabled={isLeftMatched(pair.id)}
            >
              <Text style={styles.itemText}>{pair.left}</Text>
            </TouchableOpacity>
          ))}
        </View>
        
        {/* Connector lines would go here in a real implementation */}
        <View style={styles.connectorContainer}>
          {pairs.map((pair, index) => {
            const isConnected = matchedPairs[pair.id];
            return (
              <View 
                key={`connector-${pair.id}`} 
                style={[
                  styles.connectorLine, 
                  isConnected && styles.connectedLine,
                  { top: 60 + index * 70 }
                ]} 
              />
            );
          })}
        </View>
        
        {/* Right column */}
        <View style={styles.column}>
          <Text style={styles.columnTitle}>Column B</Text>
          {pairs.map((pair) => (
            <TouchableOpacity
              key={`right-${pair.id}`}
              style={getRightItemStyle(pair.id)}
              onPress={() => handleSelectRight(pair.id)}
              disabled={isRightMatched(pair.id)}
            >
              <Text style={styles.itemText}>{pair.right}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      
      {isCompleted && (
        <View style={styles.feedbackContainer}>
          <Text style={styles.correctText}>✓ All matches correct!</Text>
        </View>
      )}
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
  columnsContainer: {
    flexDirection: 'row',
    minHeight: 300,
  },
  column: {
    flex: 1,
  },
  columnTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
  },
  matchItem: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 15,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  selectedItem: {
    backgroundColor: '#E3F2FD',
    borderColor: '#2196F3',
    borderWidth: 2,
  },
  matchedItem: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
    borderWidth: 2,
  },
  itemText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  connectorContainer: {
    width: 40,
    position: 'relative',
  },
  connectorLine: {
    position: 'absolute',
    left: 10,
    right: 10,
    height: 2,
    backgroundColor: '#e0e0e0',
  },
  connectedLine: {
    backgroundColor: '#4CAF50',
  },
  feedbackContainer: {
    alignItems: 'center',
    marginTop: 20,
    padding: 15,
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
  },
  correctText: {
    fontSize: 18,
    color: '#4CAF50',
    fontWeight: '600',
  },
});

export default MatchingExercise;
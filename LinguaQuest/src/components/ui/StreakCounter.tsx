import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface StreakCounterProps {
  streakCount: number;
  size?: 'small' | 'medium' | 'large';
}

const StreakCounter: React.FC<StreakCounterProps> = ({ 
  streakCount, 
  size = 'medium' 
}) => {
  const sizeStyles = {
    small: { iconSize: 20, textSize: 14 },
    medium: { iconSize: 24, textSize: 16 },
    large: { iconSize: 32, textSize: 20 },
  };
  
  const { iconSize, textSize } = sizeStyles[size];
  
  return (
    <View style={styles.container}>
      <Icon name="local-fire-department" size={iconSize} color="#FF5722" />
      <Text style={[styles.streakText, { fontSize: textSize }]}>
        {streakCount}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakText: {
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 5,
  },
});

export default StreakCounter;
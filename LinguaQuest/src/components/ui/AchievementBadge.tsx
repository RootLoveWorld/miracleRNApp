import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface AchievementBadgeProps {
  title: string;
  description: string;
  isUnlocked: boolean;
  onPress?: () => void;
  size?: 'small' | 'medium' | 'large';
}

const AchievementBadge: React.FC<AchievementBadgeProps> = ({ 
  title, 
  description, 
  isUnlocked, 
  onPress,
  size = 'medium'
}) => {
  const sizeStyles = {
    small: { iconSize: 30, titleSize: 12, descriptionSize: 10 },
    medium: { iconSize: 40, titleSize: 14, descriptionSize: 12 },
    large: { iconSize: 50, titleSize: 16, descriptionSize: 14 },
  };
  
  const { iconSize, titleSize, descriptionSize } = sizeStyles[size];
  
  return (
    <TouchableOpacity 
      style={[styles.container, !isUnlocked && styles.locked]}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={[styles.badge, !isUnlocked && styles.lockedBadge]}>
        <Icon 
          name={isUnlocked ? "stars" : "lock"} 
          size={iconSize} 
          color={isUnlocked ? "#FFD700" : "#999"} 
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.title, { fontSize: titleSize }, !isUnlocked && styles.lockedText]}>
          {title}
        </Text>
        <Text style={[styles.description, { fontSize: descriptionSize }, !isUnlocked && styles.lockedText]}>
          {description}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    marginVertical: 5,
  },
  locked: {
    opacity: 0.7,
  },
  badge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  lockedBadge: {
    backgroundColor: '#f0f0f0',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 3,
  },
  description: {
    color: '#666',
  },
  lockedText: {
    color: '#999',
  },
});

export default AchievementBadge;
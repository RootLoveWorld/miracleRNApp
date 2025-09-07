import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface AudioPlayerProps {
  source: string; // URL or local path to audio file
  onPlay?: () => void;
  onPause?: () => void;
  onStop?: () => void;
  duration?: string; // Formatted duration (e.g., "1:23")
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ 
  source, 
  onPlay,
  onPause,
  onStop,
  duration = "0:00"
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState("0:00");
  
  const handlePlayPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
      onPause?.();
    } else {
      setIsPlaying(true);
      onPlay?.();
    }
  };
  
  const handleStop = () => {
    setIsPlaying(false);
    setCurrentTime("0:00");
    onStop?.();
  };
  
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.playButton} onPress={handlePlayPause}>
        <Icon 
          name={isPlaying ? "pause" : "play-arrow"} 
          size={30} 
          color="#fff" 
        />
      </TouchableOpacity>
      
      <View style={styles.progressContainer}>
        <Text style={styles.timeText}>{currentTime}</Text>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
        <Text style={styles.timeText}>{duration}</Text>
      </View>
      
      <TouchableOpacity style={styles.stopButton} onPress={handleStop}>
        <Icon name="stop" size={24} color="#666" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 25,
    padding: 10,
    marginVertical: 10,
  },
  playButton: {
    backgroundColor: '#2196F3',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  progressContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  timeText: {
    fontSize: 12,
    color: '#666',
    width: 40,
    textAlign: 'center',
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
    marginHorizontal: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    width: '30%', // This would be dynamic in a real implementation
    backgroundColor: '#2196F3',
  },
  stopButton: {
    marginHorizontal: 10,
  },
});

export default AudioPlayer;
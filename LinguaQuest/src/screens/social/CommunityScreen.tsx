import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

interface CommunityScreenProps {
  navigation: any;
}

const CommunityScreen: React.FC<CommunityScreenProps> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<'discussions' | 'tips' | 'exchange'>('discussions');
  const [newPost, setNewPost] = useState('');

  // Mock data
  const discussions = [
    {
      id: '1',
      author: 'Alex Johnson',
      avatar: '👤',
      time: '2 hours ago',
      title: 'Best resources for learning phrasal verbs?',
      content: 'I\'m struggling with phrasal verbs. Any recommended resources or tips?',
      replies: 12,
      likes: 24,
    },
    {
      id: '2',
      author: 'Maria Garcia',
      avatar: '👤',
      time: '5 hours ago',
      title: 'Language exchange partners wanted',
      content: 'Looking for Spanish speakers who want to practice English. I can help with Spanish!',
      replies: 8,
      likes: 15,
    },
    {
      id: '3',
      author: 'Thomas Müller',
      avatar: '👤',
      time: '1 day ago',
      title: 'How do you stay motivated?',
      content: 'Sometimes I feel like giving up. What keeps you motivated in your language learning journey?',
      replies: 27,
      likes: 42,
    },
  ];

  const tips = [
    {
      id: '1',
      author: 'LanguageExpert',
      avatar: '🎓',
      time: '3 days ago',
      title: '5 Tips for Mastering English Pronunciation',
      content: '1. Listen actively to native speakers...\n2. Practice minimal pairs...\n3. Record yourself...\n4. Use pronunciation apps...\n5. Join conversation groups...',
      likes: 89,
    },
    {
      id: '2',
      author: 'GrammarGuru',
      avatar: '✍️',
      time: '1 week ago',
      title: 'Understanding the Subjunctive Mood',
      content: 'The subjunctive mood is used to express wishes, suggestions, or hypothetical situations...',
      likes: 67,
    },
  ];

  const languageExchange = [
    {
      id: '1',
      name: 'Yuki Tanaka',
      avatar: '👤',
      language: 'Japanese',
      level: 'Native',
      wantsToLearn: 'English',
      availability: 'Evenings (UTC+9)',
    },
    {
      id: '2',
      name: 'Ahmed Hassan',
      avatar: '👤',
      language: 'Arabic',
      level: 'Native',
      wantsToLearn: 'English',
      availability: 'Mornings (UTC+3)',
    },
    {
      id: '3',
      name: 'Sophie Williams',
      avatar: '👤',
      language: 'English',
      level: 'Native',
      wantsToLearn: 'French',
      availability: 'Afternoons (UTC+1)',
    },
  ];

  const handleCreatePost = () => {
    if (!newPost.trim()) {
      Alert.alert('Error', 'Please enter a post');
      return;
    }

    Alert.alert('Success', 'Post created successfully');
    setNewPost('');
  };

  const handleLikePost = (id: string) => {
    Alert.alert('Liked', 'You liked this post');
  };

  const handleReplyToPost = (id: string) => {
    Alert.alert('Reply', 'Reply functionality would go here');
  };

  const handleJoinExchange = (id: string) => {
    Alert.alert('Request Sent', 'Your language exchange request has been sent');
  };

  const renderDiscussions = () => (
    <View style={styles.tabContent}>
      {/* New post input */}
      <View style={styles.newPostContainer}>
        <TextInput
          style={styles.newPostInput}
          placeholder="Share your thoughts with the community..."
          value={newPost}
          onChangeText={setNewPost}
          multiline
        />
        <TouchableOpacity style={styles.postButton} onPress={handleCreatePost}>
          <Text style={styles.postButtonText}>Post</Text>
        </TouchableOpacity>
      </View>

      {/* Discussion posts */}
      {discussions.map((post) => (
        <View key={post.id} style={styles.postCard}>
          <View style={styles.postHeader}>
            <Text style={styles.postAvatar}>{post.avatar}</Text>
            <View style={styles.postInfo}>
              <Text style={styles.postAuthor}>{post.author}</Text>
              <Text style={styles.postTime}>{post.time}</Text>
            </View>
          </View>
          <Text style={styles.postTitle}>{post.title}</Text>
          <Text style={styles.postContent}>{post.content}</Text>
          <View style={styles.postActions}>
            <TouchableOpacity 
              style={styles.actionButton} 
              onPress={() => handleLikePost(post.id)}
            >
              <Text style={styles.actionText}>👍 {post.likes}</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton} 
              onPress={() => handleReplyToPost(post.id)}
            >
              <Text style={styles.actionText}>💬 {post.replies}</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );

  const renderTips = () => (
    <View style={styles.tabContent}>
      {tips.map((tip) => (
        <View key={tip.id} style={styles.tipCard}>
          <View style={styles.postHeader}>
            <Text style={styles.postAvatar}>{tip.avatar}</Text>
            <View style={styles.postInfo}>
              <Text style={styles.postAuthor}>{tip.author}</Text>
              <Text style={styles.postTime}>{tip.time}</Text>
            </View>
          </View>
          <Text style={styles.postTitle}>{tip.title}</Text>
          <Text style={styles.postContent}>{tip.content}</Text>
          <View style={styles.postActions}>
            <TouchableOpacity 
              style={styles.actionButton} 
              onPress={() => handleLikePost(tip.id)}
            >
              <Text style={styles.actionText}>👍 {tip.likes}</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton} 
              onPress={() => handleReplyToPost(tip.id)}
            >
              <Text style={styles.actionText}>💬 Comment</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );

  const renderExchange = () => (
    <View style={styles.tabContent}>
      <View style={styles.exchangeHeader}>
        <Text style={styles.exchangeTitle}>Find Language Exchange Partners</Text>
        <Text style={styles.exchangeSubtitle}>
          Connect with native speakers around the world
        </Text>
      </View>

      {languageExchange.map((person) => (
        <View key={person.id} style={styles.exchangeCard}>
          <View style={styles.exchangeHeader}>
            <Text style={styles.postAvatar}>{person.avatar}</Text>
            <View style={styles.exchangeInfo}>
              <Text style={styles.exchangeName}>{person.name}</Text>
              <Text style={styles.exchangeLanguage}>
                {person.language} ({person.level}) → {person.wantsToLearn}
              </Text>
              <Text style={styles.exchangeAvailability}>
                Available: {person.availability}
              </Text>
            </View>
          </View>
          <TouchableOpacity 
            style={styles.joinButton} 
            onPress={() => handleJoinExchange(person.id)}
          >
            <Text style={styles.joinButtonText}>Send Message</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Community</Text>
        <Text style={styles.subtitle}>Connect with fellow learners</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'discussions' && styles.activeTab]}
          onPress={() => setActiveTab('discussions')}
        >
          <Text style={[styles.tabText, activeTab === 'discussions' && styles.activeTabText]}>
            Discussions
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'tips' && styles.activeTab]}
          onPress={() => setActiveTab('tips')}
        >
          <Text style={[styles.tabText, activeTab === 'tips' && styles.activeTabText]}>
            Tips & Tricks
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'exchange' && styles.activeTab]}
          onPress={() => setActiveTab('exchange')}
        >
          <Text style={[styles.tabText, activeTab === 'exchange' && styles.activeTabText]}>
            Language Exchange
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tab content */}
      <ScrollView style={styles.content}>
        {activeTab === 'discussions' && renderDiscussions()}
        {activeTab === 'tips' && renderTips()}
        {activeTab === 'exchange' && renderExchange()}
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
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#4e65f0',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
  },
  activeTabText: {
    color: '#4e65f0',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  tabContent: {
    padding: 20,
  },
  newPostContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  newPostInput: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    textAlignVertical: 'top',
    minHeight: 80,
    marginBottom: 10,
  },
  postButton: {
    backgroundColor: '#4e65f0',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  postButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  postCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tipCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  postAvatar: {
    fontSize: 24,
    marginRight: 10,
  },
  postInfo: {
    flex: 1,
  },
  postAuthor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  postTime: {
    fontSize: 12,
    color: '#999',
  },
  postTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  postContent: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 15,
  },
  postActions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginRight: 20,
  },
  actionText: {
    fontSize: 14,
    color: '#666',
  },
  exchangeHeader: {
    marginBottom: 15,
  },
  exchangeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  exchangeSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  exchangeCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  exchangeInfo: {
    flex: 1,
  },
  exchangeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  exchangeLanguage: {
    fontSize: 14,
    color: '#4e65f0',
    marginTop: 3,
  },
  exchangeAvailability: {
    fontSize: 12,
    color: '#999',
    marginTop: 3,
  },
  joinButton: {
    backgroundColor: '#4e65f0',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  joinButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CommunityScreen;
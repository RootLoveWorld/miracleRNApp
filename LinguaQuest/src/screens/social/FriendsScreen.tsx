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

interface FriendsScreenProps {
  navigation: any;
}

const FriendsScreen: React.FC<FriendsScreenProps> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'friends' | 'requests' | 'leaderboard'>('friends');

  // Mock data
  const friends = [
    {
      id: '1',
      name: 'Alex Johnson',
      avatar: '👤',
      streak: 15,
      level: 'B1',
      xp: 1250,
      online: true,
    },
    {
      id: '2',
      name: 'Maria Garcia',
      avatar: '👤',
      streak: 22,
      level: 'B2',
      xp: 1800,
      online: false,
    },
    {
      id: '3',
      name: 'Thomas Müller',
      avatar: '👤',
      streak: 8,
      level: 'A2',
      xp: 650,
      online: true,
    },
    {
      id: '4',
      name: 'Yuki Tanaka',
      avatar: '👤',
      streak: 30,
      level: 'C1',
      xp: 2400,
      online: false,
    },
  ];

  const friendRequests = [
    {
      id: '5',
      name: 'Sophie Williams',
      avatar: '👤',
      level: 'A1',
    },
    {
      id: '6',
      name: 'Ahmed Hassan',
      avatar: '👤',
      level: 'B1',
    },
  ];

  const leaderboard = [
    {
      id: '1',
      rank: 1,
      name: 'Yuki Tanaka',
      avatar: '👤',
      xp: 2400,
      country: '🇯🇵',
    },
    {
      id: '2',
      rank: 2,
      name: 'Maria Garcia',
      avatar: '👤',
      xp: 1800,
      country: '🇪🇸',
    },
    {
      id: '3',
      rank: 3,
      name: 'Alex Johnson',
      avatar: '👤',
      xp: 1250,
      country: '🇺🇸',
    },
    {
      id: 'you',
      rank: 12,
      name: 'You',
      avatar: '👤',
      xp: 450,
      country: '🌍',
    },
  ];

  const handleAddFriend = () => {
    Alert.alert('Add Friend', 'Enter username or email to send a friend request');
  };

  const handleAcceptRequest = (id: string) => {
    Alert.alert('Friend Request Accepted', 'You are now friends!');
  };

  const handleDeclineRequest = (id: string) => {
    Alert.alert('Friend Request Declined');
  };

  const handleChallengeFriend = (id: string) => {
    Alert.alert('Challenge Sent', 'Your friend has been challenged!');
  };

  const renderFriends = () => (
    <View style={styles.tabContent}>
      {friends.map((friend) => (
        <View key={friend.id} style={styles.friendCard}>
          <View style={styles.friendHeader}>
            <Text style={styles.friendAvatar}>{friend.avatar}</Text>
            <View style={styles.friendInfo}>
              <Text style={styles.friendName}>{friend.name}</Text>
              <View style={styles.friendDetails}>
                <Text style={styles.friendLevel}>{friend.level}</Text>
                <Text style={styles.friendStreak}>🔥 {friend.streak} streak</Text>
              </View>
            </View>
            <View style={styles.friendActions}>
              <Text style={[styles.onlineIndicator, friend.online && styles.online]} />
              <TouchableOpacity 
                style={styles.challengeButton} 
                onPress={() => handleChallengeFriend(friend.id)}
              >
                <Text style={styles.challengeButtonText}>Challenge</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.friendXPContainer}>
            <Text style={styles.friendXPLabel}>XP: {friend.xp}</Text>
            <View style={styles.friendXPBar}>
              <View 
                style={[
                  styles.friendXPFill, 
                  { width: `${(friend.xp / 3000) * 100}%` }
                ]} 
              />
            </View>
          </View>
        </View>
      ))}
    </View>
  );

  const renderRequests = () => (
    <View style={styles.tabContent}>
      {friendRequests.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No friend requests</Text>
          <Text style={styles.emptySubtext}>Invite friends to join LinguaQuest!</Text>
        </View>
      ) : (
        friendRequests.map((request) => (
          <View key={request.id} style={styles.requestCard}>
            <Text style={styles.friendAvatar}>{request.avatar}</Text>
            <View style={styles.requestInfo}>
              <Text style={styles.friendName}>{request.name}</Text>
              <Text style={styles.friendLevel}>{request.level}</Text>
            </View>
            <View style={styles.requestActions}>
              <TouchableOpacity 
                style={styles.acceptButton} 
                onPress={() => handleAcceptRequest(request.id)}
              >
                <Text style={styles.acceptButtonText}>Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.declineButton} 
                onPress={() => handleDeclineRequest(request.id)}
              >
                <Text style={styles.declineButtonText}>Decline</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </View>
  );

  const renderLeaderboard = () => (
    <View style={styles.tabContent}>
      {leaderboard.map((user) => (
        <View 
          key={user.id} 
          style={[
            styles.leaderboardRow, 
            user.id === 'you' && styles.yourRow
          ]}
        >
          <Text style={styles.rankText}>{user.rank}</Text>
          <Text style={styles.leaderboardAvatar}>{user.avatar}</Text>
          <View style={styles.leaderboardInfo}>
            <Text style={styles.leaderboardName}>{user.name}</Text>
            <Text style={styles.leaderboardCountry}>{user.country}</Text>
          </View>
          <Text style={styles.xpText}>{user.xp} XP</Text>
        </View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Friends</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddFriend}>
          <Text style={styles.addButtonText}>Add Friend</Text>
        </TouchableOpacity>
      </View>

      {/* Search bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search friends..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'friends' && styles.activeTab]}
          onPress={() => setActiveTab('friends')}
        >
          <Text style={[styles.tabText, activeTab === 'friends' && styles.activeTabText]}>
            Friends
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'requests' && styles.activeTab]}
          onPress={() => setActiveTab('requests')}
        >
          <Text style={[styles.tabText, activeTab === 'requests' && styles.activeTabText]}>
            Requests
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'leaderboard' && styles.activeTab]}
          onPress={() => setActiveTab('leaderboard')}
        >
          <Text style={[styles.tabText, activeTab === 'leaderboard' && styles.activeTabText]}>
            Leaderboard
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tab content */}
      <ScrollView style={styles.content}>
        {activeTab === 'friends' && renderFriends()}
        {activeTab === 'requests' && renderRequests()}
        {activeTab === 'leaderboard' && renderLeaderboard()}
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
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    backgroundColor: '#4e65f0',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  addButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  searchContainer: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchInput: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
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
  friendCard: {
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
  friendHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  friendAvatar: {
    fontSize: 32,
    marginRight: 15,
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  friendDetails: {
    flexDirection: 'row',
    marginTop: 5,
  },
  friendLevel: {
    fontSize: 14,
    color: '#4e65f0',
    fontWeight: '600',
    marginRight: 10,
  },
  friendStreak: {
    fontSize: 14,
    color: '#FF9800',
  },
  friendActions: {
    alignItems: 'flex-end',
  },
  onlineIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ccc',
    marginBottom: 10,
  },
  online: {
    backgroundColor: '#4CAF50',
  },
  challengeButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 15,
  },
  challengeButtonText: {
    color: '#333',
    fontSize: 12,
    fontWeight: '600',
  },
  friendXPContainer: {
    marginTop: 15,
  },
  friendXPLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  friendXPBar: {
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
  },
  friendXPFill: {
    height: '100%',
    backgroundColor: '#4e65f0',
    borderRadius: 3,
  },
  requestCard: {
    flexDirection: 'row',
    alignItems: 'center',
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
  requestInfo: {
    flex: 1,
    marginLeft: 15,
  },
  requestActions: {
    flexDirection: 'row',
  },
  acceptButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginRight: 10,
  },
  acceptButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  declineButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  declineButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
  leaderboardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  yourRow: {
    backgroundColor: '#e3f2fd',
  },
  rankText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4e65f0',
    width: 30,
  },
  leaderboardAvatar: {
    fontSize: 24,
    marginHorizontal: 15,
  },
  leaderboardInfo: {
    flex: 1,
  },
  leaderboardName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  leaderboardCountry: {
    fontSize: 14,
    color: '#666',
    marginTop: 3,
  },
  xpText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF9800',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

export default FriendsScreen;
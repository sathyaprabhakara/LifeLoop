import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Image,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';

const { width, height } = Dimensions.get('window');

interface Loop {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: {
    type: 'image' | 'video' | 'audio';
    url: string;
    duration?: number;
  }[];
  timestamp: number;
  reactions: { emoji: string; count: number }[];
  remixes: number;
}

// Mock data for MVP
const mockLoops: Loop[] = [
  {
    id: '1',
    userId: '1',
    userName: 'Alex',
    userAvatar: 'https://via.placeholder.com/50',
    content: [
      { type: 'image', url: 'https://via.placeholder.com/400x600' },
      { type: 'video', url: 'https://via.placeholder.com/400x600', duration: 15 },
    ],
    timestamp: Date.now() - 3600000,
    reactions: [{ emoji: '❤️', count: 12 }, { emoji: '😂', count: 5 }],
    remixes: 3,
  },
  {
    id: '2',
    userId: '2',
    userName: 'Sam',
    userAvatar: 'https://via.placeholder.com/50',
    content: [
      { type: 'video', url: 'https://via.placeholder.com/400x600', duration: 20 },
      { type: 'image', url: 'https://via.placeholder.com/400x600' },
    ],
    timestamp: Date.now() - 7200000,
    reactions: [{ emoji: '🔥', count: 8 }, { emoji: '😮', count: 2 }],
    remixes: 1,
  },
];

export default function HomeScreen() {
  const [currentLoopIndex, setCurrentLoopIndex] = useState(0);
  const [currentContentIndex, setCurrentContentIndex] = useState(0);
  const [showReactions, setShowReactions] = useState(false);
  const navigation = useNavigation();
  const { user } = useAuth();
  
  const translateY = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;

  const currentLoop = mockLoops[currentLoopIndex];
  const currentContent = currentLoop?.content[currentContentIndex];

  const handleSwipeUp = () => {
    if (currentLoopIndex < mockLoops.length - 1) {
      setCurrentLoopIndex(currentLoopIndex + 1);
      setCurrentContentIndex(0);
    }
  };

  const handleSwipeDown = () => {
    if (currentLoopIndex > 0) {
      setCurrentLoopIndex(currentLoopIndex - 1);
      setCurrentContentIndex(0);
    }
  };

  const handleSwipeLeft = () => {
    if (currentContentIndex < currentLoop.content.length - 1) {
      setCurrentContentIndex(currentContentIndex + 1);
    }
  };

  const handleSwipeRight = () => {
    if (currentContentIndex > 0) {
      setCurrentContentIndex(currentContentIndex - 1);
    }
  };

  const handleReaction = (emoji: string) => {
    // Mock reaction logic
    console.log('Reaction:', emoji);
    setShowReactions(false);
  };

  const handleRemix = () => {
    navigation.navigate('Remix' as never, { loopId: currentLoop.id } as never);
  };

  // Simple touch handlers for MVP
  const handleTouchStart = () => {
    // Touch start logic can be added here
  };

  const handleTouchEnd = () => {
    // Touch end logic can be added here
  };

  if (!currentLoop) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No loops to show</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Navigation Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Home</Text>
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => navigation.navigate('Profile' as never)}
        >
          <Image source={{ uri: user?.profilePicture }} style={styles.profileIcon} />
        </TouchableOpacity>
      </View>

      {/* Main Content Area */}
      <View style={styles.contentContainer}>
          {/* Loop Content */}
          <View style={styles.loopContent}>
            {currentContent?.type === 'image' ? (
              <Image source={{ uri: currentContent.url }} style={styles.contentImage} />
            ) : (
              <View style={styles.contentPlaceholder}>
                <Text style={styles.placeholderText}>
                  {currentContent?.type === 'video' ? 'Video Content' : 'Audio Content'}
                </Text>
              </View>
            )}
          </View>

          {/* User Info Overlay */}
          <View style={styles.userInfo}>
            <Image source={{ uri: currentLoop.userAvatar }} style={styles.userAvatar} />
            <View style={styles.userDetails}>
              <Text style={styles.userName}>{currentLoop.userName}</Text>
              <Text style={styles.timestamp}>
                {new Date(currentLoop.timestamp).toLocaleTimeString()}
              </Text>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            {currentLoop.content.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.progressBar,
                  {
                    backgroundColor: index === currentContentIndex ? '#fff' : '#666',
                    flex: index === currentContentIndex ? 1 : 0.3,
                  }
                ]}
              />
            ))}
          </View>

          {/* Interaction Elements */}
          <View style={styles.interactionContainer}>
            <TouchableOpacity
              style={styles.reactionButton}
              onPress={() => setShowReactions(!showReactions)}
            >
              <Text style={styles.reactionIcon}>❤️</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.notificationButton}>
              <Text style={styles.notificationIcon}>🔔</Text>
            </TouchableOpacity>
          </View>

          {/* Reactions Panel */}
          {showReactions && (
            <View style={styles.reactionsPanel}>
              {['❤️', '😂', '🔥', '😮', '👍'].map((emoji) => (
                <TouchableOpacity
                  key={emoji}
                  style={styles.reactionOption}
                  onPress={() => handleReaction(emoji)}
                >
                  <Text style={styles.reactionEmoji}>{emoji}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Remix Button */}
          <TouchableOpacity style={styles.remixButton} onPress={handleRemix}>
            <Text style={styles.remixButtonText}>Remix into my loop</Text>
          </TouchableOpacity>
        </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.captureButton}
          onPress={() => navigation.navigate('Capture' as never)}
        >
          <Text style={styles.captureButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#000',
  },
  menuButton: {
    padding: 10,
  },
  menuIcon: {
    color: '#fff',
    fontSize: 20,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  profileButton: {
    padding: 5,
  },
  profileIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  contentContainer: {
    flex: 1,
    position: 'relative',
  },
  loopContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentImage: {
    width: width,
    height: height * 0.6,
    resizeMode: 'cover',
  },
  contentPlaceholder: {
    width: width,
    height: height * 0.6,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#666',
    fontSize: 16,
  },
  userInfo: {
    position: 'absolute',
    top: 20,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  timestamp: {
    color: '#666',
    fontSize: 12,
  },
  progressContainer: {
    position: 'absolute',
    top: 80,
    left: 20,
    right: 20,
    flexDirection: 'row',
    height: 3,
  },
  progressBar: {
    height: 3,
    backgroundColor: '#666',
    marginRight: 4,
    borderRadius: 2,
  },
  interactionContainer: {
    position: 'absolute',
    right: 20,
    bottom: 120,
    alignItems: 'center',
  },
  reactionButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  reactionIcon: {
    fontSize: 24,
  },
  notificationButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationIcon: {
    fontSize: 24,
  },
  reactionsPanel: {
    position: 'absolute',
    right: 80,
    bottom: 120,
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.8)',
    borderRadius: 25,
    padding: 10,
  },
  reactionOption: {
    padding: 10,
  },
  reactionEmoji: {
    fontSize: 20,
  },
  remixButton: {
    position: 'absolute',
    bottom: 200,
    left: 20,
    right: 20,
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 15,
    alignItems: 'center',
  },
  remixButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButtonText: {
    color: '#000',
    fontSize: 30,
    fontWeight: 'bold',
  },
  emptyText: {
    color: '#666',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 100,
  },
});

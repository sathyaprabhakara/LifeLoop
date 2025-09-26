import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

interface GlobalLoop {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  location: string;
  category: string;
  thumbnail: string;
  contentCount: number;
  reactions: number;
  timestamp: number;
}

// Mock data for MVP
const mockGlobalLoops: GlobalLoop[] = [
  {
    id: '1',
    userId: '1',
    userName: 'Alex',
    userAvatar: 'https://via.placeholder.com/50',
    location: 'Paris, France',
    category: 'Travel',
    thumbnail: 'https://via.placeholder.com/200x150',
    contentCount: 5,
    reactions: 12,
    timestamp: Date.now() - 1800000,
  },
  {
    id: '2',
    userId: '2',
    userName: 'Sam',
    userAvatar: 'https://via.placeholder.com/50',
    location: 'Tokyo, Japan',
    category: 'Food',
    thumbnail: 'https://via.placeholder.com/200x150',
    contentCount: 8,
    reactions: 18,
    timestamp: Date.now() - 3600000,
  },
  {
    id: '3',
    userId: '3',
    userName: 'Maya',
    userAvatar: 'https://via.placeholder.com/50',
    location: 'New York, USA',
    category: 'Fitness',
    thumbnail: 'https://via.placeholder.com/200x150',
    contentCount: 6,
    reactions: 15,
    timestamp: Date.now() - 5400000,
  },
];

const categories = [
  { id: 'all', name: 'All', icon: '🌍' },
  { id: 'travel', name: 'Travel', icon: '✈️' },
  { id: 'food', name: 'Food', icon: '🍔' },
  { id: 'fitness', name: 'Fitness', icon: '💪' },
  { id: 'music', name: 'Music', icon: '🎵' },
  { id: 'art', name: 'Art', icon: '🎨' },
];

export default function GlobalLoopRoomScreen() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('Around the World');
  const navigation = useNavigation();

  const filteredLoops = selectedCategory === 'all' 
    ? mockGlobalLoops 
    : mockGlobalLoops.filter(loop => loop.category.toLowerCase() === selectedCategory);

  const handleRemix = (loopId: string) => {
    Alert.alert(
      'Remix Loop',
      'Do you want to remix this loop into your own?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remix', 
          onPress: () => navigation.navigate('Remix' as never, { loopId } as never)
        },
      ]
    );
  };

  const handleLocationChange = () => {
    Alert.alert(
      'Change Location',
      'Select a location to see loops from that area',
      [
        { text: 'Around the World', onPress: () => setSelectedLocation('Around the World') },
        { text: 'Your City', onPress: () => setSelectedLocation('Your City') },
        { text: 'Nearby', onPress: () => setSelectedLocation('Nearby') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Global Loop Room</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Location Selector */}
      <View style={styles.locationContainer}>
        <TouchableOpacity style={styles.locationButton} onPress={handleLocationChange}>
          <Text style={styles.locationIcon}>📍</Text>
          <Text style={styles.locationText}>{selectedLocation}</Text>
          <Text style={styles.locationArrow}>▼</Text>
        </TouchableOpacity>
      </View>

      {/* Category Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoryContainer}
        contentContainerStyle={styles.categoryContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryButton,
              selectedCategory === category.id && styles.activeCategory
            ]}
            onPress={() => setSelectedCategory(category.id)}
          >
            <Text style={styles.categoryIcon}>{category.icon}</Text>
            <Text style={[
              styles.categoryText,
              selectedCategory === category.id && styles.activeCategoryText
            ]}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Loops Grid */}
      <ScrollView style={styles.loopsContainer}>
        <Text style={styles.sectionTitle}>
          {selectedLocation} • {filteredLoops.length} loops
        </Text>
        
        <View style={styles.loopsGrid}>
          {filteredLoops.map((loop) => (
            <TouchableOpacity 
              key={loop.id} 
              style={styles.loopCard}
              onPress={() => handleRemix(loop.id)}
            >
              <Image source={{ uri: loop.thumbnail }} style={styles.loopThumbnail} />
              
              <View style={styles.loopOverlay}>
                <View style={styles.loopHeader}>
                  <Image source={{ uri: loop.userAvatar }} style={styles.userAvatar} />
                  <View style={styles.loopInfo}>
                    <Text style={styles.userName}>{loop.userName}</Text>
                    <Text style={styles.loopLocation}>{loop.location}</Text>
                  </View>
                </View>
                
                <View style={styles.loopStats}>
                  <View style={styles.statItem}>
                    <Text style={styles.statIcon}>📹</Text>
                    <Text style={styles.statText}>{loop.contentCount}</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statIcon}>❤️</Text>
                    <Text style={styles.statText}>{loop.reactions}</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statIcon}>🔄</Text>
                    <Text style={styles.statText}>Remix</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {filteredLoops.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🌍</Text>
            <Text style={styles.emptyTitle}>No loops found</Text>
            <Text style={styles.emptySubtitle}>
              Try changing the category or location
            </Text>
          </View>
        )}
      </ScrollView>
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
  },
  backButton: {
    padding: 10,
  },
  backIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  filterButton: {
    padding: 10,
  },
  filterIcon: {
    fontSize: 20,
    color: '#fff',
  },
  locationContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  locationIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  locationText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
  locationArrow: {
    color: '#666',
    fontSize: 12,
  },
  categoryContainer: {
    marginBottom: 20,
  },
  categoryContent: {
    paddingHorizontal: 20,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
  },
  activeCategory: {
    backgroundColor: '#fff',
  },
  categoryIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  categoryText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  activeCategoryText: {
    color: '#000',
  },
  loopsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  loopsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  loopCard: {
    width: (width - 60) / 2,
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  loopThumbnail: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  loopOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 12,
    padding: 12,
    justifyContent: 'space-between',
  },
  loopHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
  },
  loopInfo: {
    flex: 1,
  },
  userName: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  loopLocation: {
    color: '#666',
    fontSize: 10,
  },
  loopStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  statText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtitle: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
  },
});

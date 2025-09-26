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
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');

interface SavedLoop {
  id: string;
  date: string;
  contentCount: number;
  thumbnail: string;
  reactions: number;
  remixes: number;
}

// Mock data for MVP
const mockSavedLoops: SavedLoop[] = [
  {
    id: '1',
    date: '2024-01-15',
    contentCount: 8,
    thumbnail: 'https://via.placeholder.com/150',
    reactions: 24,
    remixes: 3,
  },
  {
    id: '2',
    date: '2024-01-14',
    contentCount: 12,
    thumbnail: 'https://via.placeholder.com/150',
    reactions: 18,
    remixes: 1,
  },
  {
    id: '3',
    date: '2024-01-13',
    contentCount: 6,
    thumbnail: 'https://via.placeholder.com/150',
    reactions: 15,
    remixes: 2,
  },
];

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const [selectedTab, setSelectedTab] = useState<'loops' | 'stats'>('loops');
  const navigation = useNavigation();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout },
      ]
    );
  };

  const totalLoops = mockSavedLoops.length;
  const totalReactions = mockSavedLoops.reduce((sum, loop) => sum + loop.reactions, 0);
  const totalRemixes = mockSavedLoops.reduce((sum, loop) => sum + loop.remixes, 0);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.searchButton}
          onPress={() => navigation.navigate('GlobalLoopRoom' as never)}
        >
          <Text style={styles.searchIcon}>🔍</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.settingsButton} onPress={handleLogout}>
          <Text style={styles.settingsIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* User Info */}
        <View style={styles.userInfo}>
          <Image source={{ uri: user?.profilePicture }} style={styles.profilePicture} />
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userBio}>{user?.bio}</Text>
          <View style={styles.bioLine} />
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{totalLoops}</Text>
            <Text style={styles.statLabel}>Loops</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{totalReactions}</Text>
            <Text style={styles.statLabel}>Reactions</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{totalRemixes}</Text>
            <Text style={styles.statLabel}>Remixes</Text>
          </View>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, selectedTab === 'loops' && styles.activeTab]}
            onPress={() => setSelectedTab('loops')}
          >
            <Text style={[styles.tabText, selectedTab === 'loops' && styles.activeTabText]}>
              My Loops
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, selectedTab === 'stats' && styles.activeTab]}
            onPress={() => setSelectedTab('stats')}
          >
            <Text style={[styles.tabText, selectedTab === 'stats' && styles.activeTabText]}>
              Stats
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        {selectedTab === 'loops' ? (
          <View style={styles.loopsContainer}>
            <Text style={styles.sectionTitle}>My Loops</Text>
            <View style={styles.loopsGrid}>
              {mockSavedLoops.map((loop) => (
                <TouchableOpacity key={loop.id} style={styles.loopItem}>
                  <Image source={{ uri: loop.thumbnail }} style={styles.loopThumbnail} />
                  <View style={styles.loopOverlay}>
                    <Text style={styles.loopDate}>{loop.date}</Text>
                    <Text style={styles.loopCount}>{loop.contentCount} moments</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : (
          <View style={styles.statsContent}>
            <Text style={styles.sectionTitle}>Your Loop Journey</Text>
            
            <View style={styles.statCard}>
              <Text style={styles.statCardTitle}>This Week</Text>
              <View style={styles.statRow}>
                <Text style={styles.statRowLabel}>Loops Created</Text>
                <Text style={styles.statRowValue}>3</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statRowLabel}>Total Moments</Text>
                <Text style={styles.statRowValue}>26</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statRowLabel}>Reactions Received</Text>
                <Text style={styles.statRowValue}>57</Text>
              </View>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statCardTitle}>All Time</Text>
              <View style={styles.statRow}>
                <Text style={styles.statRowLabel}>Total Loops</Text>
                <Text style={styles.statRowValue}>{totalLoops}</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statRowLabel}>Total Reactions</Text>
                <Text style={styles.statRowValue}>{totalReactions}</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statRowLabel}>Remixes Created</Text>
                <Text style={styles.statRowValue}>{totalRemixes}</Text>
              </View>
            </View>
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
  searchButton: {
    padding: 10,
  },
  searchIcon: {
    fontSize: 20,
    color: '#fff',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  settingsButton: {
    padding: 10,
  },
  settingsIcon: {
    fontSize: 20,
    color: '#fff',
  },
  content: {
    flex: 1,
  },
  userInfo: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  profilePicture: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  userName: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  userBio: {
    color: '#666',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
  },
  bioLine: {
    width: 50,
    height: 2,
    backgroundColor: '#fff',
    borderRadius: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    color: '#666',
    fontSize: 14,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#fff',
  },
  tabText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#fff',
  },
  loopsContainer: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  loopsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  loopItem: {
    width: (width - 60) / 2,
    height: 120,
    borderRadius: 12,
    marginBottom: 16,
    position: 'relative',
  },
  loopThumbnail: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  loopOverlay: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 8,
    padding: 8,
  },
  loopDate: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  loopCount: {
    color: '#666',
    fontSize: 10,
  },
  statsContent: {
    paddingHorizontal: 20,
  },
  statCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  statCardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  statRowLabel: {
    color: '#666',
    fontSize: 14,
  },
  statRowValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

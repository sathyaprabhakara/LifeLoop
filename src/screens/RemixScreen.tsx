import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

interface RemixContent {
  id: string;
  type: 'image' | 'video' | 'audio';
  url: string;
  duration?: number;
  caption?: string;
  timestamp: number;
  isOriginal: boolean;
}

export default function RemixScreen() {
  const [remixContent, setRemixContent] = useState<RemixContent[]>([]);
  const [currentCaption, setCurrentCaption] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const navigation = useNavigation();
  const route = useRoute();

  // Mock original content for remix
  const originalContent: RemixContent = {
    id: 'original-1',
    type: 'video',
    url: 'https://via.placeholder.com/400x600',
    duration: 15,
    caption: 'Morning coffee routine',
    timestamp: Date.now() - 3600000,
    isOriginal: true,
  };

  const handleCapture = async () => {
    // Mock capture logic for MVP
    const newContent: RemixContent = {
      id: Date.now().toString(),
      type: 'video',
      url: 'https://via.placeholder.com/400x600',
      duration: 10,
      caption: currentCaption,
      timestamp: Date.now(),
      isOriginal: false,
    };
    setRemixContent([...remixContent, newContent]);
    setCurrentCaption('');
  };

  const handleSaveRemix = () => {
    if (remixContent.length === 0) {
      Alert.alert('Empty Remix', 'Add some content to your remix first');
      return;
    }
    
    Alert.alert('Remix Saved', 'Your remix has been saved!', [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
  };

  const removeContent = (id: string) => {
    setRemixContent(remixContent.filter(item => item.id !== id));
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.closeButtonText}>×</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Remix</Text>
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveRemix}>
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
      </View>

      {/* Split Content View */}
      <View style={styles.splitContainer}>
        {/* Original Content */}
        <View style={styles.contentSide}>
          <Text style={styles.sideLabel}>Original Loop</Text>
          <View style={styles.contentContainer}>
            {originalContent.type === 'image' ? (
              <Image source={{ uri: originalContent.url }} style={styles.contentImage} />
            ) : (
              <View style={styles.contentPlaceholder}>
                <Text style={styles.placeholderText}>
                  {originalContent.type === 'video' ? '🎥' : '🎤'}
                </Text>
                <Text style={styles.placeholderLabel}>Original</Text>
              </View>
            )}
          </View>
          <Text style={styles.contentCaption}>{originalContent.caption}</Text>
        </View>

        {/* Your Remix Content */}
        <View style={styles.contentSide}>
          <Text style={styles.sideLabel}>Your Loop</Text>
          <View style={styles.contentContainer}>
            {remixContent.length > 0 ? (
              remixContent.map((content, index) => (
                <TouchableOpacity
                  key={content.id}
                  style={styles.remixItem}
                  onLongPress={() => removeContent(content.id)}
                >
                  {content.type === 'image' ? (
                    <Image source={{ uri: content.url }} style={styles.remixImage} />
                  ) : (
                    <View style={styles.remixPlaceholder}>
                      <Text style={styles.remixIcon}>
                        {content.type === 'video' ? '🎥' : '🎤'}
                      </Text>
                    </View>
                  )}
                  <Text style={styles.remixTime}>
                    {new Date(content.timestamp).toLocaleTimeString()}
                  </Text>
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.emptyRemix}>
                <Text style={styles.emptyText}>Add your moments</Text>
                <Text style={styles.emptySubtext}>Tap the camera to start</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* Caption Input */}
      <View style={styles.captionContainer}>
        <TextInput
          style={styles.captionInput}
          placeholder="Add caption to your remix"
          value={currentCaption}
          onChangeText={setCurrentCaption}
          placeholderTextColor="#666"
          multiline
        />
        <TouchableOpacity style={styles.emojiButton}>
          <Text style={styles.emojiIcon}>😊</Text>
        </TouchableOpacity>
      </View>

      {/* Capture Button */}
      <View style={styles.captureButtonContainer}>
        <TouchableOpacity
          style={[styles.captureButton, { backgroundColor: isRecording ? '#ff4444' : '#fff' }]}
          onPress={handleCapture}
        >
          <Text style={[styles.captureButtonText, { color: isRecording ? '#fff' : '#000' }]}>
            📷
          </Text>
        </TouchableOpacity>
        <Text style={styles.captureLabel}>Capture your moment</Text>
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
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  saveButtonText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '600',
  },
  splitContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  contentSide: {
    flex: 1,
    marginHorizontal: 5,
  },
  sideLabel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
  },
  contentImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  contentPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
  },
  placeholderText: {
    fontSize: 40,
    marginBottom: 8,
  },
  placeholderLabel: {
    color: '#666',
    fontSize: 12,
  },
  contentCaption: {
    color: '#666',
    fontSize: 12,
    textAlign: 'center',
  },
  remixItem: {
    marginBottom: 8,
    position: 'relative',
  },
  remixImage: {
    width: '100%',
    height: 60,
    borderRadius: 8,
  },
  remixPlaceholder: {
    width: '100%',
    height: 60,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  remixIcon: {
    fontSize: 20,
  },
  remixTime: {
    color: '#666',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 4,
  },
  emptyRemix: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#666',
    fontSize: 16,
    marginBottom: 4,
  },
  emptySubtext: {
    color: '#444',
    fontSize: 12,
  },
  captionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  captionInput: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    padding: 15,
    color: '#fff',
    fontSize: 16,
    marginRight: 10,
    maxHeight: 100,
  },
  emojiButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiIcon: {
    fontSize: 20,
  },
  captureButtonContainer: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  captureButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  captureButtonText: {
    fontSize: 24,
  },
  captureLabel: {
    color: '#666',
    fontSize: 12,
  },
});

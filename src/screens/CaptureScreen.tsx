import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import * as Camera from 'expo-camera';

const { width, height } = Dimensions.get('window');

interface LoopContent {
  id: string;
  type: 'image' | 'video' | 'audio';
  url: string;
  duration?: number;
  caption?: string;
  timestamp: number;
}

export default function CaptureScreen() {
  const [captureMode, setCaptureMode] = useState<'photo' | 'video' | 'audio'>('photo');
  const [loopContent, setLoopContent] = useState<LoopContent[]>([]);
  const [currentCaption, setCurrentCaption] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const navigation = useNavigation();

  const handleCapture = async () => {
    try {
      if (captureMode === 'photo') {
        const result = await ImagePicker.launchCameraAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [9, 16],
          quality: 0.8,
        });

        if (!result.canceled && result.assets[0]) {
          const newContent: LoopContent = {
            id: Date.now().toString(),
            type: 'image',
            url: result.assets[0].uri,
            caption: currentCaption,
            timestamp: Date.now(),
          };
          setLoopContent([...loopContent, newContent]);
          setCurrentCaption('');
        }
      } else if (captureMode === 'video') {
        const result = await ImagePicker.launchCameraAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Videos,
          allowsEditing: true,
          aspect: [9, 16],
          quality: 0.8,
          videoMaxDuration: 20,
        });

        if (!result.canceled && result.assets[0]) {
          const newContent: LoopContent = {
            id: Date.now().toString(),
            type: 'video',
            url: result.assets[0].uri,
            duration: result.assets[0].duration,
            caption: currentCaption,
            timestamp: Date.now(),
          };
          setLoopContent([...loopContent, newContent]);
          setCurrentCaption('');
        }
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to capture media');
      console.error('Capture error:', error);
    }
  };

  const handleGalleryPick = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        aspect: [9, 16],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const newContent: LoopContent = {
          id: Date.now().toString(),
          type: result.assets[0].type === 'image' ? 'image' : 'video',
          url: result.assets[0].uri,
          duration: result.assets[0].duration,
          caption: currentCaption,
          timestamp: Date.now(),
        };
        setLoopContent([...loopContent, newContent]);
        setCurrentCaption('');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick media from gallery');
      console.error('Gallery pick error:', error);
    }
  };

  const handleAudioRecord = () => {
    // Mock audio recording for MVP
    const newContent: LoopContent = {
      id: Date.now().toString(),
      type: 'audio',
      url: 'audio-placeholder',
      duration: 10,
      caption: currentCaption,
      timestamp: Date.now(),
    };
    setLoopContent([...loopContent, newContent]);
    setCurrentCaption('');
  };

  const removeContent = (id: string) => {
    setLoopContent(loopContent.filter(item => item.id !== id));
  };

  const saveLoop = () => {
    if (loopContent.length === 0) {
      Alert.alert('Empty Loop', 'Add some content to your loop first');
      return;
    }
    
    // Mock save logic
    Alert.alert('Loop Saved', 'Your loop has been saved!', [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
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
        <Text style={styles.headerTitle}>Capture</Text>
        <TouchableOpacity style={styles.saveButton} onPress={saveLoop}>
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
      </View>

      {/* Camera Preview Area */}
      <View style={styles.cameraContainer}>
        <View style={styles.cameraPlaceholder}>
          <Text style={styles.cameraPlaceholderText}>
            {captureMode === 'photo' ? '📷' : captureMode === 'video' ? '🎥' : '🎤'}
          </Text>
          <Text style={styles.cameraText}>
            {captureMode === 'photo' ? 'Tap to take photo' : 
             captureMode === 'video' ? 'Hold to record video' : 
             'Tap to record audio'}
          </Text>
        </View>
      </View>

      {/* Capture Options */}
      <View style={styles.captureOptions}>
        <TouchableOpacity
          style={[styles.optionButton, captureMode === 'photo' && styles.activeOption]}
          onPress={() => setCaptureMode('photo')}
        >
          <Text style={styles.optionIcon}>📷</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.optionButton, captureMode === 'video' && styles.activeOption]}
          onPress={() => setCaptureMode('video')}
        >
          <Text style={styles.optionIcon}>🎥</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.optionButton, captureMode === 'audio' && styles.activeOption]}
          onPress={() => setCaptureMode('audio')}
        >
          <Text style={styles.optionIcon}>🎤</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.optionButton} onPress={handleGalleryPick}>
          <Text style={styles.optionIcon}>🖼️</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.optionButton}>
          <Text style={styles.optionIcon}>✨</Text>
        </TouchableOpacity>
      </View>

      {/* Caption Input */}
      <View style={styles.captionContainer}>
        <TextInput
          style={styles.captionInput}
          placeholder="Add caption"
          value={currentCaption}
          onChangeText={setCurrentCaption}
          placeholderTextColor="#666"
          multiline
        />
        <TouchableOpacity style={styles.emojiButton}>
          <Text style={styles.emojiIcon}>😊</Text>
        </TouchableOpacity>
      </View>

      {/* Loop Timeline */}
      {loopContent.length > 0 && (
        <View style={styles.timelineContainer}>
          <Text style={styles.timelineTitle}>Your Loop Today</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {loopContent.map((content, index) => (
              <View key={content.id} style={styles.timelineItem}>
                <TouchableOpacity
                  style={styles.timelineContent}
                  onLongPress={() => removeContent(content.id)}
                >
                  {content.type === 'image' ? (
                    <Image source={{ uri: content.url }} style={styles.timelineImage} />
                  ) : (
                    <View style={styles.timelinePlaceholder}>
                      <Text style={styles.timelineIcon}>
                        {content.type === 'video' ? '🎥' : '🎤'}
                      </Text>
                    </View>
                  )}
                  <Text style={styles.timelineTime}>
                    {new Date(content.timestamp).toLocaleTimeString()}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Capture Button */}
      <View style={styles.captureButtonContainer}>
        <TouchableOpacity
          style={[styles.captureButton, { backgroundColor: isRecording ? '#ff4444' : '#fff' }]}
          onPress={captureMode === 'audio' ? handleAudioRecord : handleCapture}
        >
          <Text style={[styles.captureButtonText, { color: isRecording ? '#fff' : '#000' }]}>
            {captureMode === 'photo' ? '📷' : captureMode === 'video' ? '🎥' : '🎤'}
          </Text>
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
  cameraContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  cameraPlaceholder: {
    width: width - 40,
    height: height * 0.4,
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraPlaceholderText: {
    fontSize: 60,
    marginBottom: 10,
  },
  cameraText: {
    color: '#666',
    fontSize: 16,
    textAlign: 'center',
  },
  captureOptions: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  optionButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  activeOption: {
    backgroundColor: '#fff',
  },
  optionIcon: {
    fontSize: 24,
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
  timelineContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  timelineTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  timelineItem: {
    marginRight: 10,
  },
  timelineContent: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  timelineImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  timelinePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timelineIcon: {
    fontSize: 24,
  },
  timelineTime: {
    color: '#666',
    fontSize: 10,
    textAlign: 'center',
  },
  captureButtonContainer: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButtonText: {
    fontSize: 30,
  },
});

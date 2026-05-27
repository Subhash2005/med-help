import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, SafeAreaView, ActivityIndicator, ScrollView, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { analyzeImagePayload } from '../services/aiService';

export default function ScannerScreen() {
  const [imageUri, setImageUri] = useState(null);
  const [base64Image, setBase64Image] = useState(null);
  const [resultText, setResultText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState('prescription'); // 'prescription' or 'pill'
  const [language, setLanguage] = useState('English');

  const pickImage = async (useCamera) => {
    let permissionResult;
    if (useCamera) {
      permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    } else {
      permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    }

    if (permissionResult.granted === false) {
      Alert.alert('Permission to access camera/gallery is required!');
      return;
    }

    const result = await (useCamera ? ImagePicker.launchCameraAsync : ImagePicker.launchImageLibraryAsync)({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.5,
      base64: true, // We need base64 to send to Gemini
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setBase64Image(result.assets[0].base64);
      setResultText('');
    }
  };

  const handleAnalyze = async () => {
    if (!base64Image) return;

    setIsLoading(true);
    setResultText('');
    
    try {
      const analysis = await analyzeImagePayload(base64Image, mode, language);
      setResultText(analysis);
    } catch (error) {
      Alert.alert("Analysis Error", error.message || "Failed to analyze image.");
    } finally {
      setIsLoading(false);
    }
  };

  const toggleLanguage = () => {
    const langs = ['English', 'Tamil', 'Hindi', 'Spanish'];
    const currentIndex = langs.indexOf(language);
    const nextIndex = (currentIndex + 1) % langs.length;
    setLanguage(langs[nextIndex]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.header}>
          <Text style={styles.title}>Intelligent Scanner</Text>
          <Text style={styles.subtitle}>Scan a messy prescription or an unknown pill, and the system will analyze it.</Text>
        </View>

        <View style={styles.controlsRow}>
          <TouchableOpacity 
            style={[styles.toggleButton, mode === 'prescription' && styles.activeToggle]}
            onPress={() => setMode('prescription')}
          >
            <Text style={[styles.toggleText, mode === 'prescription' && styles.activeToggleText]}>Prescription</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.toggleButton, mode === 'pill' && styles.activeToggle]}
            onPress={() => setMode('pill')}
          >
            <Text style={[styles.toggleText, mode === 'pill' && styles.activeToggleText]}>Loose Pill</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.langButton} onPress={toggleLanguage}>
          <Text style={styles.langText}>Translate Output To: {language}</Text>
        </TouchableOpacity>

        <View style={styles.imageContainer}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.image} />
          ) : (
            <View style={styles.placeholderBox}>
              <Text style={styles.placeholderText}>No Image Selected</Text>
            </View>
          )}
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.actionButton} onPress={() => pickImage(true)}>
            <Text style={styles.actionText}>Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => pickImage(false)}>
            <Text style={styles.actionText}>Gallery</Text>
          </TouchableOpacity>
        </View>

        {imageUri && (
          <TouchableOpacity 
            style={[styles.analyzeButton, isLoading && styles.disabledButton]} 
            onPress={handleAnalyze} 
            disabled={isLoading}
          >
            {isLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.analyzeText}>Analyze Image</Text>}
          </TouchableOpacity>
        )}

        {resultText ? (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>Analysis Result:</Text>
            <Text style={styles.resultBody}>{resultText}</Text>
          </View>
        ) : null}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fa' },
  scrollContent: { padding: 16 },
  header: { marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2d3748', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#718096', lineHeight: 20 },
  controlsRow: { flexDirection: 'row', marginBottom: 12 },
  toggleButton: { flex: 1, padding: 12, backgroundColor: '#edf2f7', borderRadius: 8, alignItems: 'center', marginHorizontal: 4 },
  activeToggle: { backgroundColor: '#3182ce' },
  toggleText: { fontSize: 15, fontWeight: '600', color: '#4a5568' },
  activeToggleText: { color: '#fff' },
  langButton: { backgroundColor: '#e2e8f0', padding: 12, borderRadius: 8, alignItems: 'center', marginHorizontal: 4, marginBottom: 20 },
  langText: { fontSize: 15, fontWeight: 'bold', color: '#2d3748' },
  imageContainer: { alignItems: 'center', marginBottom: 20 },
  image: { width: '100%', height: 300, borderRadius: 12, resizeMode: 'cover' },
  placeholderBox: { width: '100%', height: 200, backgroundColor: '#e2e8f0', borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#cbd5e0', borderStyle: 'dashed' },
  placeholderText: { color: '#a0aec0', fontSize: 16 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  actionButton: { flex: 1, backgroundColor: '#fff', padding: 14, borderRadius: 8, marginHorizontal: 4, alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 2 },
  actionText: { fontSize: 16, fontWeight: '600', color: '#3182ce' },
  analyzeButton: { backgroundColor: '#38a169', padding: 16, borderRadius: 8, alignItems: 'center', elevation: 3, marginBottom: 20 },
  disabledButton: { backgroundColor: '#9ae6b4' },
  analyzeText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  resultCard: { backgroundColor: '#fff', padding: 16, borderRadius: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, borderLeftWidth: 4, borderLeftColor: '#3182ce', marginBottom: 40 },
  resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#2d3748', marginBottom: 12 },
  resultBody: { fontSize: 15, color: '#4a5568', lineHeight: 24 }
});

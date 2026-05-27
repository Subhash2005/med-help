import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, SafeAreaView, ActivityIndicator, Alert } from 'react-native';
import { checkInteractions } from '../services/aiService';

export default function PillboxScreen() {
  const [drugInput, setDrugInput] = useState('');
  const [drugs, setDrugs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [interactionResult, setInteractionResult] = useState(null);

  const addDrug = () => {
    if (drugInput.trim() && !drugs.includes(drugInput.trim())) {
      setDrugs([...drugs, drugInput.trim()]);
      setDrugInput('');
      setInteractionResult(null); // Reset results when list changes
    }
  };

  const removeDrug = (index) => {
    const newDrugs = [...drugs];
    newDrugs.splice(index, 1);
    setDrugs(newDrugs);
    setInteractionResult(null);
  };

  const handleCheckInteractions = async () => {
    if (drugs.length < 2) {
      Alert.alert("Notice", "Please add at least 2 medications to check for interactions.");
      return;
    }

    setIsLoading(true);
    try {
      const result = await checkInteractions(drugs);
      setInteractionResult(result);
    } catch (error) {
      Alert.alert("Error", error.message || "Failed to check interactions.");
    } finally {
      setIsLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    const lowerSev = severity.toLowerCase();
    if (lowerSev.includes('safe')) return '#38a169'; // Green
    if (lowerSev.includes('minor')) return '#d69e2e'; // Yellow
    if (lowerSev.includes('moderate')) return '#dd6b20'; // Orange
    if (lowerSev.includes('severe')) return '#e53e3e'; // Red
    return '#718096'; // Gray
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Virtual Pillbox</Text>
        <Text style={styles.subtitle}>Add your current medications to check for dangerous interactions.</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="e.g. Aspirin, Lisinopril..."
          value={drugInput}
          onChangeText={setDrugInput}
          onSubmitEditing={addDrug}
        />
        <TouchableOpacity style={styles.addButton} onPress={addDrug}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.pillListContainer}>
        {drugs.map((drug, index) => (
          <View key={index} style={styles.pillBadge}>
            <Text style={styles.pillText}>{drug}</Text>
            <TouchableOpacity onPress={() => removeDrug(index)}>
              <Text style={styles.pillRemove}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.actionContainer}>
        <TouchableOpacity 
          style={[styles.checkButton, drugs.length < 2 && styles.checkButtonDisabled]} 
          onPress={handleCheckInteractions}
          disabled={isLoading || drugs.length < 2}
        >
          {isLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.checkButtonText}>Check Interactions</Text>}
        </TouchableOpacity>
      </View>

      {interactionResult && (
        <FlatList
          style={styles.resultsContainer}
          data={[]} // Using ListHeaderComponent to render the single object neatly
          ListHeaderComponent={
            <View style={[styles.resultCard, { borderTopColor: getSeverityColor(interactionResult.severity) }]}>
              <Text style={[styles.severityText, { color: getSeverityColor(interactionResult.severity) }]}>
                Severity: {interactionResult.severity}
              </Text>
              
              <Text style={styles.sectionTitle}>Identified Interactions:</Text>
              {interactionResult.interactions.map((item, idx) => (
                <Text key={idx} style={styles.resultText}>{String(item).replace(/[*]/g, '')}</Text>
              ))}

              <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Medical Recommendation:</Text>
              <Text style={styles.resultText}>{String(interactionResult.recommendation).replace(/[*]/g, '')}</Text>
              
              <Text style={styles.disclaimerText}>
                ⚠️ This is an automated analysis and not professional medical advice. Always consult your doctor before changing your medication regimen.
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fa' },
  header: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#2d3748', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#718096', lineHeight: 20 },
  inputContainer: { flexDirection: 'row', padding: 16 },
  textInput: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#cbd5e0', borderRadius: 8, paddingHorizontal: 16, fontSize: 16, height: 50 },
  addButton: { backgroundColor: '#3182ce', paddingHorizontal: 20, justifyContent: 'center', borderRadius: 8, marginLeft: 10 },
  addButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  pillListContainer: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, paddingBottom: 16 },
  pillBadge: { flexDirection: 'row', backgroundColor: '#ebf8ff', borderColor: '#bee3f8', borderWidth: 1, borderRadius: 20, paddingVertical: 8, paddingHorizontal: 12, marginRight: 8, marginBottom: 8, alignItems: 'center' },
  pillText: { color: '#2b6cb0', fontSize: 15, fontWeight: '600', marginRight: 8 },
  pillRemove: { color: '#c53030', fontSize: 16, fontWeight: 'bold' },
  actionContainer: { paddingHorizontal: 16, paddingBottom: 16 },
  checkButton: { backgroundColor: '#e53e3e', paddingVertical: 16, borderRadius: 8, alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  checkButtonDisabled: { backgroundColor: '#fc8181', elevation: 0 },
  checkButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  resultsContainer: { paddingHorizontal: 16 },
  resultCard: { backgroundColor: '#fff', padding: 20, borderRadius: 12, borderTopWidth: 6, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2, marginBottom: 40 },
  severityText: { fontSize: 20, fontWeight: 'bold', marginBottom: 16, textTransform: 'uppercase' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#2d3748', marginBottom: 8 },
  resultText: { fontSize: 15, color: '#4a5568', lineHeight: 22, marginBottom: 6 },
  disclaimerText: { fontSize: 12, color: '#a0aec0', fontStyle: 'italic', marginTop: 24, textAlign: 'center' }
});

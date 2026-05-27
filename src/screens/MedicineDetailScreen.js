import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView } from 'react-native';

export default function MedicineDetailScreen({ route }) {
  const { medicine, role } = route.params;

  const roleData = medicine[role] || {};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerCard}>
          <Text style={styles.medicineName}>{medicine.name}</Text>
          <Text style={styles.roleBadge}>Viewing as: {role.charAt(0).toUpperCase() + role.slice(1)}</Text>
        </View>

        {medicine.genericsAndCost && (
          <View style={[styles.detailCard, styles.genericCard]}>
            <Text style={styles.detailTitle}>Generics & Cost Saving Alternatives</Text>
            <Text style={styles.detailValue}>{String(medicine.genericsAndCost).replace(/[*]/g, '')}</Text>
          </View>
        )}

        {Object.keys(roleData).length === 0 ? (
          <View style={styles.detailCard}>
            <Text style={styles.detailValue}>No specific data found for this role.</Text>
          </View>
        ) : (
          Object.entries(roleData).map(([key, value]) => (
            <View key={key} style={styles.detailCard}>
              <Text style={styles.detailTitle}>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</Text>
              <Text style={styles.detailValue}>{String(value).replace(/[*]/g, '')}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  scrollContent: {
    padding: 16,
  },
  headerCard: {
    backgroundColor: '#3182ce',
    padding: 24,
    borderRadius: 16,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#3182ce',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  medicineName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  roleBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  detailCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: '#3182ce',
  },
  genericCard: {
    borderLeftColor: '#38a169',
    backgroundColor: '#f0fff4',
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2d3748',
    marginBottom: 8,
  },
  detailValue: {
    fontSize: 15,
    color: '#4a5568',
    lineHeight: 22,
  }
});

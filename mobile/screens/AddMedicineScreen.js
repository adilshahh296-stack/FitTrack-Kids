import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import axios from 'axios';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';

const API_URL = 'http://localhost:5000/api';

export default function AddMedicineScreen({ navigation }) {
  const [kidId, setKidId] = useState('');
  const [medicineName, setMedicineName] = useState('');
  const [dose, setDose] = useState('');
  const [unit, setUnit] = useState('mg');
  const [frequency, setFrequency] = useState('daily');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAddMedicine = async () => {
    if (!kidId || !medicineName || !dose || !startDate) {
      Alert.alert('Error', 'Please fill in required fields');
      return;
    }

    setLoading(true);
    try {
      const token = await SecureStore.getItemAsync('userToken');
      await axios.post(
        `${API_URL}/health/medicine`,
        {
          kidId,
          medicineName,
          dose,
          unit,
          frequency,
          scheduleTime: ['09:00', '17:00'],
          startDate,
          endDate: endDate || null,
          reason,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      Alert.alert('Success', 'Medicine schedule added');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to add medicine');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Add Medicine</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter Child ID"
          placeholderTextColor={colors.gray}
          value={kidId}
          onChangeText={setKidId}
          editable={!loading}
        />

        <Text style={styles.label}>Medicine Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Amoxicillin"
          placeholderTextColor={colors.gray}
          value={medicineName}
          onChangeText={setMedicineName}
          editable={!loading}
        />

        <View style={styles.rowContainer}>
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Dose"
            placeholderTextColor={colors.gray}
            value={dose}
            onChangeText={setDose}
            editable={!loading}
            keyboardType="numeric"
          />
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Unit"
            placeholderTextColor={colors.gray}
            value={unit}
            onChangeText={setUnit}
            editable={!loading}
          />
        </View>

        <Text style={styles.label}>Frequency</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., daily, twice daily, weekly"
          placeholderTextColor={colors.gray}
          value={frequency}
          onChangeText={setFrequency}
          editable={!loading}
        />

        <Text style={styles.label}>Start Date *</Text>
        <TextInput
          style={styles.input}
          placeholder="YYYY-MM-DD"
          placeholderTextColor={colors.gray}
          value={startDate}
          onChangeText={setStartDate}
          editable={!loading}
        />

        <Text style={styles.label}>End Date (optional)</Text>
        <TextInput
          style={styles.input}
          placeholder="YYYY-MM-DD"
          placeholderTextColor={colors.gray}
          value={endDate}
          onChangeText={setEndDate}
          editable={!loading}
        />

        <Text style={styles.label}>Reason</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Why is this medicine prescribed?"
          placeholderTextColor={colors.gray}
          value={reason}
          onChangeText={setReason}
          editable={!loading}
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleAddMedicine}
          disabled={loading}
        >
          <Text style={styles.buttonText}>{loading ? 'Adding...' : 'Add Medicine'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lighter,
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.dark,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: colors.gray,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.md,
    fontSize: 16,
    color: colors.dark,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    flex: 1,
    marginHorizontal: spacing.sm,
  },
  textArea: {
    textAlignVertical: 'top',
    minHeight: 80,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

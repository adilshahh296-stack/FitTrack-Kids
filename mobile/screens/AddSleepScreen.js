import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import axios from 'axios';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';

const API_URL = 'http://localhost:5000/api';

export default function AddSleepScreen({ navigation }) {
  const [kidId, setKidId] = useState('');
  const [bedTime, setBedTime] = useState('');
  const [wakeTime, setWakeTime] = useState('');
  const [quality, setQuality] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const qualityOptions = ['poor', 'fair', 'good', 'excellent'];

  const handleAddSleep = async () => {
    if (!kidId || !bedTime || !wakeTime) {
      Alert.alert('Error', 'Please fill in required fields');
      return;
    }

    setLoading(true);
    try {
      const token = await SecureStore.getItemAsync('userToken');
      await axios.post(
        `${API_URL}/health/sleep`,
        {
          kidId,
          bedTime,
          wakeTime,
          quality: quality || 'good',
          notes,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      Alert.alert('Success', 'Sleep record added');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to add sleep record');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Log Sleep</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter Child ID"
          placeholderTextColor={colors.gray}
          value={kidId}
          onChangeText={setKidId}
          editable={!loading}
        />

        <Text style={styles.label}>Bed Time</Text>
        <TextInput
          style={styles.input}
          placeholder="YYYY-MM-DD HH:MM (e.g., 2024-01-15 21:00)"
          placeholderTextColor={colors.gray}
          value={bedTime}
          onChangeText={setBedTime}
          editable={!loading}
        />

        <Text style={styles.label}>Wake Time</Text>
        <TextInput
          style={styles.input}
          placeholder="YYYY-MM-DD HH:MM (e.g., 2024-01-16 07:30)"
          placeholderTextColor={colors.gray}
          value={wakeTime}
          onChangeText={setWakeTime}
          editable={!loading}
        />

        <Text style={styles.label}>Sleep Quality</Text>
        <View style={styles.qualityContainer}>
          {qualityOptions.map((q) => (
            <TouchableOpacity
              key={q}
              style={[
                styles.qualityButton,
                quality === q && styles.qualityButtonSelected,
              ]}
              onPress={() => setQuality(q)}
            >
              <Text style={styles.qualityButtonText}>{q}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Notes</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Any notes about sleep..."
          placeholderTextColor={colors.gray}
          value={notes}
          onChangeText={setNotes}
          editable={!loading}
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleAddSleep}
          disabled={loading}
        >
          <Text style={styles.buttonText}>{loading ? 'Adding...' : 'Add Sleep Record'}</Text>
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
  textArea: {
    textAlignVertical: 'top',
    minHeight: 80,
  },
  qualityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  qualityButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    marginHorizontal: spacing.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray,
  },
  qualityButtonSelected: {
    backgroundColor: colors.lightBlue,
    borderColor: colors.primary,
  },
  qualityButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.dark,
    textTransform: 'capitalize',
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

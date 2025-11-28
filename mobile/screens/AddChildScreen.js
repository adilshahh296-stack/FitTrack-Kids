import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import axios from 'axios';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';

const API_URL = 'http://localhost:5000/api';

export default function AddChildScreen({ navigation }) {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bloodType, setBloodType] = useState('');
  const [allergies, setAllergies] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAddChild = async () => {
    if (!name || !dateOfBirth) {
      Alert.alert('Error', 'Name and date of birth are required');
      return;
    }

    setLoading(true);
    try {
      const token = await SecureStore.getItemAsync('userToken');
      await axios.post(
        `${API_URL}/kids`,
        {
          name,
          dateOfBirth: new Date(dateOfBirth),
          gender,
          height: height ? parseInt(height) : null,
          weight: weight ? parseInt(weight) : null,
          bloodType,
          allergies,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      Alert.alert('Success', 'Child added successfully');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to add child');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.sectionTitle}>Child Information</Text>

        <TextInput
          style={styles.input}
          placeholder="Child Name"
          placeholderTextColor={colors.gray}
          value={name}
          onChangeText={setName}
          editable={!loading}
        />

        <TextInput
          style={styles.input}
          placeholder="Date of Birth (YYYY-MM-DD)"
          placeholderTextColor={colors.gray}
          value={dateOfBirth}
          onChangeText={setDateOfBirth}
          editable={!loading}
        />

        <View style={styles.rowContainer}>
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Gender"
            placeholderTextColor={colors.gray}
            value={gender}
            onChangeText={setGender}
            editable={!loading}
          />
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Blood Type"
            placeholderTextColor={colors.gray}
            value={bloodType}
            onChangeText={setBloodType}
            editable={!loading}
          />
        </View>

        <Text style={styles.sectionTitle}>Health Metrics</Text>

        <View style={styles.rowContainer}>
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Height (cm)"
            placeholderTextColor={colors.gray}
            value={height}
            onChangeText={setHeight}
            editable={!loading}
            keyboardType="numeric"
          />
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Weight (kg)"
            placeholderTextColor={colors.gray}
            value={weight}
            onChangeText={setWeight}
            editable={!loading}
            keyboardType="numeric"
          />
        </View>

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Allergies (if any)"
          placeholderTextColor={colors.gray}
          value={allergies}
          onChangeText={setAllergies}
          editable={!loading}
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleAddChild}
          disabled={loading}
        >
          <Text style={styles.buttonText}>{loading ? 'Adding...' : 'Add Child'}</Text>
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
  formContainer: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.dark,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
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

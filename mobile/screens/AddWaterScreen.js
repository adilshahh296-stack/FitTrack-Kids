import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import axios from 'axios';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';

const API_URL = 'http://localhost:5000/api';

export default function AddWaterScreen({ navigation }) {
  const [kidId, setKidId] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const waterAmounts = [200, 300, 500];

  const handleAddWater = async (waterAmount) => {
    if (!kidId) {
      Alert.alert('Error', 'Please select a child first');
      return;
    }

    setLoading(true);
    try {
      const token = await SecureStore.getItemAsync('userToken');
      await axios.post(
        `${API_URL}/health/water`,
        {
          kidId,
          amount: waterAmount,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      Alert.alert('Success', `${waterAmount}ml water logged`);
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to log water');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Log Water Intake</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter Child ID"
          placeholderTextColor={colors.gray}
          value={kidId}
          onChangeText={setKidId}
          editable={!loading}
        />

        <Text style={styles.sectionTitle}>Quick Add</Text>
        <View style={styles.buttonGrid}>
          {waterAmounts.map((amount) => (
            <TouchableOpacity
              key={amount}
              style={[styles.quickButton, { backgroundColor: colors.lightBlue }]}
              onPress={() => handleAddWater(amount)}
              disabled={loading}
            >
              <Text style={styles.quickButtonText}>{amount}ml</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Custom Amount</Text>
        <View style={styles.customContainer}>
          <TextInput
            style={styles.input}
            placeholder="Amount in ml"
            placeholderTextColor={colors.gray}
            value={amount}
            onChangeText={setAmount}
            editable={!loading}
            keyboardType="numeric"
          />

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={() => handleAddWater(parseInt(amount))}
            disabled={loading || !amount}
          >
            <Text style={styles.buttonText}>{loading ? 'Logging...' : 'Log Water'}</Text>
          </TouchableOpacity>
        </View>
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
  buttonGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.lg,
  },
  quickButton: {
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    ...shadows.sm,
  },
  quickButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  customContainer: {
    marginBottom: spacing.lg,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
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

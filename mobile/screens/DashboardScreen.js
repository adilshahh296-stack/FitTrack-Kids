import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, ScrollView, Alert } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import axios from 'axios';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';

const API_URL = 'http://localhost:5000/api';

export default function DashboardScreen({ navigation }) {
  const [kids, setKids] = useState([]);
  const [selectedKid, setSelectedKid] = useState(null);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const getToken = async () => {
      try {
        const userToken = await SecureStore.getItemAsync('userToken');
        setToken(userToken);
        if (userToken) {
          fetchKids(userToken);
        }
      } catch (error) {
        console.log('Error getting token:', error);
      }
    };

    getToken();
  }, []);

  const fetchKids = async (userToken) => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/kids`, {
        headers: { Authorization: `Bearer ${userToken}` },
      });
      setKids(response.data);
      if (response.data.length > 0) {
        setSelectedKid(response.data[0]);
      }
    } catch (error) {
      console.log('Error fetching kids:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderKidCard = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.kidCard,
        selectedKid?._id === item._id && styles.kidCardSelected,
      ]}
      onPress={() => setSelectedKid(item)}
    >
      <Text style={styles.kidName}>{item.name}</Text>
      <Text style={styles.kidAge}>{item.age} years old</Text>
    </TouchableOpacity>
  );

  const renderQuickActions = () => (
    <View style={styles.actionsContainer}>
      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => navigation.navigate('AddWater')}
      >
        <Text style={styles.actionButtonText}>💧 Water</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => navigation.navigate('AddSleep')}
      >
        <Text style={styles.actionButtonText}>😴 Sleep</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => navigation.navigate('AddMedicine')}
      >
        <Text style={styles.actionButtonText}>💊 Medicine</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerSection}>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddChild')}
        >
          <Text style={styles.addButtonText}>+ Add Child</Text>
        </TouchableOpacity>
      </View>

      {kids.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No children added yet</Text>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate('AddChild')}
          >
            <Text style={styles.primaryButtonText}>Add Your First Child</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={kids}
            renderItem={renderKidCard}
            keyExtractor={(item) => item._id}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.kidsList}
            scrollEnabled={false}
          />

          {selectedKid && renderQuickActions()}

          <View style={styles.statsContainer}>
            <View style={[styles.statCard, { backgroundColor: colors.lightBlue }]}>
              <Text style={styles.statLabel}>Today's Water</Text>
              <Text style={styles.statValue}>1.5L</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.pastelPink }]}>
              <Text style={styles.statLabel}>Last Sleep</Text>
              <Text style={styles.statValue}>8h 30m</Text>
            </View>
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lighter,
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.dark,
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
  },
  emptyStateText: {
    fontSize: 16,
    color: colors.dark,
    marginBottom: spacing.md,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  kidsList: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  kidCard: {
    backgroundColor: '#fff',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginRight: spacing.md,
    minWidth: 150,
    ...shadows.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  kidCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.lightBlue,
  },
  kidName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: spacing.sm,
  },
  kidAge: {
    fontSize: 14,
    color: colors.gray,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  actionButton: {
    backgroundColor: '#fff',
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    ...shadows.sm,
    flex: 1,
    marginHorizontal: spacing.sm,
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.dark,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginHorizontal: spacing.sm,
    ...shadows.sm,
  },
  statLabel: {
    fontSize: 12,
    color: colors.dark,
    marginBottom: spacing.sm,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
});

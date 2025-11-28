import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';

export default function ChartsScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Health Charts</Text>
      </View>

      <View style={[styles.chartCard, { backgroundColor: colors.lightBlue }]}>
        <Text style={styles.chartTitle}>Growth Chart</Text>
        <Text style={styles.chartPlaceholder}>Height & Weight Tracking</Text>
        <View style={styles.chart}>
          <Text style={styles.comingSoon}>Chart visualization coming soon</Text>
        </View>
      </View>

      <View style={[styles.chartCard, { backgroundColor: colors.pastelPink }]}>
        <Text style={styles.chartTitle}>Sleep Pattern</Text>
        <Text style={styles.chartPlaceholder}>Last 30 Days</Text>
        <View style={styles.chart}>
          <Text style={styles.comingSoon}>Chart visualization coming soon</Text>
        </View>
      </View>

      <View style={[styles.chartCard, { backgroundColor: colors.pastelGreen }]}>
        <Text style={styles.chartTitle}>Water Intake</Text>
        <Text style={styles.chartPlaceholder}>Daily Progress</Text>
        <View style={styles.chart}>
          <Text style={styles.comingSoon}>Chart visualization coming soon</Text>
        </View>
      </View>

      <View style={[styles.chartCard, { backgroundColor: colors.pastelYellow }]}>
        <Text style={styles.chartTitle}>Medicine Schedule</Text>
        <Text style={styles.chartPlaceholder}>Compliance Tracking</Text>
        <View style={styles.chart}>
          <Text style={styles.comingSoon}>Chart visualization coming soon</Text>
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
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.dark,
  },
  chartCard: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.md,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: spacing.sm,
  },
  chartPlaceholder: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: spacing.md,
  },
  chart: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: borderRadius.md,
    paddingVertical: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  comingSoon: {
    fontSize: 14,
    color: colors.dark,
    fontStyle: 'italic',
  },
});

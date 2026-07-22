import React from 'react';
import { StyleSheet, View, Text, ScrollView, SafeAreaView, Platform, StatusBar } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const HOURLY_FORECAST = [
  { time: 'Now', temp: '24°C', icon: 'wb-sunny', color: '#F59E0B' },
  { time: '12 PM', temp: '26°C', icon: 'wb-sunny', color: '#F59E0B' },
  { time: '1 PM', temp: '27°C', icon: 'wb-cloudy', color: '#38BDF8' },
  { time: '2 PM', temp: '26°C', icon: 'thunderstorm', color: '#818CF8' },
  { time: '3 PM', temp: '24°C', icon: 'grain', color: '#60A5FA' },
  { time: '4 PM', temp: '23°C', icon: 'wb-sunny', color: '#F59E0B' },
  { time: '5 PM', temp: '22°C', icon: 'nights-stay', color: '#A78BFA' },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.locationTitle}>New York</Text>
            <Text style={styles.dateText}>Tuesday, July 21</Text>
          </View>
          <View style={styles.badge}>
            <MaterialIcons name="my-location" size={14} color="#38BDF8" />
            <Text style={styles.badgeText}>Live</Text>
          </View>
        </View>

        {/* Hero Weather Card */}
        <View style={styles.mainCard}>
          <View style={styles.glowBg} />
          <MaterialIcons name="wb-sunny" size={64} color="#F59E0B" style={styles.heroIcon} />
          <Text style={styles.mainTemp}>24°</Text>
          <Text style={styles.conditionText}>Sunny & Clear</Text>
          <View style={styles.highLowRow}>
            <View style={styles.pillTag}>
              <MaterialIcons name="arrow-upward" size={12} color="#EF4444" />
              <Text style={styles.highLowText}>H: 27°</Text>
            </View>
            <View style={styles.pillTag}>
              <MaterialIcons name="arrow-downward" size={12} color="#38BDF8" />
              <Text style={styles.highLowText}>L: 18°</Text>
            </View>
          </View>
        </View>

        {/* Hourly Forecast */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="schedule" size={16} color="#38BDF8" />
            <Text style={styles.sectionTitle}>Hourly Forecast</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hourlyContainer}>
            {HOURLY_FORECAST.map((item, index) => (
              <View key={index} style={[styles.hourlyCard, index === 0 && styles.activeHourlyCard]}>
                <Text style={styles.hourlyTime}>{item.time}</Text>
                <MaterialIcons name={item.icon as any} size={24} color={item.color} style={styles.hourlyIcon} />
                <Text style={styles.hourlyTemp}>{item.temp}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Weather Metrics Grid */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="bar-chart" size={16} color="#818CF8" />
            <Text style={styles.sectionTitle}>Weather Details</Text>
          </View>
          <View style={styles.grid}>
            <View style={styles.metricCard}>
              <View style={[styles.iconCircle, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <MaterialIcons name="water-drop" size={18} color="#38BDF8" />
              </View>
              <Text style={styles.metricLabel}>Humidity</Text>
              <Text style={styles.metricValue}>64%</Text>
            </View>
            <View style={styles.metricCard}>
              <View style={[styles.iconCircle, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
                <MaterialIcons name="air" size={18} color="#10B981" />
              </View>
              <Text style={styles.metricLabel}>Wind Speed</Text>
              <Text style={styles.metricValue}>12 km/h</Text>
            </View>
            <View style={styles.metricCard}>
              <View style={[styles.iconCircle, { backgroundColor: 'rgba(129, 140, 248, 0.15)' }]}>
                <MaterialIcons name="compress" size={18} color="#818CF8" />
              </View>
              <Text style={styles.metricLabel}>Pressure</Text>
              <Text style={styles.metricValue}>1014 hPa</Text>
            </View>
            <View style={styles.metricCard}>
              <View style={[styles.iconCircle, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <MaterialIcons name="visibility" size={18} color="#F59E0B" />
              </View>
              <Text style={styles.metricLabel}>Visibility</Text>
              <Text style={styles.metricValue}>10 km</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 110,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#F8FAFC',
    letterSpacing: 0.3,
  },
  dateText: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    gap: 4,
  },
  badgeText: {
    fontSize: 11,
    color: '#38BDF8',
    fontWeight: '700',
  },
  mainCard: {
    backgroundColor: '#1E293B',
    borderRadius: 22,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#334155',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
    position: 'relative',
    overflow: 'hidden',
  },
  glowBg: {
    position: 'absolute',
    top: -50,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(56, 189, 248, 0.08)',
  },
  heroIcon: {
    marginVertical: 2,
  },
  mainTemp: {
    fontSize: 52,
    fontWeight: '900',
    color: '#F8FAFC',
    marginVertical: 0,
    letterSpacing: -1,
  },
  conditionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#CBD5E1',
    marginBottom: 10,
  },
  highLowRow: {
    flexDirection: 'row',
    gap: 10,
  },
  pillTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    gap: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },
  highLowText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  hourlyContainer: {
    gap: 10,
  },
  hourlyCard: {
    backgroundColor: '#1E293B',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 16,
    alignItems: 'center',
    width: 68,
    borderWidth: 1,
    borderColor: '#334155',
  },
  activeHourlyCard: {
    borderColor: '#38BDF8',
    backgroundColor: '#1E293B',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  hourlyTime: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '600',
  },
  hourlyIcon: {
    marginVertical: 8,
  },
  hourlyTemp: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  metricCard: {
    backgroundColor: '#1E293B',
    width: '48%',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#334155',
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 8,
    marginBottom: 2,
    fontWeight: '500',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#F8FAFC',
  },
});

import React from 'react';
import { StyleSheet, View, Text, ScrollView, SafeAreaView, Platform, StatusBar } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const WEEKLY_FORECAST = [
  { day: 'Today', condition: 'Sunny', high: '27°', low: '18°', icon: 'wb-sunny', color: '#F59E0B', rain: '10%' },
  { day: 'Wednesday', condition: 'Partly Cloudy', high: '25°', low: '17°', icon: 'wb-cloudy', color: '#94A3B8', rain: '20%' },
  { day: 'Thursday', condition: 'Heavy Rain', high: '21°', low: '15°', icon: 'grain', color: '#60A5FA', rain: '85%' },
  { day: 'Friday', condition: 'Thunderstorm', high: '20°', low: '14°', icon: 'thunderstorm', color: '#818CF8', rain: '90%' },
  { day: 'Saturday', condition: 'Sunny', high: '26°', low: '16°', icon: 'wb-sunny', color: '#F59E0B', rain: '0%' },
  { day: 'Sunday', condition: 'Clear Sky', high: '28°', low: '19°', icon: 'wb-sunny', color: '#F97316', rain: '5%' },
  { day: 'Monday', condition: 'Windy', high: '23°', low: '16°', icon: 'air', color: '#10B981', rain: '15%' },
];

export default function ForecastScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>7-Day Forecast</Text>
          <Text style={styles.subtitle}>New York, United States</Text>
        </View>

        {/* Highlights Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryItem}>
            <View style={[styles.miniCircle, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
              <MaterialIcons name="wb-sunny" size={20} color="#F59E0B" />
            </View>
            <Text style={styles.summaryLabel}>UV Index</Text>
            <Text style={styles.summaryValue}>6 Mod</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryItem}>
            <View style={[styles.miniCircle, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
              <MaterialIcons name="air" size={20} color="#10B981" />
            </View>
            <Text style={styles.summaryLabel}>Air Quality</Text>
            <Text style={styles.summaryValue}>42 Good</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryItem}>
            <View style={[styles.miniCircle, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <MaterialIcons name="umbrella" size={20} color="#38BDF8" />
            </View>
            <Text style={styles.summaryLabel}>Rain Chance</Text>
            <Text style={styles.summaryValue}>15%</Text>
          </View>
        </View>

        {/* Weekly Forecast List */}
        <View style={styles.sectionHeader}>
          <MaterialIcons name="calendar-today" size={18} color="#38BDF8" />
          <Text style={styles.sectionTitle}>Extended Forecast</Text>
        </View>

        <View style={styles.forecastList}>
          {WEEKLY_FORECAST.map((item, index) => (
            <View key={index} style={styles.forecastItem}>
              <View style={styles.dayCol}>
                <Text style={styles.dayText}>{item.day}</Text>
                <Text style={styles.conditionSub}>{item.condition}</Text>
              </View>

              <View style={styles.iconCol}>
                <MaterialIcons name={item.icon as any} size={24} color={item.color} />
                {item.rain !== '0%' && (
                  <Text style={styles.rainText}>{item.rain}</Text>
                )}
              </View>

              <View style={styles.tempRangeCol}>
                <Text style={styles.lowTemp}>{item.low}</Text>
                <View style={styles.barBackground}>
                  <View style={styles.barFill} />
                </View>
                <Text style={styles.highTemp}>{item.high}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Sun & Moon Times */}
        <View style={styles.sectionHeader}>
          <MaterialIcons name="wb-twilight" size={18} color="#F59E0B" />
          <Text style={styles.sectionTitle}>Sun & Moon</Text>
        </View>

        <View style={styles.sunCard}>
          <View style={styles.sunItem}>
            <View style={[styles.miniCircle, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
              <MaterialIcons name="wb-twilight" size={24} color="#F59E0B" />
            </View>
            <View>
              <Text style={styles.sunLabel}>Sunrise</Text>
              <Text style={styles.sunTime}>5:45 AM</Text>
            </View>
          </View>
          <View style={styles.sunItem}>
            <View style={[styles.miniCircle, { backgroundColor: 'rgba(129, 140, 248, 0.15)' }]}>
              <MaterialIcons name="nights-stay" size={24} color="#818CF8" />
            </View>
            <View>
              <Text style={styles.sunLabel}>Sunset</Text>
              <Text style={styles.sunTime}>8:22 PM</Text>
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
    marginTop: 10,
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#F8FAFC',
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  summaryCard: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#334155',
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  miniCircle: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryLabel: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  divider: {
    width: 1,
    height: 36,
    backgroundColor: '#334155',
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
  forecastList: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#334155',
    gap: 12,
    marginBottom: 18,
  },
  forecastItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dayCol: {
    width: 90,
  },
  dayText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  conditionSub: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  iconCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    width: 60,
  },
  rainText: {
    fontSize: 10,
    color: '#38BDF8',
    fontWeight: '700',
  },
  tempRangeCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
    justifyContent: 'flex-end',
  },
  lowTemp: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
    width: 24,
    textAlign: 'right',
  },
  highTemp: {
    fontSize: 12,
    color: '#F8FAFC',
    fontWeight: '700',
    width: 24,
  },
  barBackground: {
    height: 5,
    width: 44,
    backgroundColor: '#0F172A',
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    width: '65%',
    backgroundColor: '#38BDF8',
    borderRadius: 3,
    marginLeft: '20%',
  },
  sunCard: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: '#334155',
  },
  sunItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sunLabel: {
    fontSize: 11,
    color: '#94A3B8',
  },
  sunTime: {
    fontSize: 14,
    fontWeight: '800',
    color: '#F8FAFC',
    marginTop: 1,
  },
});

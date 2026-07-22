import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Switch, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function SettingsScreen() {
  const [unitCelsius, setUnitCelsius] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [severeAlerts, setSevereAlerts] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Customize app preferences</Text>
        </View>

        {/* Units Section */}
        <Text style={styles.sectionTitle}>Units & Measurement</Text>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <View style={[styles.iconCircle, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <MaterialIcons name="thermostat" size={22} color="#38BDF8" />
              </View>
              <View>
                <Text style={styles.settingLabel}>Temperature Unit</Text>
                <Text style={styles.settingSub}>{unitCelsius ? 'Celsius (°C)' : 'Fahrenheit (°F)'}</Text>
              </View>
            </View>
            <Switch
              value={unitCelsius}
              onValueChange={setUnitCelsius}
              trackColor={{ false: '#334155', true: '#38BDF8' }}
              thumbColor="#F8FAFC"
            />
          </View>
        </View>

        {/* Notifications Section */}
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <View style={[styles.iconCircle, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <MaterialIcons name="notifications" size={22} color="#F59E0B" />
              </View>
              <View>
                <Text style={styles.settingLabel}>Daily Summary</Text>
                <Text style={styles.settingSub}>Receive morning weather updates</Text>
              </View>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#334155', true: '#10B981' }}
              thumbColor="#F8FAFC"
            />
          </View>

          <View style={styles.rowDivider} />

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <View style={[styles.iconCircle, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
                <MaterialIcons name="warning" size={22} color="#EF4444" />
              </View>
              <View>
                <Text style={styles.settingLabel}>Severe Weather Alerts</Text>
                <Text style={styles.settingSub}>Get notified for storms and rain</Text>
              </View>
            </View>
            <Switch
              value={severeAlerts}
              onValueChange={setSevereAlerts}
              trackColor={{ false: '#334155', true: '#10B981' }}
              thumbColor="#F8FAFC"
            />
          </View>
        </View>

        {/* Location & Privacy */}
        <Text style={styles.sectionTitle}>Permissions & Location</Text>
        <View style={styles.card}>
          <TouchableOpacity style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <View style={[styles.iconCircle, { backgroundColor: 'rgba(129, 140, 248, 0.15)' }]}>
                <MaterialIcons name="location-on" size={22} color="#818CF8" />
              </View>
              <View>
                <Text style={styles.settingLabel}>Location Access</Text>
                <Text style={styles.settingSub}>Always Allowed</Text>
              </View>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* About App */}
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <View style={[styles.iconCircle, { backgroundColor: 'rgba(148, 163, 184, 0.15)' }]}>
                <MaterialIcons name="info" size={22} color="#94A3B8" />
              </View>
              <View>
                <Text style={styles.settingLabel}>Weather App</Text>
                <Text style={styles.settingSub}>Version 1.0.0 (Dark Edition)</Text>
              </View>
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
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F8FAFC',
    marginTop: 14,
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  settingSub: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 1,
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#334155',
    marginLeft: 44,
  },
});

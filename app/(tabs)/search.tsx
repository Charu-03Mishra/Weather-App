import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, FlatList, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const POPULAR_CITIES = [
  { id: '1', city: 'London', country: 'United Kingdom', temp: '19°C', condition: 'Cloudy', icon: 'wb-cloudy', color: '#94A3B8' },
  { id: '2', city: 'Tokyo', country: 'Japan', temp: '28°C', condition: 'Sunny', icon: 'wb-sunny', color: '#F59E0B' },
  { id: '3', city: 'Paris', country: 'France', temp: '22°C', condition: 'Rainy', icon: 'grain', color: '#60A5FA' },
  { id: '4', city: 'Sydney', country: 'Australia', temp: '16°C', condition: 'Clear Sky', icon: 'nights-stay', color: '#818CF8' },
  { id: '5', city: 'Dubai', country: 'United Arab Emirates', temp: '38°C', condition: 'Hot', icon: 'wb-sunny', color: '#F97316' },
];

export default function SearchScreen() {
  const [query, setQuery] = useState('');

  const filteredCities = POPULAR_CITIES.filter(
    (item) =>
      item.city.toLowerCase().includes(query.toLowerCase()) ||
      item.country.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search Location</Text>
        <Text style={styles.subtitle}>Explore real-time weather across cities</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBar}>
        <MaterialIcons name="search" size={18} color="#38BDF8" />
        <TextInput
          style={styles.input}
          placeholder="Search city or country..."
          placeholderTextColor="#64748B"
          value={query}
          onChangeText={setQuery}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <MaterialIcons name="cancel" size={18} color="#94A3B8" />
          </TouchableOpacity>
        )}
      </View>

      {/* Popular / Search List */}
      <Text style={styles.sectionTitle}>{query ? 'Search Results' : 'Popular Cities'}</Text>

      <FlatList
        data={filteredCities}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <MaterialIcons name="search-off" size={40} color="#475569" />
            <Text style={styles.emptyText}>No locations found for "{query}"</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.75} style={styles.cityCard}>
            <View style={styles.cityInfo}>
              <Text style={styles.cityName}>{item.city}</Text>
              <Text style={styles.countryName}>{item.country}</Text>
              <View style={styles.conditionTag}>
                <Text style={styles.conditionText}>{item.condition}</Text>
              </View>
            </View>
            <View style={styles.tempContainer}>
              <MaterialIcons name={item.icon as any} size={28} color={item.color} />
              <Text style={styles.tempText}>{item.temp}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    paddingHorizontal: 16,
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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 18,
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#F8FAFC',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 10,
  },
  listContainer: {
    gap: 10,
    paddingBottom: 110,
  },
  cityCard: {
    backgroundColor: '#1E293B',
    padding: 14,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  cityInfo: {
    flex: 1,
  },
  cityName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  countryName: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
    marginBottom: 6,
  },
  conditionTag: {
    backgroundColor: '#0F172A',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  conditionText: {
    fontSize: 11,
    color: '#38BDF8',
    fontWeight: '600',
  },
  tempContainer: {
    alignItems: 'flex-end',
    gap: 2,
  },
  tempText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#F8FAFC',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
    gap: 10,
  },
  emptyText: {
    fontSize: 13,
    color: '#94A3B8',
  },
});

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { usePoints } from '../context/PointsContext';
import { Ionicons } from '@expo/vector-icons';

const SettingsScreen = () => {
  const { resetPoints } = usePoints();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [location, setLocation] = useState(false);

  useEffect(() => {
    // Load settings from storage
    const loadSettings = async () => {
      try {
        const savedNotifs = await AsyncStorage.getItem('@settings_notifs');
        if (savedNotifs !== null) setNotifications(JSON.parse(savedNotifs));
      } catch (e) {
        console.error('Failed to load settings', e);
      }
    };
    loadSettings();
  }, []);

  const toggleNotifications = async (value: boolean) => {
    setNotifications(value);
    await AsyncStorage.setItem('@settings_notifs', JSON.stringify(value));
  };

  const handleReset = () => {
    Alert.alert(
      'Resetuj punkty',
      'Czy na pewno chcesz wyzerować swoje saldo punktów? Tej operacji nie można cofnąć.',
      [
        { text: 'Anuluj', style: 'cancel' },
        { text: 'Resetuj', style: 'destructive', onPress: resetPoints },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Powiadomienia</Text>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Powiadomienia o promocjach</Text>
          <Switch 
            value={notifications} 
            onValueChange={toggleNotifications}
            trackColor={{ false: '#cbd5e1', true: '#a5b4fc' }}
            thumbColor={notifications ? '#6366f1' : '#f1f5f9'}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Lokalne oferty (GPS)</Text>
          <Switch 
            value={location} 
            onValueChange={setLocation}
            trackColor={{ false: '#cbd5e1', true: '#a5b4fc' }}
            thumbColor={location ? '#6366f1' : '#f1f5f9'}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Wygląd</Text>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Tryb ciemny (Beta)</Text>
          <Switch 
            value={darkMode} 
            onValueChange={setDarkMode}
            trackColor={{ false: '#cbd5e1', true: '#a5b4fc' }}
            thumbColor={darkMode ? '#6366f1' : '#f1f5f9'}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Zarządzanie danymi</Text>
        <TouchableOpacity style={styles.dangerButton} onPress={handleReset}>
          <Ionicons name="trash-outline" size={20} color="#ef4444" style={{ marginRight: 10 }} />
          <Text style={styles.dangerButtonText}>Wyzeruj stan punktów</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.versionText}>Wersja MVP 1.0.0</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  section: {
    backgroundColor: '#ffffff',
    marginTop: 20,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e2e8f0',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6366f1',
    textTransform: 'uppercase',
    marginTop: 15,
    marginBottom: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  rowLabel: {
    fontSize: 16,
    color: '#1e293b',
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },
  dangerButtonText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    padding: 30,
    alignItems: 'center',
  },
  versionText: {
    color: '#94a3b8',
    fontSize: 12,
  },
});

export default SettingsScreen;

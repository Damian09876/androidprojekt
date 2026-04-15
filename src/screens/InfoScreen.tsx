import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const InfoScreen = () => {
  const { width } = useWindowDimensions();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        
        {/* IDEIS LOGO - Placeholder Stylized */}
        <View style={styles.ideisContainer}>
          <View style={styles.ideisBox}>
            <Text style={styles.ideisText}>IDEIS</Text>
          </View>
          <Text style={styles.ideisSub}>Innowacyjne Rozwiązania Edukacyjne</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>O Projekcie</Text>
          <Text style={styles.description}>
            Aplikacja lojalnościowa "Księgarnia" została stworzona jako projekt zaliczeniowy (MVP) 
            w celu demonstracji umiejętności programowania aplikacji mobilnych w technologii React Native.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Autorzy</Text>
          <View style={styles.authorRow}>
            <Ionicons name="person-circle-outline" size={24} color="#6366f1" />
            <Text style={styles.authorName}>Damian Juruś</Text>
          </View>
          <Text style={styles.authorRole}>Programista / Architekt</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Technologie</Text>
          <View style={styles.techStack}>
            <View style={styles.techItem}><Text style={styles.techText}>React Native</Text></View>
            <View style={styles.techItem}><Text style={styles.techText}>Expo</Text></View>
            <View style={styles.techItem}><Text style={styles.techText}>TypeScript</Text></View>
            <View style={styles.techItem}><Text style={styles.techText}>AsyncStorage</Text></View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.copyright}>© 2024 Wszystkie prawa zastrzeżone</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  ideisContainer: {
    alignItems: 'center',
    marginVertical: 40,
  },
  ideisBox: {
    backgroundColor: '#1e293b',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
    borderLeftWidth: 10,
    borderLeftColor: '#6366f1',
  },
  ideisText: {
    color: '#ffffff',
    fontSize: 42,
    fontWeight: 'bold',
    letterSpacing: 8,
  },
  ideisSub: {
    color: '#64748b',
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    width: '100%',
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#eef2ff',
    paddingBottom: 5,
  },
  description: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  authorName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b',
    marginLeft: 10,
  },
  authorRole: {
    fontSize: 14,
    color: '#64748b',
    marginLeft: 34,
  },
  techStack: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  techItem: {
    backgroundColor: '#eef2ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 10,
    marginBottom: 10,
  },
  techText: {
    color: '#6366f1',
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    marginTop: 20,
    marginBottom: 40,
  },
  copyright: {
    color: '#94a3b8',
    fontSize: 12,
  },
});

export default InfoScreen;

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, useWindowDimensions } from 'react-native';
import { usePoints } from '../context/PointsContext';
import { Ionicons } from '@expo/vector-icons';

const HomeScreen = () => {
  const { points, addPoints } = usePoints();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  // Animation for points change
  const animatedValue = useRef(new Animated.Value(1)).current;

  const handleAddPoints = () => {
    addPoints(50);
    // Trigger animation
    Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: 1.2,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={[styles.container, isLandscape && styles.containerLandscape]}>
        
        {/* Points Display */}
        <View style={[styles.pointsCard, isLandscape && styles.pointsCardLandscape]}>
          <Text style={styles.pointsLabel}>Twoje Punkty</Text>
          <Animated.Text style={[styles.pointsValue, { transform: [{ scale: animatedValue }] }]}>
            {points}
          </Animated.Text>
          <Ionicons name="star" size={24} color="#f59e0b" />
        </View>

        {/* Loyalty Card / Barcode */}
        <View style={[styles.barcodeCard, isLandscape && styles.barcodeCardLandscape]}>
          <Text style={styles.cardTitle}>Karta Lojalnościowa</Text>
          <View style={styles.barcodeContainer}>
            {/* Simple barcode representation using Views */}
            <View style={styles.barcodeLines}>
              {[1, 3, 2, 4, 1, 5, 2, 3, 1, 4, 2, 2, 3, 1, 4, 1, 5].map((w, i) => (
                <View key={i} style={[styles.barcodeLine, { width: w * 2 }]} />
              ))}
            </View>
            <Text style={styles.barcodeText}>1234 5678 9012</Text>
          </View>
        </View>

        {/* Action Button */}
        <TouchableOpacity style={[styles.button, isLandscape && styles.buttonLandscape]} onPress={handleAddPoints}>
          <Ionicons name="cart-outline" size={24} color="#ffffff" style={{ marginRight: 10 }} />
          <Text style={styles.buttonText}>Symuluj Zakup (+50 pkt)</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    padding: 20,
    alignItems: 'center',
  },
  containerLandscape: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  pointsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  pointsCardLandscape: {
    width: '45%',
    marginRight: '5%',
    marginBottom: 20,
  },
  pointsLabel: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 10,
  },
  pointsValue: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 5,
  },
  barcodeCard: {
    backgroundColor: '#1e293b',
    borderRadius: 20,
    padding: 20,
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
  },
  barcodeCardLandscape: {
    width: '45%',
    marginBottom: 20,
  },
  cardTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },
  barcodeContainer: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  barcodeLines: {
    flexDirection: 'row',
    height: 60,
    alignItems: 'center',
  },
  barcodeLine: {
    backgroundColor: '#000000',
    height: '100%',
    marginHorizontal: 1,
  },
  barcodeText: {
    marginTop: 10,
    letterSpacing: 4,
    fontSize: 12,
    color: '#1e293b',
  },
  button: {
    backgroundColor: '#6366f1',
    flexDirection: 'row',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  buttonLandscape: {
    width: '95%',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default HomeScreen;

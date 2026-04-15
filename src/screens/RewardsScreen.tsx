import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, useWindowDimensions } from 'react-native';
import { usePoints } from '../context/PointsContext';
import { Ionicons } from '@expo/vector-icons';

const REWARDS = [
  { id: '1', title: 'Wiedźmin: Ostatnie Życzenie', points: 500, category: 'Książka' },
  { id: '2', title: 'Zakładka do książki: Smok', points: 100, category: 'Gadżet' },
  { id: '3', title: 'Kubek Mola Książkowego', points: 250, category: 'Gadżet' },
  { id: '4', title: 'Hobbit, czyli tam i z powrotem', points: 600, category: 'Książka' },
  { id: '5', title: 'Torba bawełniana: I love Books', points: 150, category: 'Gadżet' },
  { id: '6', title: 'Sherlock Holmes: Studium w szkarłacie', points: 450, category: 'Książka' },
];

const RewardsScreen = () => {
  const { points } = usePoints();
  const { width, height } = useWindowDimensions();
  const numColumns = width > height ? 3 : 2;

  const renderItem = ({ item }: { item: typeof REWARDS[0] }) => {
    const canAfford = points >= item.points;

    return (
      <View style={[styles.card, { width: (width - 40 - (numColumns - 1) * 10) / numColumns }]}>
        <View style={styles.iconContainer}>
          <Ionicons name={item.category === 'Książka' ? 'book' : 'gift'} size={40} color="#6366f1" />
        </View>
        <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
        <View style={styles.pointsBadge}>
          <Text style={styles.pointsBadgeText}>{item.points} pkt</Text>
        </View>
        <TouchableOpacity 
          style={[styles.claimButton, !canAfford && styles.disabledButton]}
          onPress={() => alert(canAfford ? 'Nagroda odebrana!' : 'Brak wystarczającej liczby punktów.')}
        >
          <Text style={styles.claimButtonText}>{canAfford ? 'Odbierz' : 'Brakuje pkt'}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Katalog Nagród</Text>
        <View style={styles.currentPoints}>
          <Ionicons name="star" size={16} color="#f59e0b" />
          <Text style={styles.currentPointsText}>{points} pkt</Text>
        </View>
      </View>
      <FlatList
        data={REWARDS}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={numColumns}
        key={numColumns} // Force re-render on orientation change
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  currentPoints: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  currentPointsText: {
    marginLeft: 5,
    fontWeight: 'bold',
    color: '#92400e',
  },
  list: {
    padding: 15,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    marginHorizontal: 5,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  iconContainer: {
    backgroundColor: '#eef2ff',
    padding: 15,
    borderRadius: 50,
    marginBottom: 10,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    textAlign: 'center',
    height: 40,
    marginBottom: 10,
  },
  pointsBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 15,
  },
  pointsBadgeText: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '700',
  },
  claimButton: {
    backgroundColor: '#6366f1',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#cbd5e1',
  },
  claimButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default RewardsScreen;

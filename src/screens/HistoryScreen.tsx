import React from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHistory } from '../context/HistoryContext';
import type { HistoryItem } from '../types';
import { theme } from '../theme';

export default function HistoryScreen() {
  const { items, isLoading, clearHistory } = useHistory();

  const handleClear = () => {
    Alert.alert("Vider l'historique", 'Cette action est irréversible.', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Vider', style: 'destructive', onPress: clearHistory },
    ]);
  };

  const renderItem = ({ item }: { item: HistoryItem }) => (
    <View style={styles.row}>
      <Ionicons
        name={item.type === 'scan' ? 'scan-outline' : 'qr-code-outline'}
        size={20}
        color={theme.accent}
      />
      <View style={styles.rowText}>
        <Text style={styles.content} numberOfLines={1}>
          {item.content}
        </Text>
        <Text style={styles.date}>{new Date(item.createdAt).toLocaleString('fr-FR')}</Text>
      </View>
    </View>
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>Chargement…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={items.length === 0 ? styles.center : styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aucun scan ou QR code généré pour l'instant.</Text>
        }
      />
      {items.length > 0 && (
        <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
          <Text style={styles.clearButtonText}>Vider l'historique</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  list: { padding: 16, gap: 10 },
  center: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  emptyText: { color: theme.muted, textAlign: 'center' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: theme.card,
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  rowText: { flex: 1 },
  content: { color: theme.text, fontSize: 15, fontWeight: '500' },
  date: { color: theme.muted, fontSize: 12, marginTop: 2 },
  clearButton: {
    margin: 16,
    backgroundColor: theme.border,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  clearButtonText: { color: theme.danger, fontWeight: '600' },
});

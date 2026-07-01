import React, { useRef, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import ViewShot from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { useHistory } from '../context/HistoryContext';
import { theme } from '../theme';

export default function GenerateScreen() {
  const [text, setText] = useState('');
  const [value, setValue] = useState<string | null>(null);
  const viewShotRef = useRef<ViewShot>(null);
  const { addItem } = useHistory();

  const handleGenerate = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      Alert.alert('Champ vide', 'Merci de saisir un texte ou une URL.');
      return;
    }
    setValue(trimmed);
    addItem('generate', trimmed);
  };

  const handleShare = async () => {
    if (!viewShotRef.current?.capture) return;
    try {
      const uri = await viewShotRef.current.capture();
      const available = await Sharing.isAvailableAsync();
      if (available) {
        await Sharing.shareAsync(uri);
      } else {
        Alert.alert('Partage indisponible', "Le partage n'est pas disponible sur cet appareil.");
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de partager le QR code.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>Texte ou URL à encoder</Text>
      <TextInput
        style={styles.input}
        placeholder="https://exemple.com"
        placeholderTextColor={theme.muted}
        value={text}
        onChangeText={setText}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TouchableOpacity style={styles.button} onPress={handleGenerate}>
        <Text style={styles.buttonText}>Générer le QR code</Text>
      </TouchableOpacity>

      {value && (
        <View style={styles.result}>
          <ViewShot ref={viewShotRef} options={{ format: 'png', quality: 1 }}>
            <View style={styles.qrWrapper}>
              <QRCode value={value} size={220} backgroundColor="#F8FAFC" color="#0B1120" />
            </View>
          </ViewShot>
          <TouchableOpacity style={[styles.button, styles.buttonSecondary]} onPress={handleShare}>
            <Text style={styles.buttonText}>Partager</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: theme.background, padding: 24, gap: 16 },
  label: { color: theme.text, fontSize: 14, marginTop: 12 },
  input: {
    backgroundColor: theme.card,
    color: theme.text,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: theme.border,
  },
  button: {
    backgroundColor: theme.accent,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonSecondary: { backgroundColor: theme.border, marginTop: 16 },
  buttonText: { color: theme.text, fontWeight: '600', fontSize: 15 },
  result: { alignItems: 'center', marginTop: 24, gap: 4 },
  qrWrapper: { backgroundColor: '#F8FAFC', padding: 20, borderRadius: 16 },
});

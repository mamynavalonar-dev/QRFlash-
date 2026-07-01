import React, { useState } from 'react';
import { Alert, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';
import * as Clipboard from 'expo-clipboard';
import { useHistory } from '../context/HistoryContext';
import { theme } from '../theme';

const isUrl = (value: string) => /^https?:\/\//i.test(value);

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedData, setScannedData] = useState<string | null>(null);
  const { addItem } = useHistory();

  const handleScan = ({ data }: BarcodeScanningResult) => {
    if (scannedData) return; // un seul scan traité à la fois
    setScannedData(data);
    addItem('scan', data);
  };

  const handleOpen = async () => {
    if (scannedData && isUrl(scannedData)) {
      await Linking.openURL(scannedData);
    }
  };

  const handleCopy = async () => {
    if (!scannedData) return;
    await Clipboard.setStringAsync(scannedData);
    Alert.alert('Copié', 'Le contenu a été copié dans le presse-papiers.');
  };

  // Permissions pas encore chargées
  if (!permission) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Chargement des permissions…</Text>
      </View>
    );
  }

  // Permission refusée ou pas encore demandée
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>
          L'accès à la caméra est nécessaire pour scanner des QR codes.
        </Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Autoriser la caméra</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={scannedData ? undefined : handleScan}
      />

      {/* Cadre de visée purement visuel */}
      <View style={styles.frame} pointerEvents="none" />

      {scannedData && (
        <View style={styles.resultCard}>
          <Text style={styles.resultLabel}>Contenu détecté</Text>
          <Text style={styles.resultValue} numberOfLines={3}>
            {scannedData}
          </Text>
          <View style={styles.resultActions}>
            {isUrl(scannedData) && (
              <TouchableOpacity style={styles.button} onPress={handleOpen}>
                <Text style={styles.buttonText}>Ouvrir</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity style={[styles.button, styles.buttonSecondary]} onPress={handleCopy}>
              <Text style={styles.buttonText}>Copier</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.buttonSecondary]}
              onPress={() => setScannedData(null)}
            >
              <Text style={styles.buttonText}>Scanner à nouveau</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  center: {
    flex: 1,
    backgroundColor: theme.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 16,
  },
  text: { color: theme.text, textAlign: 'center', fontSize: 16 },
  frame: {
    position: 'absolute',
    top: '28%',
    left: '15%',
    width: '70%',
    height: '30%',
    borderWidth: 2,
    borderColor: theme.accent,
    borderRadius: 16,
  },
  resultCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.card,
    padding: 20,
    paddingBottom: 32,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    gap: 12,
  },
  resultLabel: { color: theme.muted, fontSize: 13 },
  resultValue: { color: theme.text, fontSize: 16, fontWeight: '600' },
  resultActions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 8 },
  button: {
    backgroundColor: theme.accent,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  buttonSecondary: { backgroundColor: theme.border },
  buttonText: { color: theme.text, fontWeight: '600' },
});

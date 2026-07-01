import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HistoryItem, HistoryItemType } from '../types';

const STORAGE_KEY = '@qrflash/history';

export function useScanHistory() {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Chargement initial depuis le stockage local
  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (isMounted && raw) {
          setItems(JSON.parse(raw) as HistoryItem[]);
        }
      } catch (error) {
        console.warn("Impossible de charger l'historique :", error);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  const persist = useCallback(async (next: HistoryItem[]) => {
    setItems(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (error) {
      console.warn("Impossible de sauvegarder l'historique :", error);
    }
  }, []);

  const addItem = useCallback(
    (type: HistoryItemType, content: string) => {
      const newItem: HistoryItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        type,
        content,
        createdAt: new Date().toISOString(),
      };
      // setItems reçoit la valeur la plus récente pour éviter les races
      setItems((current) => {
        const next = [newItem, ...current];
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch((error) =>
          console.warn("Impossible de sauvegarder l'historique :", error)
        );
        return next;
      });
    },
    []
  );

  const clearHistory = useCallback(() => persist([]), [persist]);

  return { items, isLoading, addItem, clearHistory };
}

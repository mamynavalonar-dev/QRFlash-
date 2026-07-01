import React, { createContext, useContext, type ReactNode } from 'react';
import { useScanHistory } from '../hooks/useScanHistory';

type HistoryContextValue = ReturnType<typeof useScanHistory>;

const HistoryContext = createContext<HistoryContextValue | null>(null);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const value = useScanHistory();
  return <HistoryContext.Provider value={value}>{children}</HistoryContext.Provider>;
}

export function useHistory(): HistoryContextValue {
  const ctx = useContext(HistoryContext);
  if (!ctx) {
    throw new Error('useHistory() doit être utilisé à l\'intérieur de <HistoryProvider>.');
  }
  return ctx;
}

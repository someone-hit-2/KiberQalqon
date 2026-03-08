import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type HistoryItem = {
  id: string;
  content: string;
  status: "safe" | "suspicious" | "danger";
  conclusion?: string;
  createdAt: string;
};

type HistoryContextType = {
  items: HistoryItem[];
  addItem: (content: string, status: "safe" | "suspicious" | "danger", conclusion?: string) => void;
  clearHistory: () => void;
  stats: { safe: number; suspicious: number; danger: number };
};

const HistoryContext = createContext<HistoryContextType | null>(null);
const HISTORY_KEY = "@kiber_qalqon_history";

export function HistoryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<HistoryItem[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(HISTORY_KEY).then((raw) => {
      try {
        if (raw) setItems(JSON.parse(raw));
      } catch {}
    });
  }, []);

  const save = useCallback((list: HistoryItem[]) => {
    setItems(list);
    AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(list));
  }, []);

  const addItem = useCallback(
    (content: string, status: "safe" | "suspicious" | "danger", conclusion?: string) => {
      const item: HistoryItem = {
        id: Date.now().toString(),
        content,
        status,
        conclusion,
        createdAt: new Date().toISOString(),
      };
      setItems((prev) => {
        const next = [item, ...prev];
        AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(next));
        return next;
      });
    },
    []
  );

  const clearHistory = useCallback(() => save([]), [save]);

  const stats = items.reduce(
    (a, i) => {
      a[i.status]++;
      return a;
    },
    { safe: 0, suspicious: 0, danger: 0 }
  );

  return (
    <HistoryContext.Provider value={{ items, addItem, clearHistory, stats }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const ctx = useContext(HistoryContext);
  if (!ctx) throw new Error("useHistory must be inside HistoryProvider");
  return ctx;
}

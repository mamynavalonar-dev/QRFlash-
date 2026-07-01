export type HistoryItemType = 'scan' | 'generate';

export interface HistoryItem {
  id: string;
  type: HistoryItemType;
  content: string;
  createdAt: string; // ISO 8601
}

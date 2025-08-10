// Local History Storage System - No external database required
import { HistoryEntry, HistoryStats } from "./schema";

export interface IHistoryStorage {
  // Basic CRUD operations
  saveEntry(entry: Omit<HistoryEntry, "id" | "timestamp">): Promise<HistoryEntry>;
  getEntries(limit?: number, offset?: number): Promise<HistoryEntry[]>;
  getEntry(id: string): Promise<HistoryEntry | null>;
  updateEntry(id: string, updates: Partial<HistoryEntry>): Promise<HistoryEntry | null>;
  deleteEntry(id: string): Promise<boolean>;
  
  // Search and filter
  searchEntries(query: string): Promise<HistoryEntry[]>;
  getEntriesBySubject(subject: string): Promise<HistoryEntry[]>;
  getFavoriteEntries(): Promise<HistoryEntry[]>;
  getEntriesByTag(tag: string): Promise<HistoryEntry[]>;
  
  // Statistics
  getStats(): Promise<HistoryStats>;
  getRecentEntries(days: number): Promise<HistoryEntry[]>;
  
  // Bulk operations
  clearHistory(): Promise<void>;
  exportHistory(): Promise<string>;
  importHistory(data: string): Promise<void>;
}

// In-memory implementation with localStorage persistence
export class LocalHistoryStorage implements IHistoryStorage {
  private entries: Map<string, HistoryEntry> = new Map();
  private readonly storageKey = "n8n-experience-history";
  
  constructor() {
    this.loadFromStorage();
  }
  
  private loadFromStorage(): void {
    try {
      if (typeof window === 'undefined') return; // Skip on server
      
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        const data = JSON.parse(stored);
        this.entries = new Map(data.map((entry: HistoryEntry) => [entry.id, entry]));
        console.log(`Loaded ${data.length} entries from localStorage`);
      } else {
        console.log("No history found in localStorage");
      }
    } catch (error) {
      console.warn("Failed to load history from localStorage:", error);
    }
  }
  
  private saveToStorage(): void {
    try {
      if (typeof window === 'undefined') return; // Skip on server
      
      const data = Array.from(this.entries.values());
      localStorage.setItem(this.storageKey, JSON.stringify(data));
      console.log(`Saved ${data.length} entries to localStorage`);
    } catch (error) {
      console.warn("Failed to save history to localStorage:", error);
    }
  }
  
  private generateId(): string {
    return `hist_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  
  async saveEntry(entry: Omit<HistoryEntry, "id" | "timestamp">): Promise<HistoryEntry> {
    const newEntry: HistoryEntry = {
      ...entry,
      id: this.generateId(),
      timestamp: Date.now(),
    };
    
    console.log("Saving new entry:", newEntry);
    this.entries.set(newEntry.id, newEntry);
    this.saveToStorage();
    console.log("Total entries now:", this.entries.size);
    return newEntry;
  }
  
  async getEntries(limit = 50, offset = 0): Promise<HistoryEntry[]> {
    const allEntries = Array.from(this.entries.values())
      .sort((a, b) => b.timestamp - a.timestamp);
    return allEntries.slice(offset, offset + limit);
  }
  
  async getEntry(id: string): Promise<HistoryEntry | null> {
    return this.entries.get(id) || null;
  }
  
  async updateEntry(id: string, updates: Partial<HistoryEntry>): Promise<HistoryEntry | null> {
    const existing = this.entries.get(id);
    if (!existing) return null;
    
    const updated = { ...existing, ...updates };
    this.entries.set(id, updated);
    this.saveToStorage();
    return updated;
  }
  
  async deleteEntry(id: string): Promise<boolean> {
    const deleted = this.entries.delete(id);
    if (deleted) {
      this.saveToStorage();
    }
    return deleted;
  }
  
  async searchEntries(query: string): Promise<HistoryEntry[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.entries.values()).filter(entry =>
      entry.prompt.toLowerCase().includes(lowerQuery) ||
      entry.notes.toLowerCase().includes(lowerQuery) ||
      entry.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    ).sort((a, b) => b.timestamp - a.timestamp);
  }
  
  async getEntriesBySubject(subject: string): Promise<HistoryEntry[]> {
    return Array.from(this.entries.values())
      .filter(entry => entry.subject === subject)
      .sort((a, b) => b.timestamp - a.timestamp);
  }
  
  async getFavoriteEntries(): Promise<HistoryEntry[]> {
    return Array.from(this.entries.values())
      .filter(entry => entry.favorite)
      .sort((a, b) => b.timestamp - a.timestamp);
  }
  
  async getEntriesByTag(tag: string): Promise<HistoryEntry[]> {
    return Array.from(this.entries.values())
      .filter(entry => entry.tags.includes(tag))
      .sort((a, b) => b.timestamp - a.timestamp);
  }
  
  async getStats(): Promise<HistoryStats> {
    const entries = Array.from(this.entries.values());
    const subjectBreakdown: Record<string, number> = {};
    const recentActivity: number[] = [];
    
    // Calculate subject breakdown
    entries.forEach(entry => {
      if (entry.subject) {
        subjectBreakdown[entry.subject] = (subjectBreakdown[entry.subject] || 0) + 1;
      }
    });
    
    // Calculate recent activity (last 7 days)
    const now = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;
    for (let i = 6; i >= 0; i--) {
      const dayStart = now - (i + 1) * dayMs;
      const dayEnd = now - i * dayMs;
      const dayCount = entries.filter(entry => 
        entry.timestamp >= dayStart && entry.timestamp < dayEnd
      ).length;
      recentActivity.push(dayCount);
    }
    
    return {
      totalEntries: entries.length,
      favoriteCount: entries.filter(e => e.favorite).length,
      subjectBreakdown,
      recentActivity,
    };
  }
  
  async getRecentEntries(days: number): Promise<HistoryEntry[]> {
    const cutoff = Date.now() - (days * 24 * 60 * 60 * 1000);
    return Array.from(this.entries.values())
      .filter(entry => entry.timestamp >= cutoff)
      .sort((a, b) => b.timestamp - a.timestamp);
  }
  
  async clearHistory(): Promise<void> {
    this.entries.clear();
    localStorage.removeItem(this.storageKey);
  }
  
  async exportHistory(): Promise<string> {
    const data = Array.from(this.entries.values());
    return JSON.stringify(data, null, 2);
  }
  
  async importHistory(data: string): Promise<void> {
    try {
      const entries: HistoryEntry[] = JSON.parse(data);
      this.entries.clear();
      
      entries.forEach(entry => {
        this.entries.set(entry.id, entry);
      });
      
      this.saveToStorage();
    } catch (error) {
      throw new Error("Invalid history data format");
    }
  }
}

// Export singleton instance
export const historyStorage = new LocalHistoryStorage();
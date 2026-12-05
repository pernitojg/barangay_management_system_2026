import { createContext, useContext, useMemo, useState } from 'react';
import { seedData } from '../data/seed.js';

const DataContext = createContext(null);
const STORAGE_KEY = 'barangay-management-data-v1';
function loadData() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored && typeof stored === 'object') return { ...seedData, ...stored };
  } catch { /* start with the demonstration records if storage is invalid */ }
  return seedData;
}
export function DataProvider({ children }) {
  const [data, setData] = useState(loadData);
  const [activities, setActivities] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bms-activities')) || [{ id: 'a1', text: 'System initialized with demonstration records', date: new Date().toISOString() }]; } catch { return []; }
  });
  const persist = (next) => { setData(next); localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); };
  const recordActivity = (text) => {
    const next = [{ id: crypto.randomUUID(), text, date: new Date().toISOString() }, ...activities].slice(0, 30);
    setActivities(next); localStorage.setItem('bms-activities', JSON.stringify(next));
  };
  const add = (collection, record) => { const next = { ...data, [collection]: [{ ...record, id: crypto.randomUUID() }, ...data[collection]] }; persist(next); recordActivity(`${collectionLabel(collection)} record added`); };
  const update = (collection, id, updates) => { persist({ ...data, [collection]: data[collection].map((item) => item.id === id ? { ...item, ...updates } : item) }); recordActivity(`${collectionLabel(collection)} record updated`); };
  const remove = (collection, id) => { persist({ ...data, [collection]: data[collection].filter((item) => item.id !== id) }); recordActivity(`${collectionLabel(collection)} record deleted`); };
  const value = useMemo(() => ({ data, activities, add, update, remove, recordActivity, replaceData: persist }), [data, activities]);
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
function collectionLabel(key) { return ({ residents: 'Resident', households: 'Household', documents: 'Document request', complaints: 'Complaint', announcements: 'Announcement' })[key] || 'System'; }
export function useData() { const value = useContext(DataContext); if (!value) throw new Error('useData must be used within DataProvider'); return value; }

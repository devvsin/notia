import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Note } from '../types';

const STORAGE_KEY = 'notia_notes';

const SAMPLE_NOTES: Note[] = [
  {
    id: '1',
    title: 'Essay Draft',
    body: 'The relationship between solitude and creativity...',
    color: '#FDF3C5',
    createdAt: new Date().toISOString(),
    isPinned: false,
     category: 'Writing',
     isArchived: false
  },
  {
    id: '2',
    title: 'Morning Routine',
    body: 'Journaling, walk, read.',
    color: '#C5EFE4',
    createdAt: new Date().toISOString(),
    isPinned: false,
    category: 'Personal' ,
    isArchived: false
  },
  {
    id: '3',
    title: 'App Idea',
    body: 'Scan receipts, split by person, Vision API...',
    color: '#DDD5F7',
    createdAt: new Date().toISOString(),
    isPinned: false,
     category: 'Ideas' ,
     isArchived: false
  },
  {
    id: '4',
    title: 'Books to Read',
    body: 'The Body Keeps the Score, Range, Four Thousand Weeks...',
    color: '#F5D0D8',
    createdAt: new Date().toISOString(),
    isPinned: false,
     category: 'Personal' ,
     isArchived: false
  },
  {
    id: '5',
    title: 'Meeting Notes',
    body: 'Q2 roadmap, launch timeline, ownership TBD',
    color: '#D8EDDA',
    createdAt: new Date().toISOString(),
    isPinned: false,
     category: 'Work' ,
     isArchived: false
  },
];

type NotesStore = {
  notes: Note[];
  hydrated: boolean;
  loadNotes: () => Promise<void>;
  addNote: (note: Note) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  pinNote: (id: string) => void;
  archiveNote: (id: string) => void;
  unarchiveNote: (id: string) => void;
};

const saveToStorage = async (notes: Note[]) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (e) {
    console.error('Failed to save notes:', e);
  }
};

export const useNotesStore = create<NotesStore>((set, get) => ({
  notes: [],
  hydrated: false,

  loadNotes: async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        set({ notes: JSON.parse(stored), hydrated: true });
      } else {
        // First time opening the app — load sample notes
        await saveToStorage(SAMPLE_NOTES);
        set({ notes: SAMPLE_NOTES, hydrated: true });
      }
    } catch (e) {
      console.error('Failed to load notes:', e);
      set({ notes: SAMPLE_NOTES, hydrated: true });
    }
  },

  addNote: (note) => {
    const notes = [note, ...get().notes];
    set({ notes });
    saveToStorage(notes);
  },

  updateNote: (id, updates) => {
    const notes = get().notes.map((n) => (n.id === id ? { ...n, ...updates } : n));
    set({ notes });
    saveToStorage(notes);
  },

  deleteNote: (id) => {
    const notes = get().notes.filter((n) => n.id !== id);
    set({ notes });
    saveToStorage(notes);
  },
pinNote: (id) => {
  const updated = get().notes.map((n) =>
    n.id === id ? { ...n, isPinned: !n.isPinned } : n
  );

  const notes = [
    ...updated.filter(n => n.isPinned),
    ...updated.filter(n => !n.isPinned),
  ];

  set({ notes });
  saveToStorage(notes);
},
archiveNote: (id) => {
  const notes = get().notes.map((n) =>
    n.id === id ? { ...n, isArchived: true } : n
  );
  set({ notes });
  saveToStorage(notes);
},

unarchiveNote: (id) => {
  const notes = get().notes.map((n) =>
    n.id === id ? { ...n, isArchived: false } : n
  );
  set({ notes });
  saveToStorage(notes);
},
}));
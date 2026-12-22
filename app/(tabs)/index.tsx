import { useState } from 'react';
import { View, Text, TextInput, ScrollView, FlatList, StyleSheet, TouchableOpacity, Modal, Animated,Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Search, Pin, Archive } from 'lucide-react-native';
import NoteCard from '../../components/NoteCard';
import FAB from '../../components/FAB';
import { useNotesStore } from '../../store/notesStore';

const CHIPS = ['All', 'Writing', 'Ideas', 'Work', 'Personal'];
const SCREEN_WIDTH = Dimensions.get('window').width;

export default function HomeScreen() {
  const router = useRouter();
  const [activeChip, setActiveChip] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const notes = useNotesStore((state) => state.notes);
  const hydrated = useNotesStore((state) => state.hydrated);
  const archived = notes.filter((n) => n.isArchived);
  const [showArchive, setShowArchive] = useState(false);


  // ✅ ONE filter chain — filtered is what everything uses
  const filtered = notes
    .filter((n) => !n.isArchived)
    .filter((n) => activeChip === 'All' || n.category === activeChip)
    .filter((n) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        n.title.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q)
      );
    });

  // ✅ pinned/unpinned split from filtered, not from raw notes
  const pinned = filtered.filter((n) => n.isPinned);
  const unpinned = filtered.filter((n) => !n.isPinned);
  const allNotes = [...pinned, ...unpinned];

  const { unarchiveNote } = useNotesStore();

  if (!hydrated) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Notia</Text>
      </View>
    );
  }

  return (
     <View style={styles.container}>
    
    <View style={styles.titleRow}>
      <Text style={styles.title}>Notia</Text>

      <TouchableOpacity
        style={styles.archiveBtn}
        onPress={() => setShowArchive(true)}
      >
        <Archive size={20} color="#1A1A18" />
      </TouchableOpacity>
    </View>
      {/* Search bar */}
      <View style={styles.searchRow}>
        <Search size={15} color="#AAA" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search notes, tags…"
          placeholderTextColor="#AAA"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Chip filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipScroll}
        contentContainerStyle={{ gap: 6 }}
      >
        {CHIPS.map((chip) => (
          <TouchableOpacity
            key={chip}
            style={[styles.chip, activeChip === chip && styles.chipActive]}
            onPress={() => setActiveChip(chip)}
          >
            <Text style={[styles.chipText, activeChip === chip && styles.chipTextActive]}>
              {chip}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Pinned section label */}
      {pinned.length > 0 && (
        <View style={styles.sectionLabel}>
          <Pin size={11} color="#AAA" />
          <Text style={styles.sectionText}>Pinned</Text>
        </View>
      )}

      {/* Empty state */}
      {allNotes.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No notes found</Text>
          <Text style={styles.emptyBody}>
            {searchQuery
              ? `Nothing matching "${searchQuery}"`
              : 'Tap + to create your first note'}
          </Text>
        </View>
      )}

      {/* Note grid */}
      <FlatList
        data={allNotes}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 10, marginBottom: 10 }}
        contentContainerStyle={{ gap: 10, paddingBottom: 100 }}
        renderItem={({ item }) => (
          <NoteCard
            title={item.title}
            body={item.body}
            color={item.color}
            onPress={() =>
              router.push({
                pathname: '/note',
                params: {
                  id: item.id,
                  title: item.title,
                  body: item.body,
                  color: item.color,
                  category: item.category ?? 'Personal',
                  // ✅ safe toString — won't crash if isPinned is undefined
                  isPinned: (item.isPinned ?? false).toString(),
                },
              })
            }
          />
        )}
      />

      <FAB
        onPress={() =>
          router.push({
            pathname: '/note',
            params: { id: 'new', title: '', body: '', color: '#FDF3C5', category: 'Personal', isPinned: 'false' },
          })
        }
      />

      {/* Archive Sidebar */}
<Modal
  visible={showArchive}
  transparent
  animationType="slide"
  onRequestClose={() => setShowArchive(false)}
>
  <View style={styles.modalOverlay}>
    {/* Backdrop — tap to close */}
    <TouchableOpacity
      style={styles.modalBackdrop}
      activeOpacity={1}
      onPress={() => setShowArchive(false)}
    />

    {/* Sidebar */}
    <View style={styles.sidebar}>
      {/* Header */}
      <View style={styles.sidebarHeader}>
        <View style={styles.sidebarTitleRow}>
          <Archive size={16} color="#1A1A18" />
          <Text style={styles.sidebarTitle}>Archived</Text>
        </View>
        <TouchableOpacity onPress={() => setShowArchive(false)}>
          <Text style={styles.sidebarClose}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {archived.length === 0 ? (
        <View style={styles.sidebarEmpty}>
          <Text style={styles.emptyTitle}>Nothing archived</Text>
          <Text style={styles.emptyBody}>Archived notes will appear here</Text>
        </View>
      ) : (
        <FlatList
          data={archived}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16, gap: 10 }}
          renderItem={({ item }) => (
            <View style={[styles.archivedCard, { backgroundColor: item.color }]}>
              <Text style={styles.archivedCardTitle} numberOfLines={1}>
                {item.title || 'Untitled'}
              </Text>
              <Text style={styles.archivedCardBody} numberOfLines={2}>
                {item.body}
              </Text>
              <TouchableOpacity
                style={styles.unarchiveBtn}
                onPress={() => unarchiveNote(item.id)}
              >
                <Text style={styles.unarchiveBtnText}>Restore</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  </View>
</Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F6F2',
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A18',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#EDECE7',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#1A1A18',
  },
  chipScroll: {
    marginBottom: 12,
    flexGrow: 0,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#EDECE7',
  },
  chipActive: {
    backgroundColor: '#1A1A18',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#555',
  },
  chipTextActive: {
    color: '#fff',
  },
  sectionLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#AAA',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 100,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A18',
    marginBottom: 6,
  },
  emptyBody: {
    fontSize: 13,
    color: '#AAA',
    textAlign: 'center',
  },
  modalOverlay: {
   flex: 1,
  flexDirection: 'row',
  justifyContent: 'flex-end',
  backgroundColor: 'rgba(0,0,0,0.3)',
},
modalBackdrop: {
  position: 'absolute',
  top: 0,
  left: 0,
  bottom: 0,
  width: '22%',
},
sidebar: {
 position: 'absolute',
  top: 0,
  right: 0,
  bottom: 0,
  width: '78%',
  backgroundColor: '#F7F6F2',
  shadowColor: '#000',
  shadowOffset: { width: -2, height: 0 },
  shadowOpacity: 0.15,
  shadowRadius: 10,
  elevation: 16,
},
sidebarHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: 20,
  paddingTop: 56,
  borderBottomWidth: 0.5,
  borderBottomColor: '#E0DFD8',
},
sidebarTitleRow: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
},
sidebarTitle: {
  fontSize: 18,
  fontWeight: '700',
  color: '#1A1A18',
},
sidebarClose: {
  fontSize: 16,
  color: '#AAA',
  padding: 4,
},
sidebarEmpty: {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  gap: 6,
},
archivedCard: {
  borderRadius: 14,
  padding: 14,
},
archivedCardTitle: {
  fontSize: 14,
  fontWeight: '600',
  color: '#1A1A18',
  marginBottom: 4,
  flexShrink: 1,
},
archivedCardBody: {
  fontSize: 12,
  color: '#555',
  lineHeight: 18,
  marginBottom: 10,
},
unarchiveBtn: {
  alignSelf: 'flex-start',
  backgroundColor: 'rgba(0,0,0,0.08)',
  paddingHorizontal: 14,      // ✅ more horizontal padding
  paddingVertical: 6,         // ✅ more vertical padding
  borderRadius: 20,
  minWidth: 70,
},
unarchiveBtnText: {
  fontSize: 11,
  fontWeight: '600',
  color: '#1A1A18',
  textAlign: 'center',
},
titleRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 16,
},
archiveBtn: {
  width: 36,
  height: 36,
  borderRadius: 10,
  backgroundColor: '#EDECE7',
  alignItems: 'center',
  justifyContent: 'center',
},


});
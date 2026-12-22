import { useState } from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Trash2, Pin, Archive } from 'lucide-react-native';
import { useNotesStore } from '../store/notesStore';

const COLORS = ['#FDF3C5', '#C5EFE4', '#DDD5F7', '#F5D0D8', '#D8EDDA', '#FFFFFF'];
const CATEGORIES = ['Personal', 'Writing', 'Ideas', 'Work'];

export default function NoteScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { addNote, updateNote, deleteNote, pinNote, archiveNote } = useNotesStore();


  const isNew = params.id === 'new';

  const [title, setTitle] = useState((params.title as string) || '');
  const [body, setBody] = useState((params.body as string) || '');
  const [color, setColor] = useState((params.color as string) || '#FDF3C5');
  const [category, setCategory] = useState((params.category as string) || 'Personal');
  const [isPinned, setIsPinned] = useState(params.isPinned === 'true');

  const handleSave = () => {
    if (!title.trim() && !body.trim()) {
      router.back();
      return;
    }

    if (isNew) {
      addNote({
        id: Date.now().toString(),
        title,
        body,
        color,
        createdAt: new Date().toISOString(),
        isPinned: false,
        category,        // ✅ uses state, not hardcoded 'All'
        isArchived: false,
      });
    } else {
      updateNote(params.id as string, { title, body, color, category });
    }

    router.back();
  };

  const handleDelete = () => {
    Alert.alert('Delete note', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteNote(params.id as string);
          router.back();
        },
      },
    ]);
  };

  const handleArchive = () => {
    archiveNote(params.id as string);
    router.back();
  };

  return (
    <View style={styles.container}>

      {/* Top bar — all buttons live here */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <ArrowLeft size={20} color="#1A1A18" />
        </TouchableOpacity>

        {/* ✅ All right-side buttons are siblings inside topRight */}
        <View style={styles.topRight}>
          {!isNew && (
            <TouchableOpacity
               onPress={() => {
                pinNote(params.id as string); 
                setIsPinned(!isPinned);     
                }}
              style={styles.iconBtn}
            >
              <Pin size={18} color={isPinned ? '#1A1A18' : '#AAA'} />  
            </TouchableOpacity>
          )}

          {!isNew && (
            <TouchableOpacity onPress={handleArchive} style={styles.iconBtn}>
              <Archive size={18} color="#AAA" />
            </TouchableOpacity>
          )}

          {!isNew && (
            <TouchableOpacity onPress={handleDelete} style={styles.iconBtn}>
              <Trash2 size={18} color="#E05252" />
            </TouchableOpacity>
          )}

          <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
            <Text style={styles.saveText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Color picker */}
      <View style={styles.colorRow}>
        {COLORS.map((c) => (
          <TouchableOpacity
            key={c}
            style={[
              styles.colorDot,
              { backgroundColor: c },
              color === c && styles.colorDotActive,
            ]}
            onPress={() => setColor(c)}
          />
        ))}
      </View>

      {/* Category picker */}
<ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  style={{ flexGrow: 0 }}
  contentContainerStyle={{ gap: 6, paddingBottom: 14 }}
>
  {CATEGORIES.map((cat) => (
    <TouchableOpacity
      key={cat}
      style={[styles.catChip, category === cat && styles.catChipActive]}
      onPress={() => setCategory(cat)}
    >
      <Text style={[styles.catChipText, category === cat && styles.catChipTextActive]}>
        {cat}
      </Text>
    </TouchableOpacity>
  ))}
</ScrollView> 

      {/* Title */}
      <TextInput
        style={styles.titleInput}
        value={title}
        onChangeText={setTitle}
        placeholder="Title"
        placeholderTextColor="#CCC"
        multiline
      />

      {/* Body */}
      <TextInput
        style={styles.bodyInput}
        value={body}
        onChangeText={setBody}
        placeholder="Start writing..."
        placeholderTextColor="#CCC"
        multiline
        textAlignVertical="top"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F6F2',
    paddingTop: 56,
    paddingHorizontal: 20,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    padding: 6,
    borderRadius: 8,
  },
  saveBtn: {
    backgroundColor: '#1A1A18',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 10,
  },
  saveText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  colorRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  colorDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E0DFD8',
  },
  colorDotActive: {
    borderWidth: 2.5,
    borderColor: '#1A1A18',
  },
  titleInput: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A18',
    marginBottom: 14,
    letterSpacing: -0.5,
  },
  bodyInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    lineHeight: 24,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: '#EDECE7',
  },
  catChipActive: {
    backgroundColor: '#1A1A18',
  },
  catChipText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#555',
  },
  catChipTextActive: {
    color: '#fff',
  },
});
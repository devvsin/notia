import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = {
  title: string;
  body: string;
  color: string;
  onPress: () => void;
};

export default function NoteCard({ title, body, color, onPress }: Props) {
  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: color }]} onPress={onPress}>
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <Text style={styles.body} numberOfLines={4}>{body}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 14,
    flex: 1,
    marginBottom: 0,
    minHeight: 80,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A18',
    marginBottom: 5,
  },
  body: {
    fontSize: 12,
    color: '#555',
    lineHeight: 18,
  },
});
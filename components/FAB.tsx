import { TouchableOpacity, StyleSheet } from 'react-native';
import { Plus } from 'lucide-react-native';

export default function FAB({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.fab} onPress={onPress}>
      <Plus color="#fff" size={24} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 20,
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#1A1A18',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
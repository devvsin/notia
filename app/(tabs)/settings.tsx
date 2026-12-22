import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuthStore } from '../../store/authStore';
import { LogOut } from 'lucide-react-native';

export default function SettingsScreen() {
  const { session, signOut } = useAuthStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      {/* Account info */}
      <View style={styles.section}>
        <Text style={styles.label}>Signed in as</Text>
        <Text style={styles.email}>{session?.user?.email}</Text>
      </View>

      {/* Sign out */}
      <TouchableOpacity style={styles.signOutBtn} onPress={signOut}>
        <LogOut size={16} color="#E05252" />
        <Text style={styles.signOutText}>Sign out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F6F2',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A18',
    marginBottom: 32,
  },
  section: {
    backgroundColor: '#EDECE7',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  label: {
    fontSize: 11,
    color: '#AAA',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#1A1A18',
    fontWeight: '500',
  },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#EDECE7',
    borderRadius: 12,
    padding: 16,
  },
  signOutText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E05252',
  },
});
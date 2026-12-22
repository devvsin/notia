import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useNotesStore } from '../store/notesStore';
import { useAuthStore } from '../store/authStore';

export default function Layout() {
  const loadNotes = useNotesStore((state) => state.loadNotes);
  const { session, loading, loadSession } = useAuthStore();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    loadSession();
  }, []);

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!session && !inAuthGroup) {
      // no session — redirect to sign in
      router.replace('/(auth)/signin');
    } else if (session && inAuthGroup) {
      // has session — redirect to home
      router.replace('/(tabs)');
      loadNotes();
    }
  }, [session, loading, segments]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="note" options={{ headerShown: false }} />
    </Stack>
  );
}
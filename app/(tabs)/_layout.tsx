import { Tabs } from 'expo-router';
import { Home, Search, FolderOpen, Settings } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#F7F6F2',
          borderTopColor: '#EDECE7',
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: '#1A1A18',
        tabBarInactiveTintColor: '#AAA',
        tabBarShowLabel: true,
        tabBarLabelStyle: { fontSize: 11 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarIcon: ({ color }) => <Home size={22} color={color} /> }}
      />
      <Tabs.Screen
        name="search"
        options={{ title: 'Search', tabBarIcon: ({ color }) => <Search size={22} color={color} /> }}
      />
      <Tabs.Screen
        name="folders"
        options={{ title: 'Folders', tabBarIcon: ({ color }) => <FolderOpen size={22} color={color} /> }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: 'Settings', tabBarIcon: ({ color }) => <Settings size={22} color={color} /> }}
      />
    </Tabs>
  );
}
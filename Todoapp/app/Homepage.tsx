import { View, Text, FlatList, TouchableOpacity, TextInput, Alert, Image } from "react-native";
import { Plus, Trash, Search, Pencil } from "lucide-react-native"; 
import { useMemo, useState } from "react";
import ModernFooter from "@/components/ModernFooter";
import AppBar from "@/components/AppBar";
import AddNote, { NewNotePayload } from "@/components/AddNote";
import { useTheme } from "@/contexts/ThemeContext";
import { useRouter } from "expo-router";

const initialTodos: NewNotePayload[] = [
  {
    id: "1",
    title: "Kitap oku",
    content: "Günde 30 sayfa",
    category: "kisisel",
    priority: "medium",
    status: "todo",
    createdAt: new Date().toISOString(),
    deadline: "",
    subtasks: [],
    file: null,
  },
  {
    id: "2",
    title: "Spor yap",
    content: "20 dk kardiyo",
    category: "genel",
    priority: "low",
    status: "done",
    createdAt: new Date().toISOString(),
    deadline: "",
    subtasks: [],
    file: null,
  },
];

export default function HomeScreen() {
  const { isDark } = useTheme();
  const router = useRouter();
  const [todos, setTodos] = useState<NewNotePayload[]>(initialTodos);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingNote, setEditingNote] = useState<NewNotePayload | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<{ category: string | null; status: string | null; priority: string | null }>({ category: null, status: null, priority: null });

  const onSave = (note: NewNotePayload) => {
    setTodos((prev) => [note, ...prev]);
  };

  const onUpdate = (note: NewNotePayload) => {
    setTodos((prev) => prev.map((n) => (n.id === note.id ? note : n)));
  };

  const filtered = useMemo(() => {
    return todos.filter((t) => {
      const matchesQuery = !query.trim() || t.title.toLowerCase().includes(query.toLowerCase()) || t.content.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = !filter.category || t.category === filter.category;
      const matchesStatus = !filter.status || t.status === filter.status;
      const matchesPriority = !filter.priority || t.priority === filter.priority;
      return matchesQuery && matchesCategory && matchesStatus && matchesPriority;
    });
  }, [todos, query, filter]);

  const cardColor = (priority: string) => {
    if (priority === "high") return isDark ? "bg-red-900" : "bg-red-100";
    if (priority === "medium") return isDark ? "bg-yellow-900" : "bg-yellow-100";
    return isDark ? "bg-green-900" : "bg-green-100";
  };

  const textColor = isDark ? "text-white" : "text-gray-800";

  const confirmDelete = (id: string) => {
    Alert.alert("Silinsin mi?", "Bu not kalıcı olarak silinecek.", [
      { text: "İptal", style: "cancel" },
      { text: "Sil", style: "destructive", onPress: () => setTodos((prev) => prev.filter((n) => n.id !== id)) },
    ]);
  };

  const startEdit = (note: NewNotePayload) => {
    setEditingNote(note);
    setModalVisible(true);
  };

  const renderItem = ({ item }: { item: NewNotePayload }) => (
    <View className={`p-4 mb-4 rounded-2xl shadow-md ${cardColor(item.priority)}`}>
      <View className="flex-row items-start justify-between">
        <View className="flex-1 mr-3">
          <Text className={`text-lg font-semibold ${textColor}`}>{item.title}</Text>
          <Text className={isDark ? "text-gray-300" : "text-gray-600"}>{item.content}</Text>
          <View className="flex-row flex-wrap mt-2">
            {!!item.category && (
              <Text className={`mr-2 px-2 py-1 rounded-md text-xs ${isDark ? "bg-gray-700 text-gray-200" : "bg-gray-200 text-gray-700"}`}>Kategori: {item.category}</Text>
            )}
            <Text className={`mr-2 px-2 py-1 rounded-md text-xs ${isDark ? "bg-gray-700 text-gray-200" : "bg-gray-200 text-gray-700"}`}>Önem: {item.priority}</Text>
            <Text className={`px-2 py-1 rounded-md text-xs ${isDark ? "bg-gray-700 text-gray-200" : "bg-gray-200 text-gray-700"}`}>Durum: {item.status}</Text>
          </View>
        </View>
        <View className="flex-row gap-2">
          <TouchableOpacity className="w-10 h-10 justify-center items-center rounded-full shadow-lg bg-gray-200 dark:bg-gray-700 mr-2" onPress={() => startEdit(item)}>
            <Pencil color={isDark ? "#E5E7EB" : "#111827"} size={18} />
          </TouchableOpacity>
          <TouchableOpacity className="w-10 h-10 justify-center items-center rounded-full shadow-lg bg-gray-200 dark:bg-gray-700" onPress={() => confirmDelete(item.id)}>
            <Trash color="red" size={18} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View className={`flex-1 ${isDark ? "bg-gray-900" : "bg-gray-50"}`}>
      <AppBar title="Notlarım" subtitle="Günlük notlarınızı yönetin" />

      {/* Profil Kartı */}
      <TouchableOpacity className="mx-4 mb-3 rounded-2xl p-4 flex-row items-center shadow-md bg-white dark:bg-gray-800" onPress={() => router.push('/profilepage')}>
        <Image source={{ uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png' }} className="w-10 h-10 rounded-full mr-3" />
        <View className="flex-1">
          <Text className={isDark ? "text-white" : "text-gray-900"}>Profilim</Text>
          <Text className={isDark ? "text-gray-300" : "text-gray-500"}>Ayarlar ve bilgiler</Text>
        </View>
        <Text className="text-blue-500">Görüntüle</Text>
      </TouchableOpacity>

      {/* Arama Çubuğu */}
      <View className="px-4 mb-2">
        <View className={`flex-row items-center rounded-xl px-3 ${isDark ? "bg-gray-800" : "bg-white"}`}>
          <Search size={18} color={isDark ? "#D1D5DB" : "#6B7280"} />
          <TextInput
            className={`flex-1 px-2 py-2 ${isDark ? "text-white" : "text-gray-900"}`}
            placeholder="Ara (başlık/içerik)"
            placeholderTextColor={isDark ? "#9CA3AF" : "#9CA3AF"}
            value={query}
            onChangeText={setQuery}
          />
        </View>
      </View>

      {/* + Butonu ve Modal */}
      <View className="px-4">
        <TouchableOpacity className="w-10 h-10 rounded-full justify-center items-center shadow-lg bg-blue-500 mb-4" onPress={() => { setEditingNote(null); setModalVisible(true); }}>
          <Plus size={20} color="white" />
        </TouchableOpacity>
        <AddNote modalVisible={modalVisible} setModalVisible={setModalVisible} onSave={onSave} editingNote={editingNote} onUpdate={onUpdate} />
      </View>

      {/* Liste */}
      <View className="flex-1 px-4">
        <FlatList data={filtered} renderItem={renderItem} keyExtractor={(item) => item.id} />
      </View>

      <ModernFooter currentPage="home" />
    </View>
  );
}


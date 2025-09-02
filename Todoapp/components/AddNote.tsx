import React, { useEffect, useState } from "react";
import { Modal, View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { Picker } from "@react-native-picker/picker";
import * as DocumentPicker from "expo-document-picker";
import { Check } from "lucide-react-native";

export type NotePriority = "low" | "medium" | "high";
export type NoteStatus = "todo" | "done" | "overdue";

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface NewNotePayload {
  id: string;
  title: string;
  content: string;
  category: string;
  priority: NotePriority;
  status: NoteStatus;
  createdAt: string;
  deadline?: string;
  subtasks: Subtask[];
  file?: { uri: string; name?: string | null } | null;
}

interface AddNoteProps {
  modalVisible: boolean;
  setModalVisible: (visible: boolean) => void;
  onSave: (note: NewNotePayload) => void;
  editingNote?: NewNotePayload | null;
  onUpdate?: (note: NewNotePayload) => void;
}

const AddNote: React.FC<AddNoteProps> = ({ modalVisible, setModalVisible, onSave, editingNote = null, onUpdate }) => {
  const isEdit = !!editingNote;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<string>("");
  const [priority, setPriority] = useState<NotePriority>("medium");
  const [status, setStatus] = useState<NoteStatus>("todo");
  const [createdAt, setCreatedAt] = useState<string>(new Date().toISOString());
  const [deadline, setDeadline] = useState<string>("");
  const [file, setFile] = useState<any>(null);
  const [subtasks, setSubtasks] = useState<Subtask[]>([]);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState("");
  const [contentLines, setContentLines] = useState<{id: string, text: string, completed: boolean}[]>([]);

  // Tarih seçici için Picker tabanlı alanlar
  const today = new Date();
  const [year, setYear] = useState<number>(today.getFullYear());
  const [month, setMonth] = useState<number>(today.getMonth() + 1);
  const [day, setDay] = useState<number>(today.getDate());

  useEffect(() => {
    if (isEdit && editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setCategory(editingNote.category);
      setPriority(editingNote.priority);
      setStatus(editingNote.status);
      setCreatedAt(editingNote.createdAt);
      setDeadline(editingNote.deadline ?? "");
      setFile(editingNote.file ?? null);
      setSubtasks(editingNote.subtasks ?? []);

      // Content satırlarını düzenleme modunda da işle
      if (editingNote.content) {
        const lines = editingNote.content.split('\n').filter(line => line.trim() !== '');
        const newLines = lines.map((line, index) => ({
          id: `line-${index}`,
          text: line.trim(),
          completed: false // Düzenleme modunda varsayılan olarak tamamlanmamış
        }));
        setContentLines(newLines);
      }

      if (editingNote.deadline) {
        const d = new Date(editingNote.deadline);
        if (!isNaN(d.getTime())) {
          setYear(d.getFullYear());
          setMonth(d.getMonth() + 1);
          setDay(d.getDate());
        }
      }
    } else {
      // Yeni not için varsayılan tarihler
      const now = new Date();
      setYear(now.getFullYear());
      setMonth(now.getMonth() + 1);
      setDay(now.getDate());
      setCreatedAt(now.toISOString());
      setContentLines([]);
    }
  }, [isEdit, editingNote, modalVisible]);

  useEffect(() => {
    // Y/M/D seçiminden deadline ISO-8601 oluştur
    const mm = String(month).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    setDeadline(`${year}-${mm}-${dd}`);
  }, [year, month, day]);

  const pickDocument = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({ multiple: false, copyToCacheDirectory: true, type: "*/*" });
      const picked = (res as any)?.assets?.[0] ?? res;
      if ((picked as any)?.uri) {
        setFile({ uri: (picked as any).uri, name: (picked as any).name ?? "dosya" });
      }
    } catch (err) {
      console.error("Belge seçme hatası:", err);
    }
  };

  const handleAddSubtask = () => {
    if (!newSubtaskTitle.trim()) return;
    setSubtasks((prev) => [...prev, { id: Math.random().toString(36).slice(2), title: newSubtaskTitle.trim(), completed: false }]);
    setNewSubtaskTitle("");
  };

  const toggleSubtask = (id: string) => {
    setSubtasks((prev) => prev.map((s) => (s.id === id ? { ...s, completed: !s.completed } : s)));
  };

  const removeSubtask = (id: string) => {
    setSubtasks((prev) => prev.filter((s) => s.id !== id));
  };

  // Content satırlarını işle
  const handleContentChange = (text: string) => {
    setContent(text);
    const lines = text.split('\n').filter(line => line.trim() !== '');
    const newLines = lines.map((line, index) => ({
      id: `line-${index}`,
      text: line.trim(),
      completed: contentLines.find(l => l.text === line.trim())?.completed || false
    }));
    setContentLines(newLines);
  };

  const toggleLineCompletion = (id: string) => {
    setContentLines(prev => prev.map(line => 
      line.id === id ? { ...line, completed: !line.completed } : line
    ));
  };

  const resetForm = () => {
    setTitle("");
    setContent("");
    setCategory("");
    setPriority("medium");
    setStatus("todo");
    const now = new Date();
    setYear(now.getFullYear());
    setMonth(now.getMonth() + 1);
    setDay(now.getDate());
    setDeadline("");
    setFile(null);
    setSubtasks([]);
    setContentLines([]);
  };

  const handleSave = () => {
    const payload: NewNotePayload = {
      id: isEdit && editingNote ? editingNote.id : Math.random().toString(36).slice(2),
      title: title.trim(),
      content: content.trim(),
      category,
      priority,
      status,
      createdAt,
      deadline: deadline || undefined,
      subtasks,
      file,
    };
    if (isEdit && onUpdate) {
      onUpdate(payload);
    } else {
      onSave(payload);
    }
    resetForm();
    setModalVisible(false);
  };

  const years = Array.from({ length: 6 }, (_, i) => year - 2 + i); // [year-2 .. year+3]
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
      <View className="flex-1 justify-end bg-black/20">
        <View className="bg-white rounded-t-2xl p-6 max-h-[90%]">
          <Text className="text-lg font-semibold mb-4">{isEdit ? "Notu Düzenle" : "Yeni Not Ekle"}</Text>
          <ScrollView contentContainerStyle={{ paddingBottom: 16 }}>
            <TextInput className="border border-gray-300 p-3 rounded-lg mb-3" placeholder="Başlık" value={title} onChangeText={setTitle} />
            
            {/* Genel Not Alanı */}
            <View className="mb-3">
              <Text className="mb-2 text-gray-700">Genel Not</Text>
              <TextInput 
                className="border border-gray-300 rounded-lg mb-3 h-28 p-3" 
                placeholder="Her satıra bir görev yazın..." 
                value={content} 
                onChangeText={handleContentChange} 
                multiline 
                textAlignVertical="top" 
              />
              
              {/* Satır bazında checkbox'lar */}
              {contentLines.length > 0 && (
                <View className="border border-gray-200 rounded-lg p-3 bg-gray-50">
                  <Text className="text-sm text-gray-600 mb-2">Görevler:</Text>
                  {contentLines.map((line) => (
                    <TouchableOpacity 
                      key={line.id}
                      onPress={() => toggleLineCompletion(line.id)}
                      className="flex-row items-center mb-2"
                    >
                      <View className={`w-5 h-5 rounded-full border-2 mr-3 items-center justify-center ${
                        line.completed ? 'bg-green-500 border-green-500' : 'border-gray-400'
                      }`}>
                        {line.completed && <Check size={12} color="white" />}
                      </View>
                      <Text className={`flex-1 ${line.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                        {line.text}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <View className="mb-3">
              <Text className="mb-1">Kategori</Text>
              <Picker selectedValue={category} onValueChange={(val) => setCategory(val)}>
                <Picker.Item label="Seçin" value="" />
                <Picker.Item label="İş" value="is" />
                <Picker.Item label="Kişisel" value="kisisel" />
                <Picker.Item label="Alışveriş" value="alisveris" />
                <Picker.Item label="Genel" value="genel" />
              </Picker>
            </View>

            <View className="mb-3">
              <Text className="mb-1">Önem Seviyesi</Text>
              <Picker selectedValue={priority} onValueChange={(val) => setPriority(val as NotePriority)}>
                <Picker.Item label="Düşük" value="low" />
                <Picker.Item label="Orta" value="medium" />
                <Picker.Item label="Yüksek" value="high" />
              </Picker>
            </View>

            <View className="mb-3">
              <Text className="mb-1">Durum</Text>
              <Picker selectedValue={status} onValueChange={(val) => setStatus(val as NoteStatus)}>
                <Picker.Item label="Yapılacak" value="todo" />
                <Picker.Item label="Yapıldı" value="done" />
                <Picker.Item label="Gecikmiş" value="overdue" />
              </Picker>
            </View>

            <Text className="mb-1">Bitiş Tarihi</Text>
            <View className="flex-row mb-3">
              <View className="flex-1 mr-2">
                <Picker selectedValue={year} onValueChange={(v) => setYear(v)}>
                  {years.map((y) => (
                    <Picker.Item key={y} label={`${y}`} value={y} />
                  ))}
                </Picker>
              </View>
              <View className="flex-1 mr-2">
                <Picker selectedValue={month} onValueChange={(v) => setMonth(v)}>
                  {months.map((m) => (
                    <Picker.Item key={m} label={`${m}`} value={m} />
                  ))}
                </Picker>
              </View>
              <View className="flex-1">
                <Picker selectedValue={day} onValueChange={(v) => setDay(v)}>
                  {days.map((d) => (
                    <Picker.Item key={d} label={`${d}`} value={d} />
                  ))}
                </Picker>
              </View>
            </View>

            <View className="mb-3">
              <Text className="mb-2">Alt Görevler</Text>
              <View className="flex-row mb-2">
                <TextInput className="flex-1 border border-gray-300 p-3 rounded-lg mr-2" placeholder="Alt görev başlığı" value={newSubtaskTitle} onChangeText={setNewSubtaskTitle} />
                <TouchableOpacity className="bg-blue-500 px-4 rounded-lg justify-center" onPress={handleAddSubtask}>
                  <Text className="text-white">Ekle</Text>
                </TouchableOpacity>
              </View>
              {subtasks.map((s) => (
                <View key={s.id} className="flex-row items-center justify-between border border-gray-200 rounded-lg p-2 mb-2">
                  <TouchableOpacity onPress={() => toggleSubtask(s.id)} className="flex-1">
                    <Text className={s.completed ? "line-through text-gray-400" : "text-gray-800"}>{s.title}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => removeSubtask(s.id)} className="px-3 py-1 bg-red-500 rounded-md">
                    <Text className="text-white">Sil</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            <View className="mb-4">
              <TouchableOpacity className="bg-blue-500 p-3 rounded-xl" onPress={pickDocument}>
                <Text className="text-white text-center">Dosya Ekle</Text>
              </TouchableOpacity>
              {file && <Text className="mt-2 text-gray-700">Seçilen: {file.name}</Text>}
            </View>

            <TouchableOpacity className="bg-blue-600 p-3 rounded-xl" onPress={handleSave}>
              <Text className="text-white text-center font-semibold">{isEdit ? "Değişiklikleri Kaydet" : "Notu Kaydet"}</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default AddNote;

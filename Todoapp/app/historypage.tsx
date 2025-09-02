import { View, Text, SafeAreaView, StatusBar } from 'react-native';
import AppBar from '@/components/AppBar';
import { useTheme } from '@/contexts/ThemeContext';

export default function HistoryPage() {
  const { isDark } = useTheme();
  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={isDark ? '#111827' : '#F9FAFB'} />
      <AppBar title="Geçmiş" subtitle="Önceki notlarınız" />
      <View className="flex-1 px-4">
        <Text className={isDark ? 'text-white' : 'text-gray-900'}>Geçmiş sayfası</Text>
      </View>
    </SafeAreaView>
  );
}

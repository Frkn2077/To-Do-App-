import { View, Text, Image, SafeAreaView, StatusBar } from "react-native";
import "../../global.css";
import DarkModeToggle from "@/components/Darkmode";
import { useTheme } from '@/contexts/ThemeContext';
import ModernFooter from '@/components/ModernFooter';

export default function App() {
  const { isDark } = useTheme();

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? '#111827' : '#F3F4F6'}
      />
      <View className="flex-1 justify-center items-center">
        <View className="absolute top-16 right-6">
          <DarkModeToggle />
        </View>
        <Image 
          source={{ uri: "https://i.pinimg.com/736x/c3/74/bc/c374bcf2af1deeee10fa2281c5c9b1cc.jpg" }} 
          className="w-32 h-32 mb-4" 
        />
        <Text className={`text-xl font-bold text-center px-6 ${isDark ? 'text-white' : 'text-blue-500'}`}>
          Bu Sayfa Şu anda Tasarım Aşamasındadır. İlginiz için Teşekkür Ederiz. Uygulamamızın diğer sayfalarına ilgili menüden ulaşabilirsiniz.
        </Text>
      </View>
      
      {/* Modern Footer */}
      <ModernFooter currentPage="home" />
    </SafeAreaView>
  );
}


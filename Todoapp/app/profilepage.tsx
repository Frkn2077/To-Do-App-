import { View, Text, SafeAreaView, StatusBar, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import AppBar from '@/components/AppBar';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';
import { User, Mail, LogOut, Edit } from 'lucide-react-native';

export default function ProfilePage() {
  const { isDark } = useTheme();
  const { currentUser, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert('Çıkış Yap', 'Hesabınızdan çıkmak istediğinizden emin misiniz?', [
      { text: 'İptal', style: 'cancel' },
      { 
        text: 'Çıkış Yap', 
        style: 'destructive',
        onPress: () => {
          logout();
          router.push('/loginpage');
        }
      },
    ]);
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'} 
        backgroundColor={isDark ? '#111827' : '#F9FAFB'} 
      />
      <AppBar title="Profil" subtitle="Hesap bilgileriniz" />
      
      <ScrollView className="flex-1 px-4">
        {/* Profil Kartı */}
        <View className={`rounded-2xl p-6 mb-6 shadow-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
          <View className="items-center mb-6">
            <Image 
              source={{ uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png' }}
              className="w-24 h-24 rounded-full mb-4"
            />
            <Text className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {currentUser?.email || 'Kullanıcı'}
            </Text>
            <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              admin@test.com
            </Text>
          </View>

          {/* Kullanıcı Bilgileri */}
          <View className="space-y-4">
            <View className={`flex-row items-center p-4 rounded-xl mb-4 ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <User size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
              <View className="ml-3 flex-1">
                <Text className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Ad Soyad
                </Text>
                <Text className={`text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Admin Kullanıcı
                </Text>
              </View>
              <TouchableOpacity>
                <Edit size={18} color={isDark ? '#9CA3AF' : '#6B7280'} />
              </TouchableOpacity>
            </View>

            <View className={`flex-row items-center p-4 rounded-xl mb-4 ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <Mail size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
              <View className="ml-3 flex-1">
                <Text className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  E-posta
                </Text>
                <Text className={`text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {currentUser?.email || 'admin@test.com'}
                </Text>
              </View>
              <TouchableOpacity>
                <Edit size={18} color={isDark ? '#9CA3AF' : '#6B7280'} />
              </TouchableOpacity>
            </View>

            <View className={`flex-row items-center p-4 rounded-xl mb-4 ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <User size={20} color={isDark ? '#9CA3AF' : '#6B7280'} />
              <View className="ml-3 flex-1">
                <Text className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Kullanıcı Adı
                </Text>
                <Text className={`text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  admin
                </Text>
              </View>
              <TouchableOpacity>
                <Edit size={18} color={isDark ? '#9CA3AF' : '#6B7280'} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* İstatistikler */}
        <View className={`rounded-2xl p-6 mb-6 shadow-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
          <Text className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            İstatistikler
          </Text>
          <View className="flex-row justify-around">
            <View className="items-center">
              <Text className={`text-2xl font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>12</Text>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Toplam Not</Text>
            </View>
            <View className="items-center">
              <Text className={`text-2xl font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>8</Text>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Tamamlanan</Text>
            </View>
            <View className="items-center">
              <Text className={`text-2xl font-bold ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>4</Text>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Bekleyen</Text>
            </View>
          </View>
        </View>

        {/* Çıkış Butonu */}
        <TouchableOpacity 
          onPress={handleLogout}
          className={`flex-row items-center justify-center p-4 rounded-xl mb-6 ${isDark ? 'bg-red-900' : 'bg-red-100'}`}
        >
          <LogOut size={20} color="#EF4444" />
          <Text className="text-red-500 font-semibold ml-2">Çıkış Yap</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

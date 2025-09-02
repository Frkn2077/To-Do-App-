import { View, Text, TouchableOpacity, TextInput, Image, ScrollView, SafeAreaView, StatusBar } from "react-native";
import { Mail, KeyRound, Eye, EyeOff, User } from 'lucide-react-native';
import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { useRouter } from 'expo-router';
import AppBar from '@/components/AppBar';
import ModernFooter from '@/components/ModernFooter';

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const { isDark } = useTheme();
  const router = useRouter();

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? '#111827' : '#F9FAFB'}
      />
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 16 }}>
        <View className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
          {/* Header */}
          <AppBar title="Hoş Geldiniz" subtitle="Hesap Oluşturun" />

          {/* Register Form */}
          <View className="flex-1 px-6">
            <View className={`rounded-2xl shadow-lg p-6 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
              {/* Logo/Image */}
              <View className="items-center mb-6">
                <Image
                  source={{ uri: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png" }}
                  alt="Pikachu"
                  className="w-24 h-24 mb-4 rounded-full"
                  resizeMode="cover"
                />
              </View>
              
              {/* Ad-Soyad Input */}
              <View className="mb-4">
                <Text className={`text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Ad-Soyad
                </Text>
                <View className="relative min-h-[56px]">
                  <View className="absolute left-3 top-0 bottom-0 justify-center z-10">
                    <User 
                      className={isDark ? 'text-gray-500' : 'text-gray-400'} 
                      size={20} 
                    />
                  </View>
                  <TextInput
                    className={`border rounded-xl px-12 py-3 flex-1 ${isDark ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white text-gray-900'}`}
                    placeholder="Adınızı ve soyadınızı giriniz"
                    placeholderTextColor="#9CA3AF"
                    value={name && surname ? `${name} ${surname}` : ''}
                    onChangeText={(text) => {
                      const trimmedText = text.trim();
                      if (trimmedText) {
                        const parts = trimmedText.split(' ');
                        setName(parts[0] || '');
                        setSurname(parts.slice(1).join(' ') || '');
                      } else {
                        setName('');
                        setSurname('');
                      }
                    }}
                    keyboardType="default"
                    autoCapitalize="words"
                    style={{ minHeight: 56 }}
                  />
                </View>
              </View>

              {/* Username Input */}
              <View className="mb-4">
                <Text className={`text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Kullanıcı Adı
                </Text>
                <View className="relative min-h-[56px]">
                  <View className="absolute left-3 top-0 bottom-0 justify-center z-10">
                    <User
                      className={isDark ? 'text-gray-500' : 'text-gray-400'}
                      size={20}
                    />
                  </View>
                  <TextInput
                    className={`border rounded-xl px-12 py-3 flex-1 ${isDark ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white text-gray-900'}`}
                    placeholder="Kullanıcı adınızı giriniz"
                    placeholderTextColor="#9CA3AF"
                    value={username}
                    onChangeText={setUsername}
                    keyboardType="default"
                    autoCapitalize="none"
                    style={{ minHeight: 56 }}
                  />
                </View>
              </View>

              {/* Email Input */}
              <View className="mb-4">
                <Text className={`text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  E-posta Adresi
                </Text>
                <View className="relative min-h-[56px]">
                  <View className="absolute left-3 top-0 bottom-0 justify-center z-10">
                    <Mail
                      className={isDark ? 'text-gray-500' : 'text-gray-400'}
                      size={20}
                    />
                  </View>
                  <TextInput
                    className={`border rounded-xl px-12 py-3 flex-1 ${isDark ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white text-gray-900'}`}
                    placeholder="E-posta adresinizi giriniz"
                    placeholderTextColor="#9CA3AF"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={{ minHeight: 56 }}
                  />
                </View>
              </View>

              {/* Password Input */}
              <View className="mb-6">
                <Text className={`text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Şifre Alanı 
                </Text>
                <View className="relative min-h-[56px]">
                  <View className="absolute left-3 top-0 bottom-0 justify-center z-10">
                    <KeyRound 
                      className={isDark ? 'text-gray-500' : 'text-gray-400'} 
                      size={20} 
                    />
                  </View>
                  <TextInput
                    className={`border rounded-xl px-12 py-3 pr-12 flex-1 ${isDark ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white text-gray-900'}`}
                    placeholder="Şifrenizi giriniz"
                    placeholderTextColor="#9CA3AF"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    style={{ minHeight: 56 }}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-0 bottom-0 justify-center z-10"
                  >
                    {showPassword ? (
                      <EyeOff className={isDark ? 'text-gray-500' : 'text-gray-400'} size={20} />
                    ) : (
                      <Eye className={isDark ? 'text-gray-500' : 'text-gray-400'} size={20} />
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              {/* Register Button */}
              <TouchableOpacity className={`rounded-xl py-4 mb-4 shadow-lg ${isDark ? 'bg-blue-500' : 'bg-blue-600'}`}>
                <Text className="text-white text-center font-semibold text-lg">
                  Kayıt ol
                </Text>
              </TouchableOpacity>

              {/* Divider */}
              <View className="flex-row items-center mb-4">
                <View className={`flex-1 h-px ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`} />
                <Text className={`mx-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>veya</Text>
                <View className={`flex-1 h-px ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`} />
              </View>

              {/* Giriş Yapma Linki */}
              <View className="flex-row justify-center">
                <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Hesabınız Var Mı?{' '}O zaman{' '}
                </Text>
                <TouchableOpacity onPress={() => router.push('/loginpage')}>
                  <Text className={`text-sm font-semibold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                    Giriş Yap
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      
      {/* Modern Footer */}
      <ModernFooter currentPage="register" />
    </SafeAreaView>
  );
}

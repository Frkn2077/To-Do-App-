import { View, Text, TouchableOpacity, TextInput, Image, SafeAreaView, StatusBar } from "react-native";
import { Mail } from 'lucide-react-native';
import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { useRouter } from 'expo-router';
import AppBar from '@/components/AppBar';
import ModernFooter from '@/components/ModernFooter';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const { isDark } = useTheme();
  const router = useRouter();
  
  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? '#111827' : '#F9FAFB'}
      />
      <View className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        {/* Header */}
        <AppBar title="Hoş Geldiniz" subtitle="Şifrenizi Kolayca Sıfırlayın" />

        {/* Forgot Password Form */}
        <View className="flex-1 px-6">
          <View className={`rounded-2xl shadow-lg p-6 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
            {/* Logo/Image */}
            <View className="items-center mb-6">
              <Image 
                source={{uri:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"}} 
                alt="Pikachu" 
                className="w-24 h-24 mb-4 rounded-full"
                resizeMode="cover"
              />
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

            {/* Send Reset Link Button */}
            <TouchableOpacity className={`rounded-xl py-4 mb-4 shadow-lg ${isDark ? 'bg-blue-500' : 'bg-blue-600'}`}>
              <Text className="text-white text-center font-semibold text-lg">
                Şifre Sıfırlama Linki Gönder
              </Text>
            </TouchableOpacity>
            
          </View>
        </View>
      </View>

      {/* Modern Footer */}
      <ModernFooter currentPage="login" />
    </SafeAreaView>
  );
}
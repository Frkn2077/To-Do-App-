import { View, Text, TouchableOpacity, TextInput, Image, SafeAreaView, StatusBar, Alert } from "react-native";
import { Mail, KeyRound, Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { useRouter } from 'expo-router';
import AppBar from '@/components/AppBar';
import ModernFooter from '@/components/ModernFooter';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { isDark } = useTheme();
  const router = useRouter();
  const { login } = useAuth();
  
  const handleLogin = () => {
    const ok = login(email, password);
    if (ok) {
      router.push('/Homepage');
    } else {
      Alert.alert('Giriş başarısız', 'E-posta veya şifre hatalı');
    }
  };
  
  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? '#111827' : '#F9FAFB'}
      />
      <View className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        {/* Header */}
        <AppBar title="Hoş Geldiniz" subtitle="Hesabınıza giriş yapın" />

        {/* Login Form */}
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

            {/* Password Input */}
            <View className="mb-6">
              <Text className={`text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Şifre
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

            {/* Login Button */}
            <TouchableOpacity onPress={handleLogin} className={`rounded-xl py-4 mb-4 shadow-lg ${isDark ? 'bg-blue-500' : 'bg-blue-600'}`}>
              <Text className="text-white text-center font-semibold text-lg">
                Giriş Yap
              </Text>
            </TouchableOpacity>

            {/* Forgot Password */}
            <TouchableOpacity onPress={() => router.push('/forgotpasswordpage')} className="mb-4">
              <Text className={`text-center text-sm ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                Şifremi Unuttum
              </Text>
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center mb-4">
              <View className={`flex-1 h-px ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`} />
              <Text className={`mx-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>veya</Text>
              <View className={`flex-1 h-px ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`} />
            </View>

            {/* Sign Up Link */}
            <View className="flex-row justify-center">
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Hesabınız yok mu?{' '}
              </Text>
              <TouchableOpacity onPress={() => router.push('/register')}>
                <Text className={`text-sm font-semibold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                  Kayıt Ol
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        
        {/* Modern Footer */}
        <ModernFooter currentPage="login" />
      </View>
    </SafeAreaView>
  );
}
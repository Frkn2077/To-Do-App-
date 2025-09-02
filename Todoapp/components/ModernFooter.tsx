import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Home, LogIn, History, User } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';

interface ModernFooterProps {
  currentPage: 'login' | 'register' | 'home' | 'history' | 'profile';
}

export default function ModernFooter({ currentPage }: ModernFooterProps) {
  const { isDark } = useTheme();
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const guestItems = [
    { id: 'login', title: 'Giriş', icon: LogIn, route: '/loginpage', isActive: currentPage === 'login' },
  ];

  const authItems = [
    { id: 'home', title: 'Ana Sayfa', icon: Home, route: '/Homepage', isActive: currentPage === 'home' },
    { id: 'history', title: 'Geçmiş', icon: History, route: '/historypage', isActive: currentPage === 'history' },
    { id: 'profile', title: 'Profil', icon: User, route: '/profilepage', isActive: currentPage === 'profile' },
  ];

  const footerItems = isAuthenticated ? authItems : guestItems;

  return (
    <View className={`px-6 py-4 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
      <View className={`flex-row justify-around items-center rounded-2xl p-4 ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
        {footerItems.map((item) => {
          const IconComponent = item.icon as any;
          return (
            <TouchableOpacity
              key={item.id}
              onPress={() => router.push(item.route as any)}
              className={`flex-1 items-center py-2 px-3 rounded-xl ${item.isActive ? (isDark ? 'bg-blue-600' : 'bg-blue-500') : 'transparent'}`}
            >
              <IconComponent size={24} className={item.isActive ? 'text-white' : (isDark ? 'text-gray-400' : 'text-gray-600')} />
              <Text className={`text-xs mt-1 font-medium ${item.isActive ? 'text-white' : (isDark ? 'text-gray-400' : 'text-gray-600')}`}>
                {item.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

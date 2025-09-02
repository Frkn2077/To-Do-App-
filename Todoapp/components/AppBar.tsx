import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import DarkModeToggle from './Darkmode';

interface AppBarProps {
  title: string;
  subtitle: string;
}

export default function AppBar({ title, subtitle }: AppBarProps) {
  const { isDark } = useTheme();

  return (
    <View className="pt-16 pb-8 px-6">
      <Text className={`text-3xl font-bold text-center ${isDark ? 'text-white' : 'text-gray-800'}`}>
        {title}
      </Text>
      <Text className={`text-center mt-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
        {subtitle}
      </Text>
      
      {/* Dark Mode Toggle */}
      <View className="absolute top-10 right-10">
        <DarkModeToggle />
      </View>
    </View>
  );
}

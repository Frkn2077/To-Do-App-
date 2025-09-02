import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Sun, Moon } from 'react-native-feather'; 
import { useTheme } from '@/contexts/ThemeContext';

const DarkModeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <TouchableOpacity
      onPress={toggleTheme}
      className={`w-10 h-10 rounded-full justify-center items-center shadow-lg ${
        isDark ? 'bg-gray-700' : 'bg-gray-200'
      }`}
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 5,
      }}
    >
      {isDark ? (
        <Sun width={20} height={20} color="#FBBF24" />
      ) : (
        <Moon width={20} height={20} color="#6366F1" />
      )}
    </TouchableOpacity>
  );
};

export default DarkModeToggle;

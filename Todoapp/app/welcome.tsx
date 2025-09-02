import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import LoginPage from './loginpage';
const { height } = Dimensions.get('window');

export default function WelcomeScreen() {
  // Animasyon değeri için useRef kullanıyoruz
  const bounceAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Sonsuz yukarı-aşağı hareket animasyonu
    const startBounceAnimation = () => {
      Animated.loop(
        Animated.sequence([
          // Yukarı hareket (0'dan -20'ye)
          Animated.timing(bounceAnim, {
            toValue: -20,
            duration: 1000,
            useNativeDriver: true,
          }),
          // Aşağı hareket (-20'den 0'a)
          Animated.timing(bounceAnim, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    startBounceAnimation();
  }, [bounceAnim]);

  return (
    <SafeAreaView className="flex-1 bg-amber-600">
      {/* Ana container - ekranın tam ortasında */}
      <View className="flex-1 justify-center items-center">
        {/* Hoşgeldiniz yazısı - animasyonlu */}
        <Animated.View
          style={{
            transform: [{ translateY: bounceAnim }],
          }}
        >
          <Text className="text-4xl font-bold text-white text-center">
            Hoşgeldiniz
          </Text>
        </Animated.View>
        
        {/* Alt açıklama metni */}
        <View className="mt-8 px-6">
          <Text className="text-lg text-amber-100 text-center leading-6">
            Todo uygulamasına hoş geldiniz!{'\n'}
            Görevlerinizi organize etmeye başlayın.
          </Text>
        </View>
        
        {/* Başla butonu */}
        <TouchableOpacity
          onPress={() => router.push('/loginpage')}
          className="mt-12 bg-white px-8 py-4 rounded-full shadow-lg"
          activeOpacity={0.8}
        >
          <Text className="text-amber-600 text-lg font-semibold">
            Giriş Yap / Kayıt Ol
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

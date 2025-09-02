# 📝 TodoApp - Modern Not ve Görev Yönetim Uygulaması

Modern, kullanıcı dostu ve özellik açısından zengin bir not ve görev yönetim uygulaması. React Native ve Expo ile geliştirilmiştir.

## ✨ Özellikler

###  Kimlik Doğrulama
- **Güvenli Giriş Sistemi**: Test kullanıcısı ile giriş yapabilirsiniz
- **Dinamik Navigasyon**: Giriş durumuna göre menü öğeleri değişir
- **Profil Yönetimi**: Kullanıcı bilgilerini görüntüleme ve düzenleme

###  Modern Arayüz
- **Dark/Light Mode**: Otomatik tema değiştirme
- **Responsive Tasarım**: Tüm ekran boyutlarına uyumlu
- **Modern UI/UX**: TailwindCSS ile şık tasarım
- **Smooth Animasyonlar**: Kullanıcı deneyimini artıran geçişler

### 📝 Gelişmiş Not Sistemi
- **Detaylı Not Oluşturma**: Başlık, açıklama, kategori, öncelik
- **Satır Bazında Checkbox**: Her satır için ayrı tamamlama durumu
- **Tarih Yönetimi**: Oluşturma ve bitiş tarihleri
- **Alt Görevler**: Checklist sistemi ile detaylı görev yönetimi
- **Dosya Ekleme**: PDF, resim ve diğer dosya türleri
- **Durum Takibi**: Yapılacak, yapıldı, gecikmiş durumları

### 🔍 Arama ve Filtreleme
- **Akıllı Arama**: Başlık ve içerik üzerinden arama
- **Kategori Filtreleme**: İş, kişisel, alışveriş kategorileri
- **Öncelik Sıralama**: Düşük, orta, yüksek öncelik seviyeleri
- **Durum Filtreleme**: Tamamlanan ve bekleyen görevler

### Kullanıcı Deneyimi
- **Renkli Kartlar**: Öncelik ve kategoriye göre renk kodlaması
- **Drag & Drop**: Görevleri sürükleyip sıralama (konsept)
- **Tamamlama Animasyonu**: Görev tamamlandığında görsel geri bildirim
- **Alert Sistemi**: Silme ve önemli işlemler için onay

## 🚀 Kurulum

### Gereksinimler
- Node.js (v16 veya üzeri)
- npm veya yarn
- Expo CLI
- Android Studio (Android için) veya Xcode (iOS için)

### Adım Adım Kurulum

1. **Projeyi klonlayın**
   ```bash
   git clone [repository-url]
   cd Todoapp
   ```

2. **Bağımlılıkları yükleyin**
   ```bash
   npm install
   ```

3. **Expo bağımlılıklarını yükleyin**
   ```bash
   npx expo install
   ```

4. **Uygulamayı başlatın**
   ```bash
   npx expo start
   ```

5. **Uygulamayı çalıştırın**
   - **Android**: Android Studio emülatörü veya fiziksel cihaz
   - **iOS**: Xcode simülatörü veya fiziksel cihaz
   - **Web**: Tarayıcıda `w` tuşuna basın

##Test Kullanıcısı

Uygulamayı test etmek için aşağıdaki bilgileri kullanabilirsiniz:

- **E-posta**: `admin@test.com`
- **Şifre**: `1`

##  Proje Yapısı
Todoapp/
├── app/ # Sayfa bileşenleri (Expo Router)
│ ├── (tabs)/ # Tab navigasyonu
│ ├── Homepage.tsx # Ana sayfa
│ ├── loginpage.tsx # Giriş sayfası
│ ├── register.tsx # Kayıt sayfası
│ ├── profilepage.tsx # Profil sayfası
│ └── ...
├── components/ # Yeniden kullanılabilir bileşenler
│ ├── AppBar.tsx # Üst çubuk
│ ├── ModernFooter.tsx # Alt navigasyon
│ ├── AddNote.tsx # Not ekleme modalı
│ ├── Darkmode.tsx # Tema değiştirici
│ └── ...
├── contexts/ # Global state yönetimi
│ ├── ThemeContext.tsx # Tema context'i
│ └── AuthContext.tsx # Kimlik doğrulama context'i
├── hooks/ # Custom React hooks
├── constants/ # Sabitler ve renkler
└── assets/ # Resimler ve fontlar

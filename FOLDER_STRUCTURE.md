# Biliş Projesi Klasör Yapısı

## 📁 Ana Dizin Yapısı

```
Bilis/
├── app/                          # Expo Router app dizini
│   └── _layout.tsx              # Ana layout ve SafeAreaProvider
├── assets/                      # Medya varlıkları
│   ├── images/                  # Görsel varlıklar
│   │   ├── shapes/              # Şekil görselleri (oyunlar için)
│   │   ├── icons/               # İkonlar ve semboller
│   │   └── ui/                  # Arayüz elementleri
│   └── audio/                   # Ses varlıkları
│       ├── sfx/                 # Efekt sesleri (tıklama, başarı, hata)
│       └── voice/               # Sesli yönlendirmeler ve anonslar
├── src/                         # Kaynak kodlar
│   ├── core/                    # Core tipler ve yardımcılar
│   │   └── types.ts             # TypeScript tip tanımlamaları
│   ├── games/                   # Oyun modülleri
│   │   ├── memory/              # Bellek oyunu
│   │   │   ├── components/      # Bellek oyunu component'leri
│   │   │   │   └── LevelCard.tsx
│   │   │   ├── LevelSelectScreen.tsx
│   │   │   └── MemoryGame.tsx
│   │   ├── position/            # Konum oyunu
│   │   │   └── PositionGame.tsx
│   │   └── chameleon/           # Bukalemun oyunu
│   │       ├── config/          # Konfigürasyonlar
│   │       │   └── levels.ts
│   │       ├── engine/          # Oyun motoru
│   │       │   ├── roundEngine.ts
│   │       │   ├── ruleEngine.ts
│   │       │   └── relationEngine.ts
│   │       ├── hooks/           # Custom hook'lar
│   │       │   └── useChameleonGame.ts
│   │       ├── components/      # Chameleon component'leri
│   │       │   ├── GameHeader.tsx
│   │       │   ├── TimerBar.tsx
│   │       │   ├── RuleDisplay.tsx
│   │       │   └── OptionCard.tsx
│   │       └── ChameleonGame.tsx
│   ├── navigation/              # Navigasyon yapıları
│   │   ├── AppNavigator.tsx     # Eski app navigator (artık kullanılmıyor)
│   │   ├── HomeStack.tsx        # Home ekranı stack navigasyonu
│   │   ├── TabNavigator.tsx     # Ana tab navigasyonu
│   │   └── index.ts             # Navigation export'ları
│   ├── screens/                 # Ana ekranlar
│   │   ├── HomeScreen.tsx       # Ana sayfa (oyun listesi)
│   │   ├── GamePlayScreen.tsx   # Genel oyun ekranı
│   │   ├── StatisticsScreen.tsx # İstatistikler ekranı
│   │   ├── ScoresScreen.tsx     # Skorlar ekranı
│   │   ├── ProfileScreen.tsx    # Profil ekranı
│   │   └── index.ts             # Screen export'ları
│   ├── shared/                  # Paylaşılan component'ler
│   │   ├── components/          # Genel component'ler
│   │   │   └── GameCard.tsx     # Oyun kartı component'i
│   │   └── index.ts             # Shared export'ları
│   └── index.ts                 # Ana src export'ı
├── package.json                 # Proje bağımlılıkları
├── tsconfig.json               # TypeScript yapılandırması
├── app.json                    # Expo yapılandırması
├── babel.config.js            # Babel yapılandırması
└── README.md                   # Proje dokümantasyonu
```

## 🧭 Navigasyon Akışı

### Ana Navigasyon Yapısı
```
TabNavigator (Bottom Tab)
├── Home (HomeStack)
│   ├── HomeScreen (Ana Sayfa)
│   ├── MemoryGame (Bellek Ustası)
│   │   └── LevelSelectScreen
│   └── GamePlay (Diğer Oyunlar)
├── StatisticsScreen
├── ScoresScreen
└── ProfileScreen
```

## 🎮 Oyun Modülleri

### Memory Game (Bellek Ustası)
- **LevelSelectScreen:** Seviye seçimi ekranı
- **LevelCard:** Tekil seviye kartı component'i
- **MemoryGame:** Ana oyun component'i

### Diğer Oyunlar
- **PositionGame:** Konum oyunu
- **ChameleonGame:** Bukalemun oyunu

## 🎨 UI Component'leri

### Shared Components
- **GameCard:** Ana sayfadaki oyun kartları

### Game-specific Components
- **LevelCard:** Bellek oyunu seviye kartları

## 📱 Ekran Yapıları

### Tab Bar Ekranları
1. **Egzersizler** - Oyun listesi (HomeScreen)
2. **İstatistikler** - İstatistik gösterimi
3. **Skorlar** - Kullanıcı skorları
4. **Profil** - Kullanıcı profili

### Oyun Ekranları
- **HomeScreen:** Oyun seçimi
- **LevelSelectScreen:** Seviye seçimi (Memory Game)
- **GamePlayScreen:** Genel oyun alanı

## 🔧 Teknolojiler

- **React Native** - Mobil framework
- **TypeScript** - Tip güvenliği
- **Expo** - Geliştirme platformu
- **React Navigation** - Navigasyon
- **Expo Vector Icons** - İkonlar
- **Expo Linear Gradient** - Gradient arka planlar

## 📋 Notlar

- **HomeStack:** HomeScreen ve oyun ekranlarını barındıran stack navigasyon
- **TabNavigator:** Ana tab navigasyonu, 4 sekme içeriyor
- **AppNavigator:** Artık kullanılmıyor, HomeStack ile değiştirildi
- **Tüm ekranlar** koyu tema (`#0F1B2D`) kullanıyor
- **Tab bar** özel styling ile koyu arka plana sahip

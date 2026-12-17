// src/app/index.tsx — FUTURISTIC OCEAN EDITION + 4 FORM COMPONENTS

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useMemo, useRef, useState } from 'react';

import {
  Alert,
  Animated,
  Easing,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import DiskonScreen, {
  DiskonProduct,
} from '../components/DiskonScreen';

import Counter from '../components/Counter';
import ProductCard from '../components/ProductCard';
import ProfileCard from '../components/ProfileCard';

/* ===== 4 KOMPONEN FORM BARU ===== */
import ButtonDemo from '../components/ButtonDemo';
import FormMahasiswaLengkap from '../components/FormMahasiswaLengkap';
import MahasiswaForm from '../components/MahasiswaForm';
import OnChangeDemo from '../components/OnChangeDemo';

import {
  TextInputBasic,
  TextLivePreview,
  TextTombolUbah,
} from '../components/TextDemo';

/* ====================================================
   TYPES
==================================================== */

type FilterType =
  | 'Semua'
  | 'Minuman'
  | 'Elektronik'
  | 'Olahraga'
  | 'Makanan';

type TabType = 'profile' | 'product' | 'text' | 'counter';
type ScreenType = 'main' | 'diskon';

interface Product {
  id: number;
  nama: string;
  harga: number;
  deskripsi: string;
  kategori: FilterType;
  stok: number;
  rating: number;
  terjual: number;
  diskon?: number;
}

interface CartItem {
  id: number;
  nama: string;
  harga: number;
  hargaAsli: number;
  diskon: number;
  kategori: FilterType;
  qty: number;
}

/* ====================================================
   TABS — Futuristic Naming
==================================================== */

const TABS: {
  key: TabType;
  label: string;
  icon: any;
  code: string;
}[] = [
  { key: 'profile', label: 'ID', icon: 'person', code: '01' },
  { key: 'product', label: 'SHOP', icon: 'grid', code: '02' },
  { key: 'text', label: 'TYPE', icon: 'create', code: '03' },
  { key: 'counter', label: 'MATH', icon: 'calculator', code: '04' },
];

/* ====================================================
   KATEGORI — NEO OCEAN PALETTE
==================================================== */

const KATEGORI_COLORS: Record<
  string,
  {
    gradient: [string, string, string];
    accent: string;
    glow: string;
    icon: any;
  }
> = {
  Minuman: {
    gradient: ['#22D3EE', '#0891B2', '#0E7490'],
    accent: '#22D3EE',
    glow: 'rgba(34,211,238,0.5)',
    icon: 'cafe',
  },
  Elektronik: {
    gradient: ['#60A5FA', '#1E40AF', '#1E3A8A'],
    accent: '#60A5FA',
    glow: 'rgba(96,165,250,0.5)',
    icon: 'phone-portrait',
  },
  Olahraga: {
    gradient: ['#38BDF8', '#0369A1', '#075985'],
    accent: '#38BDF8',
    glow: 'rgba(56,189,248,0.5)',
    icon: 'football',
  },
  Makanan: {
    gradient: ['#7DD3FC', '#0E7490', '#155E75'],
    accent: '#7DD3FC',
    glow: 'rgba(125,211,252,0.5)',
    icon: 'restaurant',
  },
  Semua: {
    gradient: ['#22D3EE', '#0C4A6E', '#082F49'],
    accent: '#22D3EE',
    glow: 'rgba(34,211,238,0.5)',
    icon: 'apps',
  },
};

const getKategoriColor = (kategori: string) =>
  KATEGORI_COLORS[kategori] ?? KATEGORI_COLORS.Semua;

/* ====================================================
   DATA PRODUK
==================================================== */

const PRODUCTS: Product[] = [
  {
    id: 1,
    nama: 'Kopi Arabika Gayo Premium',
    harga: 85000,
    deskripsi: 'Single origin dari dataran tinggi Gayo, Aceh.',
    kategori: 'Minuman',
    stok: 24,
    rating: 4.9,
    terjual: 320,
    diskon: 15,
  },
  {
    id: 2,
    nama: 'Headphone Wireless Pro Max',
    harga: 1250000,
    deskripsi: 'Bluetooth 5.3 dengan ANC.',
    kategori: 'Elektronik',
    stok: 5,
    rating: 4.7,
    terjual: 89,
  },
  {
    id: 3,
    nama: 'Sepatu Running Ultra Boost',
    harga: 675000,
    deskripsi: 'Teknologi foam responsif.',
    kategori: 'Olahraga',
    stok: 0,
    rating: 4.6,
    terjual: 156,
  },
  {
    id: 4,
    nama: 'Teh Matcha Premium Jepang',
    harga: 45000,
    deskripsi: 'Matcha organik dari Jepang.',
    kategori: 'Minuman',
    stok: 40,
    rating: 4.8,
    terjual: 240,
    diskon: 20,
  },
  {
    id: 5,
    nama: 'Smartwatch Fitness Series 8',
    harga: 1890000,
    deskripsi: 'Monitor detak jantung dan GPS.',
    kategori: 'Elektronik',
    stok: 8,
    rating: 4.9,
    terjual: 67,
  },
  {
    id: 6,
    nama: 'Cokelat Belgia 70% Kakao',
    harga: 125000,
    deskripsi: 'Cokelat Belgia asli.',
    kategori: 'Makanan',
    stok: 15,
    rating: 4.8,
    terjual: 180,
    diskon: 10,
  },
];

/* ====================================================
   MAIN SCREEN
==================================================== */

export default function HomeScreen() {
  const [screen, setScreen] = useState<ScreenType>('main');
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('Semua');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [notifCount, setNotifCount] = useState(3);

  /* ============ ANIMATION ============ */
  const headerAnim = useRef(new Animated.Value(0)).current;
  const contentAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const scanAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(120, [
      Animated.spring(headerAnim, {
        toValue: 1,
        tension: 45,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.spring(contentAnim, {
        toValue: 1,
        tension: 45,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.timing(scanAnim, {
        toValue: 1,
        duration: 3500,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 8000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  useEffect(() => {
    contentAnim.setValue(0);
    Animated.spring(contentAnim, {
      toValue: 1,
      tension: 55,
      friction: 8,
      useNativeDriver: true,
    }).start();
  }, [activeTab, screen]);

  /* ============ STATS ============ */
  const stats = useMemo(() => {
    const total = PRODUCTS.length;
    const totalStok = PRODUCTS.reduce((s, p) => s + p.stok, 0);
    const lowStock = PRODUCTS.filter((p) => p.stok > 0 && p.stok < 10).length;
    const habis = PRODUCTS.filter((p) => p.stok === 0).length;
    return { total, totalStok, lowStock, habis };
  }, []);

  /* ============ FILTER ============ */
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchKategori =
        activeFilter === 'Semua' || product.kategori === activeFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        product.nama.toLowerCase().includes(q) ||
        product.deskripsi.toLowerCase().includes(q);
      return matchKategori && matchSearch;
    });
  }, [searchQuery, activeFilter]);

  const diskonProducts = useMemo(
    () => PRODUCTS.filter((p) => p.diskon && p.diskon > 0),
    []
  );

  const filters: FilterType[] = [
    'Semua',
    'Minuman',
    'Elektronik',
    'Olahraga',
    'Makanan',
  ];

  /* ============ HANDLERS ============ */
  const toggleFavorite = (id: number, nama: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      Alert.alert(exists ? '💔 REMOVED' : '💙 SAVED', nama);
      return exists ? prev.filter((i) => i !== id) : [...prev, id];
    });
  };

  const addToCart = (product: Product) => {
    const hargaFinal = product.diskon
      ? Math.round(product.harga * (1 - product.diskon / 100))
      : product.harga;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          nama: product.nama,
          harga: hargaFinal,
          hargaAsli: product.harga,
          diskon: product.diskon || 0,
          kategori: product.kategori,
          qty: 1,
        },
      ];
    });
    Alert.alert('🛒 ADDED TO CART', product.nama);
  };

  const showCart = () => {
    if (cart.length === 0) {
      Alert.alert('🛒 CART', 'Keranjang masih kosong.');
      return;
    }
    const totalItem = cart.reduce((s, i) => s + i.qty, 0);
    const totalHarga = cart.reduce((s, i) => s + i.harga * i.qty, 0);
    Alert.alert(
      `🛒 CART (${totalItem})`,
      `Total: Rp ${totalHarga.toLocaleString('id-ID')}\n\n${cart
        .map((i) => `• ${i.nama} x${i.qty}`)
        .join('\n')}`
    );
  };

  /* ============ DISKON SCREEN ============ */
  if (screen === 'diskon') {
    return (
      <DiskonScreen
        products={diskonProducts as DiskonProduct[]}
        onClose={() => setScreen('main')}
        onAddToCart={(product) => addToCart(product as Product)}
        onPressProduct={(product) => {
          Alert.alert(
            product.nama,
            `Harga: Rp ${product.harga.toLocaleString('id-ID')}\nDiskon: ${
              product.diskon
            }%`
          );
        }}
      />
    );
  }

  /* ============ PULSE STYLE ============ */
  const pulseStyle = {
    opacity: pulseAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0.4, 1],
    }),
    transform: [
      {
        scale: pulseAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.08],
        }),
      },
    ],
  };

  /* ==================================================
     MAIN UI
  ================================================== */
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#020617" />

      {/* ===== CYBER GRID BACKGROUND ===== */}
      <View style={styles.gridBg} pointerEvents="none">
        {Array.from({ length: 20 }).map((_, i) => (
          <View
            key={`h${i}`}
            style={[styles.gridLineH, { top: i * 60 }]}
          />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <View
            key={`v${i}`}
            style={[styles.gridLineV, { left: i * 60 }]}
          />
        ))}
      </View>

      {/* ===== AMBIENT GLOW ORBS ===== */}
      <View style={[styles.glowOrb, styles.glowOrb1]} pointerEvents="none" />
      <View style={[styles.glowOrb, styles.glowOrb2]} pointerEvents="none" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* ==========================================
            HOLOGRAPHIC HEADER
        ========================================== */}
        <Animated.View
          style={[
            styles.headerWrapper,
            {
              opacity: headerAnim,
              transform: [
                {
                  translateY: headerAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-20, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <LinearGradient
            colors={['#0C4A6E', '#0A2E4A', '#020617']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.header}
          >
            {/* Cyber grid overlay */}
            <View style={styles.headerGridOverlay} pointerEvents="none">
              {Array.from({ length: 8 }).map((_, i) => (
                <View
                  key={`hh${i}`}
                  style={[styles.headerGridLine, { top: i * 30 }]}
                />
              ))}
            </View>

            {/* Scan line animation */}
            <Animated.View
              style={[
                styles.scanLine,
                {
                  transform: [
                    {
                      translateY: scanAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-50, 400],
                      }),
                    },
                  ],
                },
              ]}
              pointerEvents="none"
            />

            {/* Neon orbs */}
            <View style={styles.headerOrb1} />
            <View style={styles.headerOrb2} />

            {/* ROTATING GEOMETRIC RING */}
            <Animated.View
              style={[
                styles.geoRing,
                {
                  transform: [
                    {
                      rotate: rotateAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0deg', '360deg'],
                      }),
                    },
                  ],
                },
              ]}
              pointerEvents="none"
            />

            <View style={styles.headerContent}>
              {/* ===== TOP ROW ===== */}
              <View style={styles.topRow}>
                <View style={styles.idSection}>
                  <View style={styles.statusIndicator}>
                    <Animated.View
                      style={[styles.statusPulse, pulseStyle]}
                    />
                    <View style={styles.statusCore} />
                  </View>
                  <View>
                    <Text style={styles.sysLabel}>SYS · ONLINE</Text>
                    <Text style={styles.userName} numberOfLines={1}>
                      HAFIZ AL FATHIN
                    </Text>
                  </View>
                </View>

                <View style={styles.headerActions}>
                  <TouchableOpacity
                    style={styles.hexBtn}
                    activeOpacity={0.7}
                    onPress={() => {
                      if (favorites.length === 0) {
                        Alert.alert('💙 FAVORITES', 'Belum ada favorit');
                      } else {
                        Alert.alert(
                          `💙 FAVORITES (${favorites.length})`,
                          favorites
                            .map(
                              (id) =>
                                `• ${
                                  PRODUCTS.find((p) => p.id === id)?.nama
                                }`
                            )
                            .join('\n')
                        );
                      }
                    }}
                  >
                    <View style={styles.hexInner}>
                      <Ionicons
                        name={favorites.length > 0 ? 'heart' : 'heart-outline'}
                        size={18}
                        color={
                          favorites.length > 0 ? '#22D3EE' : '#94A3B8'
                        }
                      />
                      {favorites.length > 0 && (
                        <View style={styles.hexBadge}>
                          <Text style={styles.hexBadgeText}>
                            {favorites.length}
                          </Text>
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.hexBtn}
                    activeOpacity={0.7}
                    onPress={() => {
                      setNotifCount(0);
                      Alert.alert('🔔 NOTIFICATIONS', 'No new alerts');
                    }}
                  >
                    <View style={styles.hexInner}>
                      <Ionicons
                        name="notifications-outline"
                        size={18}
                        color="#94A3B8"
                      />
                      {notifCount > 0 && (
                        <Animated.View
                          style={[styles.notifPulse, pulseStyle]}
                        />
                      )}
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.hexBtn}
                    activeOpacity={0.7}
                    onPress={showCart}
                  >
                    <View style={styles.hexInner}>
                      <Ionicons
                        name="cart-outline"
                        size={18}
                        color="#94A3B8"
                      />
                      {cart.length > 0 && (
                        <View style={styles.hexBadge}>
                          <Text style={styles.hexBadgeText}>
                            {cart.length}
                          </Text>
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                </View>
              </View>

              {/* ===== SEARCH — HUD style ===== */}
              {activeTab === 'product' && (
                <View style={styles.searchBar}>
                  <View style={styles.searchBracket}>
                    <Text style={styles.searchBracketText}>[</Text>
                  </View>
                  <Ionicons
                    name="search"
                    size={16}
                    color="#22D3EE"
                    style={{ marginLeft: 8 }}
                  />
                  <TextInput
                    style={styles.searchInput}
                    placeholder="// QUERY PRODUCT..."
                    placeholderTextColor="#475569"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                  />
                  {searchQuery.length > 0 ? (
                    <TouchableOpacity
                      onPress={() => setSearchQuery('')}
                      style={{ padding: 4 }}
                    >
                      <Ionicons
                        name="close-circle"
                        size={16}
                        color="#94A3B8"
                      />
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.searchCursor} />
                  )}
                  <View style={styles.searchBracket}>
                    <Text style={styles.searchBracketText}>]</Text>
                  </View>
                </View>
              )}
            </View>
          </LinearGradient>

          {/* ===== FLOATING DOCK TABS ===== */}
          <View style={styles.dockWrapper}>
            <LinearGradient
              colors={['rgba(15,23,42,0.95)', 'rgba(2,6,23,0.98)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.dock}
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <TouchableOpacity
                    key={tab.key}
                    onPress={() => setActiveTab(tab.key)}
                    activeOpacity={0.85}
                    style={styles.dockItem}
                  >
                    {isActive && (
                      <LinearGradient
                        colors={['#22D3EE', '#0891B2']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.dockItemActiveBg}
                      />
                    )}
                    <View style={styles.dockItemInner}>
                      <Text
                        style={[
                          styles.dockCode,
                          isActive && styles.dockCodeActive,
                        ]}
                      >
                        {tab.code}
                      </Text>
                      <Ionicons
                        name={tab.icon}
                        size={18}
                        color={isActive ? '#020617' : '#64748B'}
                      />
                      <Text
                        style={[
                          styles.dockLabel,
                          isActive && styles.dockLabelActive,
                        ]}
                      >
                        {tab.label}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </LinearGradient>
          </View>
        </Animated.View>

        {/* ===== STATS — HUD PANEL ===== */}
        {activeTab === 'product' && (
          <Animated.View
            style={[
              styles.statsRow,
              { opacity: contentAnim },
            ]}
          >
            <HudStat
              icon="cube"
              label="ITEMS"
              value={stats.total}
              accent="#22D3EE"
            />
            <HudStat
              icon="layers"
              label="STOCK"
              value={stats.totalStok}
              accent="#38BDF8"
            />
            <HudStat
              icon="warning"
              label="LOW"
              value={stats.lowStock}
              accent="#FBBF24"
            />
            <HudStat
              icon="close-circle"
              label="OUT"
              value={stats.habis}
              accent="#F87171"
            />
          </Animated.View>
        )}

        {/* ===== CONTENT ===== */}
        <View style={styles.content}>
          {/* ============ PROFILE ============ */}
          {activeTab === 'profile' && (
            <Animated.View style={{ opacity: contentAnim }}>
              <SectionHeader code="01" title="STUDENT ID" subtitle="IDENTITY" />
              <ProfileCard
                nama="Hafiz Al Fathin"
                nim="242505040"
                programStudi="Sistem Informasi"
                fakultas="Ilmu Komputer"
                angkatan={2024}
                ipk={3.85}
                email="hafiz.alfathin@student.ac.id"
                telepon="+62 813-9876-5432"
                status="Aktif"
              />
            </Animated.View>
          )}

          {/* ============ PRODUCT ============ */}
          {activeTab === 'product' && (
            <Animated.View style={{ opacity: contentAnim }}>
              {/* FILTER */}
              <View style={styles.filterRail}>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.filterRailContent}
                >
                  {filters.map((filter) => {
                    const isActive = activeFilter === filter;
                    const color = getKategoriColor(filter);
                    return (
                      <TouchableOpacity
                        key={filter}
                        onPress={() => setActiveFilter(filter)}
                        activeOpacity={0.85}
                        style={styles.filterItemWrap}
                      >
                        {isActive && (
                          <View
                            style={[
                              styles.filterGlow,
                              {
                                backgroundColor: color.glow,
                                shadowColor: color.accent,
                              },
                            ]}
                          />
                        )}
                        <LinearGradient
                          colors={
                            isActive
                              ? color.gradient
                              : ['rgba(15,23,42,0.9)', 'rgba(2,6,23,0.9)']
                          }
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          style={[
                            styles.filterItem,
                            isActive && styles.filterItemActive,
                          ]}
                        >
                          <Ionicons
                            name={color.icon}
                            size={14}
                            color={isActive ? '#020617' : color.accent}
                          />
                          <Text
                            style={[
                              styles.filterText,
                              isActive && styles.filterTextActive,
                            ]}
                          >
                            {filter.toUpperCase()}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </View>

              {/* FLASH SALE */}
              <TouchableOpacity
                onPress={() => setScreen('diskon')}
                activeOpacity={0.9}
                style={styles.flashWrap}
              >
                <LinearGradient
                  colors={['#0C4A6E', '#0369A1', '#082F49']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.flashCard}
                >
                  <View style={styles.radarRing1} />
                  <View style={styles.radarRing2} />
                  <View style={styles.radarRing3} />

                  <Animated.View
                    style={[
                      styles.radarSweep,
                      {
                        transform: [
                          {
                            rotate: rotateAnim.interpolate({
                              inputRange: [0, 1],
                              outputRange: ['0deg', '360deg'],
                            }),
                          },
                        ],
                      },
                    ]}
                  />

                  <View style={styles.flashContent}>
                    <View style={styles.flashLeft}>
                      <View style={styles.flashHexIcon}>
                        <Ionicons name="flash" size={22} color="#22D3EE" />
                      </View>
                      <View>
                        <Text style={styles.flashCode}>
                          // FLASH_MODULE
                        </Text>
                        <Text style={styles.flashTitle}>
                          DISKON UP TO 50%
                        </Text>
                        <Text style={styles.flashMeta}>
                          {diskonProducts.length} items · LIMIT TIME
                        </Text>
                      </View>
                    </View>

                    <View style={styles.flashArrow}>
                      <Ionicons
                        name="arrow-forward"
                        size={18}
                        color="#020617"
                      />
                    </View>
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              {/* SECTION */}
              <SectionHeader
                code="02"
                title={
                  activeFilter === 'Semua'
                    ? 'ALL PRODUCTS'
                    : activeFilter.toUpperCase()
                }
                subtitle="RECOMMENDED"
              />

              {/* PRODUCT LIST */}
              {filteredProducts.map((product, index) => (
                <FadeInCard key={product.id} delay={index * 90}>
                  <View style={styles.productWrapper}>
                    <View style={styles.productGlow} />
                    <ProductCard
                      nama={product.nama}
                      harga={product.harga}
                      deskripsi={product.deskripsi}
                      kategori={product.kategori}
                      stok={product.stok}
                      rating={product.rating}
                      terjual={product.terjual}
                      diskon={product.diskon}
                      favorit={favorites.includes(product.id)}
                      onFavoriteChange={() =>
                        toggleFavorite(product.id, product.nama)
                      }
                      onPress={() =>
                        Alert.alert(
                          product.nama,
                          `Rp ${product.harga.toLocaleString('id-ID')}`
                        )
                      }
                      onAddToCart={() => addToCart(product)}
                      onPressDiskon={() => setScreen('diskon')}
                    />
                  </View>
                </FadeInCard>
              ))}

              {/* EMPTY */}
              {filteredProducts.length === 0 && (
                <View style={styles.emptyBox}>
                  <View style={styles.emptyIconWrap}>
                    <Ionicons name="scan-outline" size={40} color="#22D3EE" />
                  </View>
                  <Text style={styles.emptyTitle}>
                    // NO_DATA_FOUND
                  </Text>
                  <Text style={styles.emptyText}>
                    Coba kata kunci atau kategori lain.
                  </Text>
                </View>
              )}
            </Animated.View>
          )}

          {/* ============ TEXT — 4 FORM COMPONENTS ============ */}
          {activeTab === 'text' && (
            <Animated.View style={{ opacity: contentAnim }}>
              {/* ===== FORM LENGKAP ===== */}
              <SectionHeader
                code="03"
                title="MAHASISWA DATA"
                subtitle="FULL FORM"
              />
              <FormMahasiswaLengkap />

              {/* ===== FORM 3-FIELD LIVE PREVIEW ===== */}
              <SectionHeader
                code="03.1"
                title="QUICK INPUT"
                subtitle="LIVE STATE"
              />
              <MahasiswaForm />

              {/* ===== ONCHANGETEXT DEMO ===== */}
              <SectionHeader
                code="03.2"
                title="CHANGE TRACKER"
                subtitle="ONCHANGETEXT"
              />
              <OnChangeDemo />

              {/* ===== BUTTON DEMO ===== */}
              <SectionHeader
                code="03.3"
                title="EVENT HANDLER"
                subtitle="BUTTON DEMO"
              />
              <ButtonDemo />

              {/* ===== TEXT DEMO BAWAAN ===== */}
              <SectionHeader
                code="03.4"
                title="TEXT PLAYGROUND"
                subtitle="BASIC DEMO"
              />
              <TextInputBasic />
              <TextTombolUbah />
              <TextLivePreview />
            </Animated.View>
          )}

          {/* ============ COUNTER ============ */}
          {activeTab === 'counter' && (
            <Animated.View style={{ opacity: contentAnim }}>
              <SectionHeader code="04" title="MATH ENGINE" subtitle="CALCULATOR" />
              <Counter
                initialValue={0}
                min={-10}
                max={10}
                step={1}
                label="Default Range"
              />
              <Counter
                initialValue={50}
                min={0}
                max={100}
                step={5}
                label="Custom Range"
              />
            </Animated.View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

/* ====================================================
   SUB-COMPONENTS
==================================================== */

/* ===== HUD STAT CARD ===== */
const HudStat = ({ icon, label, value, accent }: any) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  return (
    <Animated.View
      style={[
        styles.hudStat,
        { transform: [{ scale: scaleAnim }] },
      ]}
    >
      <View style={[styles.hudCornerTL, { borderColor: accent }]} />
      <View style={[styles.hudCornerBR, { borderColor: accent }]} />
      <View style={[styles.hudDot, { backgroundColor: accent }]} />
      <Ionicons name={icon} size={16} color={accent} />
      <Text style={[styles.hudValue, { color: accent }]}>{value}</Text>
      <Text style={styles.hudLabel}>{label}</Text>
    </Animated.View>
  );
};

/* ===== SECTION HEADER — Futuristic ===== */
const SectionHeader = ({
  code,
  title,
  subtitle,
}: {
  code: string;
  title: string;
  subtitle: string;
}) => (
  <View style={styles.section}>
    <View style={styles.sectionBracketL}>
      <View style={styles.sectionBracketTop} />
      <View style={styles.sectionBracketBottom} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.sectionCode}>
        // {code} · {subtitle}
      </Text>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    <View style={styles.sectionDots}>
      <View style={styles.sectionDotActive} />
      <View style={styles.sectionDot} />
      <View style={styles.sectionDot} />
    </View>
  </View>
);

/* ===== FADE IN CARD ===== */
const FadeInCard = ({ children, delay }: any) => {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(anim, {
      toValue: 1,
      tension: 55,
      friction: 8,
      delay,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View
      style={{
        opacity: anim,
        transform: [
          {
            translateY: anim.interpolate({
              inputRange: [0, 1],
              outputRange: [50, 0],
            }),
          },
        ],
      }}
    >
      {children}
    </Animated.View>
  );
};

/* ====================================================
   STYLES — FUTURISTIC OCEAN
==================================================== */

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#020617',
  },

  /* ===== CYBER GRID BG ===== */
  gridBg: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.35,
  },
  gridLineH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(34,211,238,0.08)',
  },
  gridLineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(34,211,238,0.08)',
  },

  /* ===== AMBIENT ORBS ===== */
  glowOrb: {
    position: 'absolute',
    borderRadius: 999,
  },
  glowOrb1: {
    top: 100,
    right: -100,
    width: 300,
    height: 300,
    backgroundColor: 'rgba(34,211,238,0.08)',
  },
  glowOrb2: {
    bottom: 200,
    left: -120,
    width: 320,
    height: 320,
    backgroundColor: 'rgba(30,64,175,0.12)',
  },

  /* ===== HEADER ===== */
  headerWrapper: {
    zIndex: 10,
  },
  header: {
    paddingTop: Platform.OS === 'android' ? 44 : 16,
    paddingHorizontal: 18,
    paddingBottom: 68,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    position: 'relative',
    overflow: 'hidden',
  },
  headerGridOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.6,
  },
  headerGridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(34,211,238,0.15)',
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(34,211,238,0.5)',
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 8,
  },
  headerOrb1: {
    position: 'absolute',
    top: -80,
    right: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(34,211,238,0.12)',
  },
  headerOrb2: {
    position: 'absolute',
    bottom: -100,
    left: -80,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(30,64,175,0.15)',
  },
  geoRing: {
    position: 'absolute',
    top: 30,
    right: 30,
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1,
    borderColor: 'rgba(34,211,238,0.25)',
    borderStyle: 'dashed',
  },
  headerContent: {
    position: 'relative',
    zIndex: 2,
  },

  /* TOP ROW */
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 18,
    gap: 10,
  },
  idSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  statusIndicator: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  statusPulse: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(34,211,238,0.3)',
  },
  statusCore: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#22D3EE',
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
  },
  sysLabel: {
    color: 'rgba(34,211,238,0.75)',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 2,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 2,
  },

  /* HEADER ACTIONS */
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  hexBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(34,211,238,0.08)',
    borderWidth: 1.5,
    borderColor: 'rgba(34,211,238,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hexInner: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  hexBadge: {
    position: 'absolute',
    top: -14,
    right: -16,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#22D3EE',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 6,
  },
  hexBadgeText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#020617',
  },
  notifPulse: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FBBF24',
    shadowColor: '#FBBF24',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 6,
  },

  /* SEARCH */
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(2,6,23,0.85)',
    borderRadius: 14,
    paddingVertical: Platform.OS === 'ios' ? 10 : 6,
    paddingHorizontal: 4,
    gap: 6,
    borderWidth: 1.5,
    borderColor: 'rgba(34,211,238,0.35)',
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  searchBracket: {
    paddingHorizontal: 6,
  },
  searchBracketText: {
    color: '#22D3EE',
    fontSize: 18,
    fontWeight: '900',
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#E0F2FE',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  searchCursor: {
    width: 8,
    height: 16,
    backgroundColor: '#22D3EE',
    marginRight: 8,
    opacity: 0.8,
  },

  /* ===== FLOATING DOCK ===== */
  dockWrapper: {
    position: 'absolute',
    bottom: -38,
    left: 18,
    right: 18,
    zIndex: 20,
  },
  dock: {
    flexDirection: 'row',
    borderRadius: 22,
    padding: 6,
    gap: 4,
    borderWidth: 1.5,
    borderColor: 'rgba(34,211,238,0.35)',
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
  },
  dockItem: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  dockItemActiveBg: {
    ...StyleSheet.absoluteFillObject,
  },
  dockItemInner: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    gap: 2,
  },
  dockCode: {
    fontSize: 8,
    fontWeight: '900',
    color: '#475569',
    letterSpacing: 1,
  },
  dockCodeActive: {
    color: '#0C4A6E',
  },
  dockLabel: {
    fontSize: 9,
    fontWeight: '900',
    color: '#64748B',
    letterSpacing: 0.8,
  },
  dockLabelActive: {
    color: '#020617',
  },

  /* ===== HUD STATS ===== */
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 18,
    marginTop: 54,
  },
  hudStat: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.75)',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: 'rgba(34,211,238,0.2)',
    position: 'relative',
    overflow: 'hidden',
  },
  hudCornerTL: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 12,
    height: 12,
    borderTopWidth: 1.5,
    borderLeftWidth: 1.5,
  },
  hudCornerBR: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderBottomWidth: 1.5,
    borderRightWidth: 1.5,
  },
  hudDot: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  hudValue: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  hudLabel: {
    fontSize: 8,
    color: '#94A3B8',
    fontWeight: '800',
    letterSpacing: 1.5,
  },

  /* ===== CONTENT ===== */
  content: {
    marginTop: 20,
  },

  /* ===== SECTION HEADER ===== */
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 18,
    marginTop: 20,
    marginBottom: 12,
  },
  sectionBracketL: {
    width: 6,
    height: 34,
    justifyContent: 'space-between',
  },
  sectionBracketTop: {
    width: 6,
    height: 10,
    backgroundColor: '#22D3EE',
    borderTopLeftRadius: 2,
  },
  sectionBracketBottom: {
    width: 6,
    height: 10,
    backgroundColor: '#22D3EE',
    borderBottomLeftRadius: 2,
  },
  sectionCode: {
    fontSize: 9,
    fontWeight: '900',
    color: '#22D3EE',
    letterSpacing: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#E0F2FE',
    letterSpacing: 1,
    marginTop: 2,
  },
  sectionDots: {
    flexDirection: 'row',
    gap: 4,
  },
  sectionDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(34,211,238,0.3)',
  },
  sectionDotActive: {
    width: 12,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#22D3EE',
  },

  /* ===== FILTER RAIL ===== */
  filterRail: {
    marginTop: 8,
    marginBottom: 4,
  },
  filterRailContent: {
    paddingHorizontal: 18,
    gap: 8,
  },
  filterItemWrap: {
    position: 'relative',
  },
  filterGlow: {
    position: 'absolute',
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    borderRadius: 14,
    opacity: 0.6,
  },
  filterItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(34,211,238,0.25)',
  },
  filterItemActive: {
    borderColor: 'transparent',
  },
  filterText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#94A3B8',
    letterSpacing: 1,
  },
  filterTextActive: {
    color: '#020617',
  },

  /* ===== FLASH SALE ===== */
  flashWrap: {
    marginHorizontal: 18,
    marginTop: 16,
  },
  flashCard: {
    borderRadius: 20,
    padding: 18,
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(34,211,238,0.4)',
  },
  radarRing1: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1,
    borderColor: 'rgba(34,211,238,0.2)',
  },
  radarRing2: {
    position: 'absolute',
    top: -90,
    right: -90,
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 1,
    borderColor: 'rgba(34,211,238,0.12)',
  },
  radarRing3: {
    position: 'absolute',
    top: -120,
    right: -120,
    width: 300,
    height: 300,
    borderRadius: 150,
    borderWidth: 1,
    borderColor: 'rgba(34,211,238,0.06)',
  },
  radarSweep: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 200,
    height: 200,
    borderRadius: 100,
    borderLeftWidth: 2,
    borderColor: 'transparent',
    borderLeftColor: 'rgba(34,211,238,0.5)',
  },
  flashContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    zIndex: 2,
  },
  flashLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  flashHexIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: 'rgba(34,211,238,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(34,211,238,0.4)',
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 8,
  },
  flashCode: {
    fontSize: 9,
    fontWeight: '900',
    color: '#22D3EE',
    letterSpacing: 1.5,
  },
  flashTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#FFFFFF',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  flashMeta: {
    fontSize: 10,
    color: 'rgba(224,242,254,0.7)',
    fontWeight: '700',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  flashArrow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#22D3EE',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 8,
  },

  /* ===== PRODUCT WRAPPER ===== */
  productWrapper: {
    position: 'relative',
    marginVertical: 4,
  },
  productGlow: {
    position: 'absolute',
    top: 4,
    left: 4,
    right: 4,
    bottom: 4,
    backgroundColor: 'rgba(34,211,238,0.08)',
    borderRadius: 26,
  },

  /* ===== EMPTY ===== */
  emptyBox: {
    marginHorizontal: 18,
    marginTop: 20,
    padding: 30,
    borderRadius: 20,
    backgroundColor: 'rgba(15,23,42,0.75)',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(34,211,238,0.3)',
    borderStyle: 'dashed',
  },
  emptyIconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(34,211,238,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(34,211,238,0.35)',
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 8,
  },
  emptyTitle: {
    marginTop: 16,
    fontSize: 14,
    fontWeight: '900',
    color: '#22D3EE',
    letterSpacing: 1.5,
  },
  emptyText: {
    marginTop: 6,
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
    fontWeight: '600',
  },
});
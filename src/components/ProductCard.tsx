// src/components/ProductCard.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRef, useState } from 'react';
import {
    Animated,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

/* ========== TYPES ========== */
export interface ProductCardProps {
  nama: string;
  harga: number;
  deskripsi: string;
  kategori?: string;
  stok?: number;
  favorit?: boolean;
  rating?: number;
  terjual?: number;
  diskon?: number;
  onFavoriteChange?: (value: boolean) => void;
  onPress?: () => void;
}

/* ========== WARNA KATEGORI — OCEAN PALETTE ========== */
interface KategoriStyle {
  gradient: [string, string];
  bg: string;
  accent: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const KATEGORI_MAP: Record<string, KategoriStyle> = {
  Minuman: {
    gradient: ['#0891B2', '#0E7490'],
    bg: '#E0F2FE',
    accent: '#0891B2',
    icon: 'cafe',
  },
  Elektronik: {
    gradient: ['#1E40AF', '#1E3A8A'],
    bg: '#DBEAFE',
    accent: '#1E40AF',
    icon: 'phone-portrait',
  },
  Olahraga: {
    gradient: ['#0369A1', '#075985'],
    bg: '#E0F2FE',
    accent: '#0369A1',
    icon: 'football',
  },
  Makanan: {
    gradient: ['#0E7490', '#155E75'],
    bg: '#CFFAFE',
    accent: '#0E7490',
    icon: 'restaurant',
  },
  Umum: {
    gradient: ['#0C4A6E', '#082F49'],
    bg: '#E0F2FE',
    accent: '#0C4A6E',
    icon: 'cube',
  },
};

const getKategoriStyle = (kategori: string): KategoriStyle =>
  KATEGORI_MAP[kategori] ?? KATEGORI_MAP.Umum;

/* ========== MAIN COMPONENT ========== */
const ProductCard = ({
  nama,
  harga,
  deskripsi,
  kategori = 'Umum',
  stok = 0,
  favorit = false,
  rating = 4.8,
  terjual = 120,
  diskon = 0,
  onFavoriteChange,
  onPress,
}: ProductCardProps) => {
  const [isFavorit, setIsFavorit] = useState(favorit);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      tension: 150,
      friction: 5,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 150,
      friction: 5,
      useNativeDriver: true,
    }).start();
  };

  const handleFavorite = () => {
    setIsFavorit((prev) => {
      const next = !prev;
      onFavoriteChange?.(next);
      return next;
    });
  };

  const stokStyle = getStokStyle(stok);
  const kategoriStyle = getKategoriStyle(kategori);
  const hargaFormatted = formatRupiah(harga);
  const hargaDiskon = diskon > 0 ? Math.round(harga * (1 - diskon / 100)) : harga;

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        style={styles.card}
      >
        {/* ===== HEADER VISUAL ===== */}
        <LinearGradient
          colors={kategoriStyle.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          {/* Layered depth effect */}
          <View style={styles.bubble1} />
          <View style={styles.bubble2} />
          <View style={styles.bubble3} />
          <View style={styles.cyanRing} />
          <View style={styles.glassLayer} />

          {/* Center icon */}
          <View style={styles.iconCenter}>
            <View style={styles.iconCircle}>
              <Ionicons
                name={kategoriStyle.icon}
                size={42}
                color="rgba(255,255,255,0.95)"
              />
            </View>
          </View>

          {/* Top-left: Kategori badge */}
          <View style={styles.topLeft}>
            <View style={styles.kategoriBadge}>
              <Ionicons name={kategoriStyle.icon} size={10} color="#FFFFFF" />
              <Text style={styles.kategoriText}>{kategori}</Text>
            </View>
          </View>

          {/* Top-right: Favorite */}
          <TouchableOpacity
            style={[styles.favoriteBtn, isFavorit && styles.favoriteBtnActive]}
            onPress={handleFavorite}
            activeOpacity={0.8}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name={isFavorit ? 'heart' : 'heart-outline'}
              size={18}
              color={isFavorit ? '#0891B2' : '#FFFFFF'}
            />
          </TouchableOpacity>

          {/* Bottom-left: Diskon badge */}
          {diskon > 0 && (
            <View style={styles.diskonBadge}>
              <Text style={styles.diskonText}>-{diskon}%</Text>
            </View>
          )}

          {/* Bottom-right: Stok badge */}
          <View
            style={[
              styles.stokBadge,
              { backgroundColor: stokStyle.floatingBg },
            ]}
          >
            <View style={[styles.stokDot, { backgroundColor: stokStyle.dot }]} />
            <Text style={[styles.stokText, { color: stokStyle.floatingText }]}>
              {stokStyle.label}
            </Text>
          </View>
        </LinearGradient>

        {/* ===== BODY ===== */}
        <View style={styles.body}>
          {/* Nama */}
          <Text style={styles.nama} numberOfLines={2}>
            {nama}
          </Text>

          {/* Rating + Terjual */}
          <View style={styles.ratingRow}>
            <View style={styles.ratingBox}>
              <Ionicons name="star" size={12} color="#FBBF24" />
              <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
            </View>
            <View style={styles.dotDivider} />
            <Text style={styles.terjualText}>{terjual} terjual</Text>
          </View>

          {/* Deskripsi */}
          <Text style={styles.deskripsi} numberOfLines={2}>
            {deskripsi}
          </Text>

          {/* Harga */}
          <View style={styles.priceRow}>
            <View style={{ flex: 1 }}>
              {diskon > 0 && (
                <Text style={styles.hargaCoret}>{hargaFormatted}</Text>
              )}
              <Text
                style={[
                  styles.harga,
                  { color: kategoriStyle.accent },
                ]}
              >
                {formatRupiah(hargaDiskon)}
              </Text>
            </View>

            {/* Quick buy button */}
            <TouchableOpacity
              style={styles.quickBuyBtn}
              activeOpacity={0.85}
              onPress={onPress}
            >
              <LinearGradient
                colors={kategoriStyle.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.quickBuyGradient}
              >
                <Ionicons name="cart" size={18} color="#FFFFFF" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

/* ========== HELPERS ========== */
const formatRupiah = (value: number): string => {
  if (!Number.isFinite(value)) return 'Rp 0';
  return 'Rp ' + Math.round(value).toLocaleString('id-ID');
};

const getStokStyle = (stok: number) => {
  if (stok <= 0) {
    return {
      bg: '#FEE2E2',
      dot: '#DC2626',
      text: '#7F1D1D',
      label: 'Habis',
      floatingBg: 'rgba(220, 38, 38, 0.9)',
      floatingText: '#FFFFFF',
    };
  }
  if (stok < 10) {
    return {
      bg: '#FEF3C7',
      dot: '#D97706',
      text: '#78350F',
      label: `Sisa ${stok}`,
      floatingBg: 'rgba(217, 119, 6, 0.9)',
      floatingText: '#FFFFFF',
    };
  }
  return {
    bg: '#E0F2FE',
    dot: '#0891B2',
    text: '#075985',
    label: `Stok ${stok}`,
    floatingBg: 'rgba(255,255,255,0.92)',
    floatingText: '#0C4A6E',
  };
};

/* ========== STYLES — OCEAN BLUE ========== */
const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#082F49',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.18,
        shadowRadius: 24,
      },
      android: { elevation: 8 },
    }),
  },

  /* ===== HEADER ===== */
  header: {
    height: 160,
    position: 'relative',
    overflow: 'hidden',
  },
  bubble1: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(34,211,238,0.18)',
  },
  bubble2: {
    position: 'absolute',
    bottom: -60,
    left: -60,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  bubble3: {
    position: 'absolute',
    top: 30,
    left: 30,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  cyanRing: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: 'rgba(34,211,238,0.45)',
  },
  glassLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '60%',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  iconCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  },

  /* Top row */
  topLeft: {
    position: 'absolute',
    top: 12,
    left: 12,
  },
  kategoriBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  kategoriText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  favoriteBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  favoriteBtnActive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#BAE6FD',
  },

  /* Bottom row */
  diskonBadge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: '#22D3EE',
    shadowColor: '#0891B2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 8,
    elevation: 4,
  },
  diskonText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#082F49',
    letterSpacing: 0.3,
  },
  stokBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  stokDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  stokText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.3,
  },

  /* ===== BODY ===== */
  body: {
    padding: 16,
  },
  nama: {
    fontSize: 16,
    fontWeight: '900',
    color: '#082F49',
    letterSpacing: 0.2,
    lineHeight: 22,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: '#FEF3C7',
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#92400E',
  },
  dotDivider: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#CBD5E1',
  },
  terjualText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },

  deskripsi: {
    fontSize: 12,
    color: '#0369A1',
    marginTop: 10,
    lineHeight: 18,
    fontWeight: '500',
  },

  /* Price row */
  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  hargaCoret: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '600',
    textDecorationLine: 'line-through',
    marginBottom: 2,
  },
  harga: {
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0.2,
  },
  quickBuyBtn: {
    borderRadius: 14,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#082F49',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
      },
      android: { elevation: 6 },
    }),
  },
  quickBuyGradient: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ProductCard;
// src/components/DiskonScreen.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo } from 'react';
import {
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

/* ========== TYPES ========== */
export interface DiskonProduct {
  id: number;
  nama: string;
  harga: number;
  deskripsi: string;
  kategori: string;
  stok: number;
  diskon: number;
  rating: number;
  terjual: number;
}

interface DiskonScreenProps {
  products: DiskonProduct[];
  onClose: () => void;
  onAddToCart: (product: DiskonProduct) => void;
  onPressProduct: (product: DiskonProduct) => void;
}

/* ========== MAIN COMPONENT ========== */
const DiskonScreen = ({
  products,
  onClose,
  onAddToCart,
  onPressProduct,
}: DiskonScreenProps) => {
  const totalHemat = useMemo(
    () =>
      products.reduce((sum, p) => {
        const diskonAmount = (p.harga * p.diskon) / 100;
        return sum + diskonAmount;
      }, 0),
    [products]
  );

  return (
    <View style={styles.root}>
      {/* ============ HEADER ============ */}
      <LinearGradient
        colors={['#7F1D1D', '#B91C1C', '#DC2626']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerBubble1} />
        <View style={styles.headerBubble2} />
        <View style={styles.headerGlass} />

        <View style={styles.headerContent}>
          {/* Top row */}
          <View style={styles.headerTopRow}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={onClose}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
            </TouchableOpacity>

            <View style={styles.headerTitleBox}>
              <Text style={styles.headerLabel}>DISKON SPESIAL</Text>
              <Text style={styles.headerTitle}>
                {products.length} Produk
              </Text>
            </View>

            <View style={styles.flashIconBox}>
              <Ionicons name="flash" size={22} color="#FBBF24" />
            </View>
          </View>

          {/* Hero card */}
          <View style={styles.heroCard}>
            <View style={styles.heroLeft}>
              <Text style={styles.heroLabel}>Total Hemat</Text>
              <Text style={styles.heroValue}>
                Rp {totalHemat.toLocaleString('id-ID')}
              </Text>
              <Text style={styles.heroSubtitle}>
                Jika kamu beli semua produk diskon
              </Text>
            </View>
            <LinearGradient
              colors={['rgba(251,191,36,0.25)', 'rgba(251,191,36,0.1)']}
              style={styles.heroIconBox}
            >
              <Ionicons name="pricetag" size={28} color="#FBBF24" />
            </LinearGradient>
          </View>
        </View>
      </LinearGradient>

      {/* ============ LIST PRODUK DISKON ============ */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🔥 Semua Diskon</Text>
          <Text style={styles.sectionCount}>{products.length} item</Text>
        </View>

        {products.map((product, index) => (
          <DiskonCard
            key={product.id}
            product={product}
            index={index}
            onAddToCart={() => onAddToCart(product)}
            onPress={() => onPressProduct(product)}
          />
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

/* ========== SUB-COMPONENT: DISKON CARD ========== */
const DiskonCard = ({
  product,
  index,
  onAddToCart,
  onPress,
}: {
  product: DiskonProduct;
  index: number;
  onAddToCart: () => void;
  onPress: () => void;
}) => {
  const hargaDiskon = Math.round(product.harga * (1 - product.diskon / 100));
  const hargaNormal = product.harga;
  const hemat = hargaNormal - hargaDiskon;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={onPress}
    >
      {/* ===== LEFT: NUMBER BADGE ===== */}
      <View style={styles.cardNumber}>
        <Text style={styles.cardNumberText}>{index + 1}</Text>
      </View>

      {/* ===== MIDDLE: INFO ===== */}
      <View style={styles.cardInfo}>
        <View style={styles.cardTopRow}>
          <View style={styles.diskonPill}>
            <Ionicons name="flash" size={10} color="#FFFFFF" />
            <Text style={styles.diskonPillText}>-{product.diskon}%</Text>
          </View>
          <View style={styles.ratingPill}>
            <Ionicons name="star" size={10} color="#FBBF24" />
            <Text style={styles.ratingPillText}>{product.rating.toFixed(1)}</Text>
          </View>
        </View>

        <Text style={styles.cardNama} numberOfLines={2}>
          {product.nama}
        </Text>

        <View style={styles.cardPriceRow}>
          <Text style={styles.cardHargaCoret}>
            Rp {hargaNormal.toLocaleString('id-ID')}
          </Text>
          <Text style={styles.cardHargaDiskon}>
            Rp {hargaDiskon.toLocaleString('id-ID')}
          </Text>
        </View>

        <View style={styles.cardBottomRow}>
          <View style={styles.hematBadge}>
            <Ionicons name="trending-down" size={10} color="#10B981" />
            <Text style={styles.hematText}>
              Hemat Rp {hemat.toLocaleString('id-ID')}
            </Text>
          </View>
          <Text style={styles.terjualText}>{product.terjual} terjual</Text>
        </View>
      </View>

      {/* ===== RIGHT: ADD BUTTON ===== */}
      <TouchableOpacity
        style={styles.cardAddBtn}
        onPress={(e) => {
          e.stopPropagation?.();
          onAddToCart();
        }}
        activeOpacity={0.85}
      >
        <LinearGradient
          colors={['#B91C1C', '#7F1D1D']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardAddGradient}
        >
          <Ionicons name="add" size={22} color="#FFFFFF" />
        </LinearGradient>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

/* ========== STYLES ========== */
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FDF8F3',
  },

  /* ============ HEADER ============ */
  header: {
    paddingTop: Platform.OS === 'android' ? 48 : 20,
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    position: 'relative',
    overflow: 'hidden',
  },
  headerBubble1: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  headerBubble2: {
    position: 'absolute',
    bottom: -70,
    left: -70,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(251,191,36,0.08)',
  },
  headerGlass: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '55%',
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  headerContent: {
    position: 'relative',
    zIndex: 2,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  headerTitleBox: {
    flex: 1,
  },
  headerLabel: {
    fontSize: 10,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.75)',
    letterSpacing: 1.5,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.3,
    marginTop: 4,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  flashIconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(251,191,36,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(251,191,36,0.3)',
  },

  /* Hero */
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  heroLeft: { flex: 1 },
  heroLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  heroValue: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FBBF24',
    marginTop: 4,
    letterSpacing: 0.3,
  },
  heroSubtitle: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
    fontWeight: '600',
  },
  heroIconBox: {
    width: 60,
    height: 60,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(251,191,36,0.3)',
  },

  /* ============ SCROLL ============ */
  scrollContent: {
    paddingTop: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#450A0A',
    letterSpacing: 0.2,
  },
  sectionCount: {
    fontSize: 12,
    fontWeight: '800',
    color: '#B91C1C',
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#FECACA',
  },

  /* ============ CARD ============ */
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: '#FEE2E2',
    ...Platform.select({
      ios: {
        shadowColor: '#7F1D1D',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
      },
      android: { elevation: 4 },
    }),
  },
  cardNumber: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  cardNumberText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#B91C1C',
  },
  cardInfo: {
    flex: 1,
  },
  cardTopRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 6,
  },
  diskonPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#DC2626',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  diskonPillText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  ratingPillText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#92400E',
  },
  cardNama: {
    fontSize: 13,
    fontWeight: '900',
    color: '#450A0A',
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  cardPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginTop: 6,
  },
  cardHargaCoret: {
    fontSize: 10,
    color: '#9CA3AF',
    fontWeight: '600',
    textDecorationLine: 'line-through',
  },
  cardHargaDiskon: {
    fontSize: 15,
    fontWeight: '900',
    color: '#B91C1C',
    letterSpacing: 0.2,
  },
  cardBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  hematBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  hematText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#065F46',
  },
  terjualText: {
    fontSize: 10,
    color: '#A3A3A3',
    fontWeight: '700',
  },

  /* Add button */
  cardAddBtn: {
    borderRadius: 14,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#B91C1C',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
      },
      android: { elevation: 6 },
    }),
  },
  cardAddGradient: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default DiskonScreen;
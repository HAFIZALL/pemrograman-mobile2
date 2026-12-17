// src/components/DetailModal.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Dimensions,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

/* ========== TYPES ========== */
export interface DetailModalData {
  nama: string;
  nim: string;
  jurusan: string;
  fakultas: string;
  angkatan: number;
  ipk: number;
  email: string;
  telepon: string;
  avatar: string;
  status: 'Aktif' | 'Cuti' | 'Lulus';
  favorit?: boolean;  // ← Tambahan dari ProfileCard
}

interface DetailModalProps {
  visible: boolean;
  onClose: () => void;
  data: DetailModalData | null;
}

/* ========== MAIN COMPONENT ========== */
const DetailModal = ({ visible, onClose, data }: DetailModalProps) => {
  if (!data) return null;

  const headerGradient = getGradientByFakultas(data.fakultas);
  const statusStyle = getStatusStyle(data.status);
  const safeIpk = Number.isFinite(data.ipk) ? data.ipk : 0;
  const safeAngkatan = Number.isFinite(data.angkatan) ? data.angkatan : 0;
  const initial = data.nama?.charAt(0)?.toUpperCase() ?? '?';

  return (
    <Modal
      transparent
      visible={visible}
      onRequestClose={onClose}
      animationType="slide"
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        {/* Backdrop */}
        <Pressable
          style={styles.backdrop}
          onPress={onClose}
          accessibilityLabel="Tutup detail"
          accessibilityRole="button"
        />

        {/* Sheet */}
        <View style={styles.sheet}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            bounces={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* ===== HERO GRADIENT ===== */}
            <LinearGradient
              colors={headerGradient as unknown as [string, string]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.hero}
            >
              {/* Handle bar */}
              <View style={styles.handle} />

              {/* Close button */}
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={onClose}
                activeOpacity={0.7}
                accessibilityLabel="Tutup"
                accessibilityRole="button"
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="close" size={18} color="#FFFFFF" />
              </TouchableOpacity>

              {/* Avatar dengan fallback + badge favorit */}
              <View style={styles.avatarWrapper}>
                {data.avatar ? (
                  <Image source={{ uri: data.avatar }} style={styles.avatar} />
                ) : (
                  <View style={[styles.avatar, styles.avatarFallback]}>
                    <Text style={styles.avatarInitial}>{initial}</Text>
                  </View>
                )}
                {data.favorit && (
                  <View style={styles.favoriteIndicator}>
                    <Ionicons name="star" size={13} color="#0A0A0A" />
                  </View>
                )}
              </View>

              {/* Nama + NIM */}
              <Text style={styles.nama}>{data.nama}</Text>
              <Text style={styles.nim}>NIM {data.nim}</Text>

              {/* Status */}
              <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                <View style={[styles.statusDot, { backgroundColor: statusStyle.dot }]} />
                <Text style={styles.statusText}>{data.status}</Text>
              </View>
            </LinearGradient>

            {/* ===== BODY ===== */}
            <View style={styles.body}>
              {/* Quick Stats */}
              <View style={styles.quickStats}>
                <View style={styles.quickStatItem}>
                  <View style={styles.quickIcon}>
                    <Ionicons name="trophy" size={16} color="#0A0A0A" />
                  </View>
                  <Text style={styles.quickValue}>{safeIpk.toFixed(2)}</Text>
                  <Text style={styles.quickLabel}>IPK</Text>
                </View>
                <View style={styles.quickDivider} />
                <View style={styles.quickStatItem}>
                  <View style={styles.quickIcon}>
                    <Ionicons name="calendar" size={16} color="#0A0A0A" />
                  </View>
                  <Text style={styles.quickValue}>{safeAngkatan}</Text>
                  <Text style={styles.quickLabel}>Angkatan</Text>
                </View>
                <View style={styles.quickDivider} />
                <View style={styles.quickStatItem}>
                  <View style={styles.quickIcon}>
                    <Ionicons name="checkmark-circle" size={16} color="#0A0A0A" />
                  </View>
                  <Text style={styles.quickValue}>S1</Text>
                  <Text style={styles.quickLabel}>Jenjang</Text>
                </View>
              </View>

              {/* Info Akademik */}
              <Text style={styles.sectionLabel}>INFORMASI AKADEMIK</Text>
              <View style={styles.card}>
                <DetailRow icon="school-outline" label="Jurusan" value={data.jurusan} />
                <View style={styles.rowDivider} />
                <DetailRow icon="business-outline" label="Fakultas" value={data.fakultas} />
                <View style={styles.rowDivider} />
                <DetailRow icon="id-card-outline" label="NIM" value={data.nim} />
              </View>

              {/* Kontak */}
              <Text style={styles.sectionLabel}>KONTAK</Text>
              <View style={styles.card}>
                <DetailRow icon="mail-outline" label="Email" value={data.email} numberOfLines={1} />
                <View style={styles.rowDivider} />
                <DetailRow icon="call-outline" label="Telepon" value={data.telepon} />
              </View>

              {/* Tombol Selesai */}
              <TouchableOpacity
                style={styles.closeButton}
                onPress={onClose}
                activeOpacity={0.85}
                accessibilityLabel="Selesai dan tutup"
                accessibilityRole="button"
              >
                <LinearGradient
                  colors={['#0A0A0A', '#262626']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.closeButtonGradient}
                >
                  <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" />
                  <Text style={styles.closeButtonText}>Selesai</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

/* ========== SUB-COMPONENTS ========== */
const DetailRow = ({
  icon,
  label,
  value,
  numberOfLines,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  numberOfLines?: number;
}) => (
  <View style={styles.detailRow}>
    <View style={styles.detailIcon}>
      <Ionicons name={icon} size={16} color="#0A0A0A" />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text
        style={styles.detailValue}
        numberOfLines={numberOfLines}
        ellipsizeMode="tail"
      >
        {value}
      </Text>
    </View>
  </View>
);

/* ========== HELPERS ========== */
const getGradientByFakultas = (fakultas: string): readonly [string, string] => {
  switch (fakultas) {
    case 'Ilmu Komputer':
      return ['#0A0A0A', '#262626'] as const;
    case 'Teknik':
      return ['#171717', '#404040'] as const;
    case 'Ekonomi':
      return ['#262626', '#525252'] as const;
    default:
      return ['#0A0A0A', '#262626'] as const;
  }
};

const getStatusStyle = (status: string) => {
  switch (status) {
    case 'Aktif':
      return { bg: 'rgba(255,255,255,0.15)', dot: '#22C55E' };  // Hijau
    case 'Cuti':
      return { bg: 'rgba(255,255,255,0.15)', dot: '#F59E0B' };  // Amber
    case 'Lulus':
      return { bg: 'rgba(255,255,255,0.15)', dot: '#3B82F6' };  // Biru
    default:
      return { bg: 'rgba(255,255,255,0.15)', dot: '#FFFFFF' };
  }
};

/* ========== STYLES ========== */
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    maxHeight: SCREEN_HEIGHT * 0.9,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: 'hidden',
  },
  scrollContent: {
    paddingBottom: 12,
  },

  /* ===== HERO ===== */
  hero: {
    paddingTop: 8,
    paddingBottom: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.4)',
    marginBottom: 4,
  },
  closeBtn: {
    position: 'absolute',
    top: 14,
    right: 16,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  avatarWrapper: {
    padding: 3,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginTop: 10,
    marginBottom: 12,
    position: 'relative', // ← penting untuk favoriteIndicator
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#E5E5E5',
  },
  avatarFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  avatarInitial: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  favoriteIndicator: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#0A0A0A',
    ...{
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 3,
    },
  },
  nama: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  nim: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: '500',
    marginTop: 4,
    letterSpacing: 0.2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 6,
    marginTop: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },

  /* ===== BODY ===== */
  body: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  /* Quick Stats */
  quickStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderRadius: 16,
    paddingVertical: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  quickStatItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  quickIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
    backgroundColor: '#F0F0F0',
  },
  quickValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0A0A0A',
  },
  quickLabel: {
    fontSize: 10,
    color: '#737373',
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  quickDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E5E5E5',
  },

  /* Section */
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#737373',
    letterSpacing: 0.8,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 4,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    gap: 12,
  },
  detailIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
  },
  detailLabel: {
    fontSize: 11,
    color: '#737373',
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  detailValue: {
    fontSize: 14,
    color: '#0A0A0A',
    fontWeight: '700',
    marginTop: 2,
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginLeft: 58,
  },

  /* Close Button */
  closeButton: {
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 8,
  },
  closeButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
  },
  closeButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
});

export default DetailModal;
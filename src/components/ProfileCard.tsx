// src/components/ProfileCard.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Platform,
  StyleSheet,
  Text,
  View
} from 'react-native';

/* ========== TYPES ========== */
export interface ProfileCardProps {
  nama: string;
  nim: string;
  programStudi: string;
  fakultas?: string;
  angkatan?: number;
  ipk?: number;
  email?: string;
  telepon?: string;
  status?: 'Aktif' | 'Cuti' | 'Lulus';
}

/* ========== MAIN COMPONENT ========== */
const ProfileCard = ({
  nama,
  nim,
  programStudi,
  fakultas = 'Ilmu Komputer',
  angkatan = 2024,
  ipk = 3.85,
  email,
  telepon,
  status = 'Aktif',
}: ProfileCardProps) => {
  const initial = nama?.charAt(0)?.toUpperCase() ?? '?';
  const statusColor = getStatusColor(status);

  return (
    <View style={styles.card}>
      {/* ============ HEADER GRADIENT ============ */}
      <LinearGradient
        colors={['#0C4A6E', '#075985', '#082F49']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        {/* Dekorasi */}
        <View style={styles.bubble1} />
        <View style={styles.bubble2} />
        <View style={styles.cyanRing} />
        <View style={styles.glassLayer} />

        {/* Status badge */}
        <View style={styles.statusBadge}>
          <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
          <Text style={styles.statusText}>{status}</Text>
        </View>

        {/* Avatar */}
        <View style={styles.avatarWrapper}>
          <LinearGradient
            colors={['#22D3EE', '#0891B2']}
            style={styles.avatarRing}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarInitial}>{initial}</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Nama */}
        <Text style={styles.nama}>{nama}</Text>

        {/* NIM */}
        <View style={styles.nimRow}>
          <Ionicons name="id-card-outline" size={12} color="rgba(255,255,255,0.75)" />
          <Text style={styles.nim}>{nim}</Text>
        </View>
      </LinearGradient>

      {/* ============ BODY ============ */}
      <View style={styles.body}>
        {/* Program Studi */}
        <View style={styles.mainInfo}>
          <View style={styles.iconBadge}>
            <Ionicons name="school" size={20} color="#0369A1" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.infoLabel}>PROGRAM STUDI</Text>
            <Text style={styles.infoValue}>{programStudi}</Text>
            <Text style={styles.infoSub}>{fakultas}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Grid Stats */}
        <View style={styles.grid}>
          <StatBox
            icon="trophy"
            label="IPK"
            value={ipk.toFixed(2)}
            highlight={ipk >= 3.75}
          />
          <StatBox icon="calendar" label="Angkatan" value={angkatan.toString()} />
        </View>

        {/* Kontak */}
        {(email || telepon) && (
          <>
            <View style={styles.divider} />
            <View style={styles.contactGroup}>
              {email && (
                <View style={styles.contactRow}>
                  <View style={styles.contactIcon}>
                    <Ionicons name="mail" size={13} color="#0369A1" />
                  </View>
                  <Text style={styles.contactText} numberOfLines={1}>
                    {email}
                  </Text>
                </View>
              )}
              {telepon && (
                <View style={styles.contactRow}>
                  <View style={styles.contactIcon}>
                    <Ionicons name="call" size={13} color="#0369A1" />
                  </View>
                  <Text style={styles.contactText} numberOfLines={1}>
                    {telepon}
                  </Text>
                </View>
              )}
            </View>
          </>
        )}
      </View>
    </View>
  );
};

/* ========== SUB-COMPONENTS ========== */
interface StatBoxProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  highlight?: boolean;
}

const StatBox = ({ icon, label, value, highlight }: StatBoxProps) => (
  <View style={styles.statBox}>
    <View style={[styles.statIconBox, highlight && styles.statIconHighlight]}>
      <Ionicons name={icon} size={16} color={highlight ? '#22D3EE' : '#0369A1'} />
    </View>
    <Text style={styles.statLabel}>{label}</Text>
    <Text style={[styles.statValue, highlight && styles.statValueHighlight]}>
      {value}
    </Text>
  </View>
);

/* ========== HELPERS ========== */
const getStatusColor = (status: string): string => {
  switch (status) {
    case 'Aktif': return '#22D3EE';
    case 'Cuti': return '#F59E0B';
    case 'Lulus': return '#3B82F6';
    default: return '#FFFFFF';
  }
};

/* ========== STYLES — OCEAN BLUE ========== */
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    marginHorizontal: 20,
    marginVertical: 10,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#082F49',
        shadowOffset: { width: 0, height: 16 },
        shadowOpacity: 0.22,
        shadowRadius: 28,
      },
      android: { elevation: 10 },
    }),
  },

  /* ============ HEADER ============ */
  header: {
    paddingTop: 24,
    paddingBottom: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  bubble1: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(34,211,238,0.1)',
  },
  bubble2: {
    position: 'absolute',
    bottom: -70,
    left: -70,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  cyanRing: {
    position: 'absolute',
    top: 20,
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
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  statusBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  avatarWrapper: {
    marginBottom: 14,
  },
  avatarRing: {
    padding: 4,
    borderRadius: 50,
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 8,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    fontSize: 36,
    fontWeight: '900',
    color: '#0C4A6E',
    letterSpacing: -1,
  },
  nama: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.3,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.25)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  nimRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 8,
  },
  nim: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  /* ============ BODY ============ */
  body: {
    padding: 20,
  },
  mainInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBadge: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E0F2FE',
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#0369A1',
    letterSpacing: 1,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '900',
    color: '#082F49',
    marginTop: 2,
  },
  infoSub: {
    fontSize: 11,
    color: '#0891B2',
    fontWeight: '600',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#E0F2FE',
    marginVertical: 16,
  },

  /* Grid */
  grid: {
    flexDirection: 'row',
    gap: 10,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    backgroundColor: '#F0F9FF',
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  statIconBox: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E0F2FE',
    marginBottom: 8,
  },
  statIconHighlight: {
    backgroundColor: 'rgba(34,211,238,0.18)',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#0891B2',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '900',
    color: '#082F49',
    marginTop: 4,
  },
  statValueHighlight: {
    color: '#0369A1',
  },

  /* Kontak */
  contactGroup: {
    gap: 10,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  contactIcon: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactText: {
    fontSize: 13,
    color: '#082F49',
    flex: 1,
    fontWeight: '600',
  },
});

export default ProfileCard;
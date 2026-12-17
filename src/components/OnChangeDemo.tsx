// src/components/OnChangeDemo.tsx
import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

const OnChangeDemo = () => {
  /* ========== STATE UTAMA ========== */
  const [teks, setTeks] = useState('');

  /* ========== STATE LOG (riwayat perubahan) ========== */
  const [log, setLog] = useState<string[]>([]);

  /* ========== HANDLER onChangeText ========== */
  const handleChangeText = (nilaiBaru: string) => {
    // 1. Simpan nilai baru ke state
    setTeks(nilaiBaru);

    // 2. Catat ke log (max 8 entri terakhir)
    setLog((prev) => {
      const entri = `"${nilaiBaru}" (${nilaiBaru.length} char)`;
      const baru = [entri, ...prev];
      return baru.slice(0, 8);
    });
  };

  /* ========== ANALISIS TEKS ========== */
  const jumlahKarakter = teks.length;
  const jumlahKata = teks.trim() === '' ? 0 : teks.trim().split(/\s+/).length;
  const tanpaSpasi = teks.replace(/\s/g, '').length;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>onChangeText DEMO</Text>

      {/* ========== INPUT ========== */}
      <Text style={styles.fieldLabel}>Ketik Sesuatu</Text>
      <TextInput
        style={styles.input}
        placeholder="Mulai mengetik di sini..."
        placeholderTextColor="#94A3B8"
        value={teks}
        onChangeText={handleChangeText}
        autoCapitalize="none"
      />

      {/* ========== HASIL STATE ========== */}
      <View style={styles.resultBox}>
        <Text style={styles.resultLabel}>// NILAI STATE SEKARANG</Text>
        <Text style={styles.resultValue}>
          {teks === '' ? '(kosong)' : teks}
        </Text>
      </View>

      {/* ========== ANALISIS ========== */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{jumlahKarakter}</Text>
          <Text style={styles.statLabel}>Karakter</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{jumlahKata}</Text>
          <Text style={styles.statLabel}>Kata</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{tanpaSpasi}</Text>
          <Text style={styles.statLabel}>Tanpa Spasi</Text>
        </View>
      </View>

      {/* ========== LOG PERUBAHAN ========== */}
      <Text style={styles.logLabel}>// LOG onChangeText</Text>
      <View style={styles.logBox}>
        {log.length === 0 ? (
          <Text style={styles.logEmpty}>
            Belum ada perubahan — coba ketik sesuatu.
          </Text>
        ) : (
          <ScrollView style={{ maxHeight: 160 }} nestedScrollEnabled>
            {log.map((entri, index) => (
              <View key={index} style={styles.logRow}>
                <View
                  style={[
                    styles.logDot,
                    index === 0 && styles.logDotActive,
                  ]}
                />
                <Text
                  style={[
                    styles.logText,
                    index === 0 && styles.logTextActive,
                  ]}
                  numberOfLines={1}
                >
                  {entri}
                </Text>
              </View>
            ))}
          </ScrollView>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#BAE6FD',
    shadowColor: '#082F49',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 4,
  },
  title: {
    fontSize: 12,
    fontWeight: '900',
    color: '#0369A1',
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0891B2',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#F0F9FF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 14,
    color: '#082F49',
    fontWeight: '600',
    borderWidth: 1.5,
    borderColor: '#BAE6FD',
    marginBottom: 14,
  },

  /* Hasil state */
  resultBox: {
    backgroundColor: 'rgba(15,23,42,0.95)',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1.5,
    borderColor: '#22D3EE',
    marginBottom: 14,
  },
  resultLabel: {
    fontSize: 9,
    fontWeight: '900',
    color: '#22D3EE',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  resultValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#E0F2FE',
    minHeight: 20,
  },

  /* Stats */
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#F0F9FF',
    borderRadius: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E0F2FE',
    marginBottom: 14,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0369A1',
  },
  statLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#0891B2',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#BAE6FD',
    marginVertical: 4,
  },

  /* Log */
  logLabel: {
    fontSize: 10,
    fontWeight: '900',
    color: '#0369A1',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  logBox: {
    backgroundColor: '#F0F9FF',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E0F2FE',
    minHeight: 60,
  },
  logEmpty: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '600',
    fontStyle: 'italic',
  },
  logRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 4,
  },
  logDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#BAE6FD',
  },
  logDotActive: {
    backgroundColor: '#22D3EE',
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  logText: {
    flex: 1,
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
    fontFamily: 'monospace',
  },
  logTextActive: {
    color: '#0C4A6E',
    fontWeight: '800',
  },
});

export default OnChangeDemo;
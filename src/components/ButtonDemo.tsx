// src/components/ButtonDemo.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const ButtonDemo = () => {
  /* ========== STATE ========== */
  const [counter, setCounter] = useState(0);
  const [pesan, setPesan] = useState('Belum ada aksi');
  const [isPressed, setIsPressed] = useState(false);

  /* ========== CONTOH 1: Ubah State ========== */
  const handleTambahCounter = () => {
    setCounter((prev) => prev + 1);
    setPesan(`Counter dinaikkan ke ${counter + 1}`);
  };

  /* ========== CONTOH 2: Tampilkan Alert ========== */
  const handleTampilkanPesan = () => {
    Alert.alert(
      '🎉 Halo!',
      'Tombol berhasil ditekan!',
      [{ text: 'OK', onPress: () => setPesan('Alert sudah ditutup') }]
    );
  };

  /* ========== CONTOH 3: Reset ========== */
  const handleReset = () => {
    setCounter(0);
    setPesan('Data sudah di-reset');
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>BUTTON & PRESSABLE DEMO</Text>

      {/* ========== STATUS AREA ========== */}
      <View style={styles.statusBox}>
        <Text style={styles.statusLabel}>// STATUS</Text>
        <Text style={styles.statusValue}>{pesan}</Text>
        <View style={styles.counterRow}>
          <Ionicons name="calculator" size={14} color="#22D3EE" />
          <Text style={styles.counterText}>
            Counter: <Text style={styles.counterNumber}>{counter}</Text>
          </Text>
        </View>
      </View>

      {/* ========== CONTOH 1: TouchableOpacity (Ubah State) ========== */}
      <Text style={styles.sectionLabel}>1 · UBAH STATE</Text>
      <TouchableOpacity
        onPress={handleTambahCounter}
        activeOpacity={0.85}
        style={styles.btnWrap}
      >
        <LinearGradient
          colors={['#0891B2', '#0C4A6E']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.btnGradient}
        >
          <Ionicons name="add-circle" size={18} color="#FFFFFF" />
          <Text style={styles.btnText}>Tambah Counter</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* ========== CONTOH 2: Pressable (Tampilkan Alert) ========== */}
      <Text style={styles.sectionLabel}>2 · TAMPILKAN PESAN</Text>
      <Pressable
        onPress={handleTampilkanPesan}
        onPressIn={() => setIsPressed(true)}
        onPressOut={() => setIsPressed(false)}
        style={[
          styles.pressableBtn,
          isPressed && styles.pressableBtnPressed,
        ]}
      >
        <Ionicons
          name="chatbubble-ellipses"
          size={18}
          color={isPressed ? '#FFFFFF' : '#0369A1'}
        />
        <Text
          style={[
            styles.pressableText,
            isPressed && styles.pressableTextPressed,
          ]}
        >
          {isPressed ? 'Lepas untuk lihat pesan...' : 'Tekan Saya'}
        </Text>
      </Pressable>

      {/* ========== CONTOH 3: Reset (TouchableOpacity outline) ========== */}
      <Text style={styles.sectionLabel}>3 · RESET</Text>
      <TouchableOpacity
        onPress={handleReset}
        activeOpacity={0.7}
        style={styles.resetBtn}
        disabled={counter === 0 && pesan === 'Belum ada aksi'}
      >
        <Ionicons name="refresh" size={16} color="#0369A1" />
        <Text style={styles.resetText}>Reset Semua</Text>
      </TouchableOpacity>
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
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#0891B2',
    letterSpacing: 1,
    marginTop: 14,
    marginBottom: 8,
  },

  /* Status */
  statusBox: {
    backgroundColor: 'rgba(15,23,42,0.95)',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1.5,
    borderColor: '#22D3EE',
  },
  statusLabel: {
    fontSize: 9,
    fontWeight: '900',
    color: '#22D3EE',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  statusValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#E0F2FE',
    marginBottom: 8,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  counterText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },
  counterNumber: {
    color: '#22D3EE',
    fontWeight: '900',
    fontSize: 14,
  },

  /* Button gradient */
  btnWrap: {
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#0891B2',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  btnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.3,
  },

  /* Pressable */
  pressableBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#F0F9FF',
    borderWidth: 1.5,
    borderColor: '#BAE6FD',
  },
  pressableBtnPressed: {
    backgroundColor: '#0369A1',
    borderColor: '#0369A1',
    transform: [{ scale: 0.97 }],
  },
  pressableText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0369A1',
  },
  pressableTextPressed: {
    color: '#FFFFFF',
  },

  /* Reset */
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#BAE6FD',
    borderStyle: 'dashed',
  },
  resetText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0369A1',
  },
});

export default ButtonDemo;
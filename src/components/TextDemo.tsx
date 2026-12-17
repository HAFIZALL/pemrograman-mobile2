// src/components/TextDemo.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

/* ========== CONTOH 1: INPUT + TAMPILAN ========== */
export const TextInputBasic = () => {
  const [teks, setTeks] = useState('');

  return (
    <View style={textStyles.card}>
      <Text style={textStyles.label}>1 · INPUT + TAMPILAN</Text>

      <TextInput
        style={textStyles.input}
        placeholder="Ketik nama kamu..."
        placeholderTextColor="#94A3B8"
        value={teks}
        onChangeText={setTeks}
      />

      <View style={textStyles.resultBox}>
        <Text style={textStyles.resultLabel}>Hasil:</Text>
        <Text style={textStyles.resultValue}>
          {teks.length > 0 ? teks : 'Belum ada teks'}
        </Text>
      </View>

      <Text style={textStyles.counter}>{teks.length} karakter</Text>
    </View>
  );
};

/* ========== CONTOH 2: TOMBOL UBAH TEKS ========== */
export const TextTombolUbah = () => {
  const [teks, setTeks] = useState('Halo!');

  const daftarTeks = [
    'Halo!',
    'Selamat Pagi ☀️',
    'Selamat Siang 🌤️',
    'Selamat Malam 🌙',
    'Terima kasih!',
  ];

  const handleUbah = () => {
    const randomIndex = Math.floor(Math.random() * daftarTeks.length);
    setTeks(daftarTeks[randomIndex]);
  };

  return (
    <View style={textStyles.card}>
      <Text style={textStyles.label}>2 · TOMBOL UBAH TEKS</Text>

      <View style={textStyles.resultBox}>
        <Text style={textStyles.resultValue}>{teks}</Text>
      </View>

      <View style={textStyles.buttonRow}>
        <TouchableOpacity
          style={textStyles.button}
          onPress={handleUbah}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['#0891B2', '#0C4A6E']}
            style={textStyles.buttonGradient}
          >
            <Ionicons name="shuffle" size={16} color="#FFF" />
            <Text style={textStyles.buttonText}>Ubah Acak</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={textStyles.button}
          onPress={() => setTeks('')}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['#0369A1', '#082F49']}
            style={textStyles.buttonGradient}
          >
            <Ionicons name="trash-outline" size={16} color="#FFF" />
            <Text style={textStyles.buttonText}>Hapus</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

/* ========== CONTOH 3: LIVE PREVIEW ========== */
export const TextLivePreview = () => {
  const [nama, setNama] = useState('');
  const [npm, setNpm] = useState('');
  const [prodi, setProdi] = useState('');

  const isComplete = nama && npm && prodi;

  const handleReset = () => {
    setNama('');
    setNpm('');
    setProdi('');
  };

  return (
    <View style={textStyles.card}>
      <Text style={textStyles.label}>3 · LIVE PREVIEW</Text>

      <TextInput
        style={textStyles.input}
        placeholder="Nama lengkap"
        placeholderTextColor="#94A3B8"
        value={nama}
        onChangeText={setNama}
      />

      <TextInput
        style={textStyles.input}
        placeholder="NPM"
        placeholderTextColor="#94A3B8"
        value={npm}
        onChangeText={setNpm}
        keyboardType="numeric"
        maxLength={10}
      />

      <TextInput
        style={textStyles.input}
        placeholder="Program Studi"
        placeholderTextColor="#94A3B8"
        value={prodi}
        onChangeText={setProdi}
      />

      {isComplete ? (
        <LinearGradient colors={['#0891B2', '#0C4A6E']} style={textStyles.preview}>
          <Text style={textStyles.previewLabel}>✅ PREVIEW</Text>
          <Text style={textStyles.previewNama}>{nama}</Text>
          <Text style={textStyles.previewDetail}>
            {npm} · {prodi}
          </Text>
        </LinearGradient>
      ) : (
        <View style={textStyles.previewEmpty}>
          <Ionicons name="alert-circle-outline" size={18} color="#0369A1" />
          <Text style={textStyles.previewEmptyText}>
            Lengkapi data untuk preview
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={textStyles.button}
        onPress={handleReset}
        activeOpacity={0.85}
      >
        <LinearGradient
          colors={['#0369A1', '#082F49']}
          style={textStyles.buttonGradient}
        >
          <Ionicons name="refresh" size={16} color="#FFF" />
          <Text style={textStyles.buttonText}>Reset Semua</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

/* ========== STYLES — OCEAN BLUE ========== */
export const textStyles = StyleSheet.create({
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
  label: {
    fontSize: 11,
    fontWeight: '800',
    color: '#0369A1',
    letterSpacing: 1,
    marginBottom: 14,
    textTransform: 'uppercase',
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
    marginBottom: 12,
  },
  resultBox: {
    backgroundColor: '#F0F9FF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#BAE6FD',
    marginBottom: 8,
    minHeight: 60,
    justifyContent: 'center',
  },
  resultLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#0891B2',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#082F49',
  },
  counter: {
    fontSize: 11,
    color: '#0891B2',
    fontWeight: '600',
    textAlign: 'right',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  button: {
    flex: 1,
    borderRadius: 14,
    overflow: 'hidden',
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 13,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  preview: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  previewLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.75)',
    letterSpacing: 1,
    marginBottom: 8,
  },
  previewNama: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  previewDetail: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: '600',
    marginTop: 4,
  },
  previewEmpty: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#E0F2FE',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: '#7DD3FC',
    borderStyle: 'dashed',
  },
  previewEmptyText: {
    fontSize: 12,
    color: '#0369A1',
    fontWeight: '600',
    flex: 1,
  },
});
// src/components/MahasiswaForm.tsx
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

const MahasiswaForm = () => {
  /* ==========================================
     STATE (3 useState terpisah)
  ========================================== */
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [programStudi, setProgramStudi] = useState('');

  /* ==========================================
     CEK KELENGKAPAN
  ========================================== */
  const isComplete =
    nama.trim() !== '' &&
    nim.trim() !== '' &&
    programStudi.trim() !== '';

  /* ==========================================
     RESET FORM
  ========================================== */
  const handleReset = () => {
    setNama('');
    setNim('');
    setProgramStudi('');
  };

  const isAnyFilled =
    nama !== '' || nim !== '' || programStudi !== '';

  return (
    <View style={styles.card}>
      {/* ===== TITLE ===== */}
      <Text style={styles.title}>FORM MAHASISWA</Text>

      {/* ===== INPUT NAMA ===== */}
      <Text style={styles.fieldLabel}>Nama Lengkap</Text>
      <TextInput
        style={styles.input}
        placeholder="Contoh: Hafiz Al Fathin"
        placeholderTextColor="#94A3B8"
        value={nama}
        onChangeText={setNama}
        autoCapitalize="words"
      />

      {/* ===== INPUT NIM ===== */}
      <Text style={styles.fieldLabel}>NIM</Text>
      <TextInput
        style={styles.input}
        placeholder="Contoh: 242505040"
        placeholderTextColor="#94A3B8"
        value={nim}
        onChangeText={setNim}
        keyboardType="numeric"
        maxLength={12}
      />

      {/* ===== INPUT PROGRAM STUDI ===== */}
      <Text style={styles.fieldLabel}>Program Studi</Text>
      <TextInput
        style={styles.input}
        placeholder="Contoh: Sistem Informasi"
        placeholderTextColor="#94A3B8"
        value={programStudi}
        onChangeText={setProgramStudi}
        autoCapitalize="words"
      />

      {/* ===== LIVE PREVIEW ===== */}
      <View style={styles.previewBox}>
        <Text style={styles.previewLabel}>// LIVE DATA</Text>

        <View style={styles.previewRow}>
          <Ionicons name="person" size={14} color="#22D3EE" />
          <Text style={styles.previewKey}>Nama</Text>
          <Text style={styles.previewValue} numberOfLines={1}>
            {nama || '—'}
          </Text>
        </View>

        <View style={styles.previewRow}>
          <Ionicons name="id-card" size={14} color="#22D3EE" />
          <Text style={styles.previewKey}>NIM</Text>
          <Text style={styles.previewValue} numberOfLines={1}>
            {nim || '—'}
          </Text>
        </View>

        <View style={[styles.previewRow, styles.previewRowLast]}>
          <Ionicons name="school" size={14} color="#22D3EE" />
          <Text style={styles.previewKey}>Prodi</Text>
          <Text style={styles.previewValue} numberOfLines={1}>
            {programStudi || '—'}
          </Text>
        </View>
      </View>

      {/* ===== STATUS KELENGKAPAN ===== */}
      {isComplete ? (
        <LinearGradient
          colors={['#0891B2', '#0C4A6E']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statusBox}
        >
          <Ionicons
            name="checkmark-circle"
            size={18}
            color="#22D3EE"
          />
          <Text style={styles.statusText}>Data lengkap ✓</Text>
        </LinearGradient>
      ) : (
        <View style={styles.statusEmpty}>
          <Ionicons
            name="alert-circle-outline"
            size={16}
            color="#0369A1"
          />
          <Text style={styles.statusEmptyText}>
            Lengkapi semua field
          </Text>
        </View>
      )}

      {/* ===== TOMBOL RESET ===== */}
      <TouchableOpacity
        style={[
          styles.resetBtn,
          !isAnyFilled && styles.resetBtnDisabled,
        ]}
        onPress={handleReset}
        activeOpacity={0.85}
        disabled={!isAnyFilled}
      >
        <Ionicons
          name="refresh"
          size={14}
          color={isAnyFilled ? '#0369A1' : '#94A3B8'}
        />
        <Text
          style={[
            styles.resetText,
            !isAnyFilled && styles.resetTextDisabled,
          ]}
        >
          Reset Form
        </Text>
      </TouchableOpacity>
    </View>
  );
};

/* ==========================================
   STYLES
========================================== */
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
    marginTop: 4,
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

  /* ===== Preview Live Data ===== */
  previewBox: {
    marginTop: 8,
    backgroundColor: 'rgba(15,23,42,0.95)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#22D3EE',
  },
  previewLabel: {
    fontSize: 10,
    fontWeight: '900',
    color: '#22D3EE',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(34,211,238,0.15)',
  },
  previewRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  previewKey: {
    width: 44,
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
  },
  previewValue: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: '#E0F2FE',
  },

  /* ===== Status Kelengkapan ===== */
  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#E0F2FE',
  },
  statusEmpty: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#E0F2FE',
    borderWidth: 1.5,
    borderColor: '#7DD3FC',
    borderStyle: 'dashed',
  },
  statusEmptyText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0369A1',
  },

  /* ===== Tombol Reset ===== */
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#BAE6FD',
    borderStyle: 'dashed',
  },
  resetBtnDisabled: {
    borderColor: '#E2E8F0',
    opacity: 0.6,
  },
  resetText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0369A1',
  },
  resetTextDisabled: {
    color: '#94A3B8',
  },
});

export default MahasiswaForm;
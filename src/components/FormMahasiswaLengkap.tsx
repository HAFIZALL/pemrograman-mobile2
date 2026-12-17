// src/components/FormMahasiswaLengkap.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

/* ========== TYPES ========== */
interface DataMahasiswa {
  nama: string;
  nim: string;
  email: string;
  programStudi: string;
  waktuSimpan: string;
}

/* ========== KOMPONEN ========== */
const FormMahasiswaLengkap = () => {
  /* ===== STATE INPUT ===== */
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [email, setEmail] = useState('');
  const [programStudi, setProgramStudi] = useState('');

  /* ===== STATE DATA TERSIMPAN ===== */
  const [dataTersimpan, setDataTersimpan] = useState<DataMahasiswa | null>(null);

  /* ===== STATE ERROR ===== */
  const [errors, setErrors] = useState<Record<string, string>>({});

  /* ===== VALIDASI ===== */
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!nama.trim()) {
      newErrors.nama = 'Nama wajib diisi';
    } else if (nama.trim().length < 3) {
      newErrors.nama = 'Nama minimal 3 karakter';
    }

    if (!nim.trim()) {
      newErrors.nim = 'NIM wajib diisi';
    } else if (!/^\d{9,12}$/.test(nim.trim())) {
      newErrors.nim = 'NIM harus 9–12 digit angka';
    }

    if (!email.trim()) {
      newErrors.email = 'Email wajib diisi';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Format email tidak valid';
    }

    if (!programStudi.trim()) {
      newErrors.programStudi = 'Program studi wajib diisi';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ===== HANDLER SIMPAN ===== */
  const handleSimpan = () => {
    if (!validate()) {
      Alert.alert('⚠️ Periksa Form', 'Ada field yang belum lengkap atau tidak valid.');
      return;
    }

    const data: DataMahasiswa = {
      nama: nama.trim(),
      nim: nim.trim(),
      email: email.trim(),
      programStudi: programStudi.trim(),
      waktuSimpan: new Date().toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    setDataTersimpan(data);

    Alert.alert(
      '✅ Data Tersimpan',
      `Nama: ${data.nama}\nNIM: ${data.nim}\nEmail: ${data.email}\nProdi: ${data.programStudi}`
    );
  };

  /* ===== HANDLER RESET ===== */
  const handleReset = () => {
    setNama('');
    setNim('');
    setEmail('');
    setProgramStudi('');
    setErrors({});
    setDataTersimpan(null);
  };

  /* ===== HANDLER HAPUS DATA TERSIMPAN ===== */
  const handleHapusData = () => {
    setDataTersimpan(null);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 24 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.title}>FORM DATA MAHASISWA</Text>

          {/* ===== NAMA ===== */}
          <Text style={styles.fieldLabel}>
            Nama Lengkap <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={[styles.input, errors.nama && styles.inputError]}
            placeholder="Contoh: Hafiz Al Fathin"
            placeholderTextColor="#94A3B8"
            value={nama}
            onChangeText={(v) => {
              setNama(v);
              if (errors.nama) setErrors({ ...errors, nama: '' });
            }}
            autoCapitalize="words"
          />
          {errors.nama && <Text style={styles.errorText}>{errors.nama}</Text>}

          {/* ===== NIM ===== */}
          <Text style={styles.fieldLabel}>
            NIM <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={[styles.input, errors.nim && styles.inputError]}
            placeholder="Contoh: 242505040"
            placeholderTextColor="#94A3B8"
            value={nim}
            onChangeText={(v) => {
              setNim(v);
              if (errors.nim) setErrors({ ...errors, nim: '' });
            }}
            keyboardType="numeric"
            maxLength={12}
          />
          {errors.nim && <Text style={styles.errorText}>{errors.nim}</Text>}

          {/* ===== EMAIL ===== */}
          <Text style={styles.fieldLabel}>
            Email <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={[styles.input, errors.email && styles.inputError]}
            placeholder="hafiz@student.ac.id"
            placeholderTextColor="#94A3B8"
            value={email}
            onChangeText={(v) => {
              setEmail(v);
              if (errors.email) setErrors({ ...errors, email: '' });
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

          {/* ===== PROGRAM STUDI ===== */}
          <Text style={styles.fieldLabel}>
            Program Studi <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={[styles.input, errors.programStudi && styles.inputError]}
            placeholder="Contoh: Sistem Informasi"
            placeholderTextColor="#94A3B8"
            value={programStudi}
            onChangeText={(v) => {
              setProgramStudi(v);
              if (errors.programStudi)
                setErrors({ ...errors, programStudi: '' });
            }}
            autoCapitalize="words"
          />
          {errors.programStudi && (
            <Text style={styles.errorText}>{errors.programStudi}</Text>
          )}

          {/* ===== TOMBOL SIMPAN ===== */}
          <TouchableOpacity
            style={styles.btnWrap}
            onPress={handleSimpan}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#0891B2', '#0C4A6E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.btnGradient}
            >
              <Ionicons name="save" size={18} color="#FFFFFF" />
              <Text style={styles.btnText}>Simpan Data</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* ===== TOMBOL RESET ===== */}
          <TouchableOpacity
            style={styles.resetBtn}
            onPress={handleReset}
            activeOpacity={0.7}
            disabled={!nama && !nim && !email && !programStudi}
          >
            <Ionicons name="refresh" size={14} color="#0369A1" />
            <Text style={styles.resetText}>Reset Form</Text>
          </TouchableOpacity>
        </View>

        {/* ===== HASIL DATA TERSIMPAN ===== */}
        {dataTersimpan && (
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <View style={styles.resultHeaderLeft}>
                <View style={styles.resultDot} />
                <Text style={styles.resultTitle}>DATA MAHASISWA</Text>
              </View>
              <TouchableOpacity
                onPress={handleHapusData}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="close-circle" size={20} color="#94A3B8" />
              </TouchableOpacity>
            </View>

            {/* Avatar + Nama */}
            <View style={styles.profileRow}>
              <LinearGradient
                colors={['#22D3EE', '#0891B2']}
                style={styles.avatar}
              >
                <Text style={styles.avatarText}>
                  {dataTersimpan.nama.charAt(0).toUpperCase()}
                </Text>
              </LinearGradient>
              <View style={{ flex: 1 }}>
                <Text style={styles.profileName}>
                  {dataTersimpan.nama}
                </Text>
                <Text style={styles.profileSub}>
                  {dataTersimpan.nim}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            {/* Detail */}
            <View style={styles.detailRow}>
              <Ionicons name="id-card" size={14} color="#22D3EE" />
              <Text style={styles.detailLabel}>NIM</Text>
              <Text style={styles.detailValue}>{dataTersimpan.nim}</Text>
            </View>

            <View style={styles.detailRow}>
              <Ionicons name="mail" size={14} color="#22D3EE" />
              <Text style={styles.detailLabel}>Email</Text>
              <Text style={styles.detailValue} numberOfLines={1}>
                {dataTersimpan.email}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Ionicons name="school" size={14} color="#22D3EE" />
              <Text style={styles.detailLabel}>Prodi</Text>
              <Text style={styles.detailValue}>
                {dataTersimpan.programStudi}
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.footerRow}>
              <Ionicons name="time-outline" size={12} color="#64748B" />
              <Text style={styles.footerText}>
                Disimpan: {dataTersimpan.waktuSimpan}
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

/* ========== STYLES ========== */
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
  required: {
    color: '#F87171',
    fontWeight: '900',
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
    marginBottom: 4,
  },
  inputError: {
    borderColor: '#F87171',
    backgroundColor: '#FEF2F2',
  },
  errorText: {
    fontSize: 10,
    color: '#DC2626',
    fontWeight: '700',
    marginBottom: 8,
    marginTop: -2,
  },

  /* Tombol simpan */
  btnWrap: {
    marginTop: 16,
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
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.3,
  },

  /* Tombol reset */
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 10,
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

  /* Kartu hasil */
  resultCard: {
    backgroundColor: 'rgba(15,23,42,0.97)',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    borderWidth: 1.5,
    borderColor: '#22D3EE',
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  resultHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  resultDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#22D3EE',
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 4,
  },
  resultTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#22D3EE',
    letterSpacing: 1.5,
  },

  /* Profile row */
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(34,211,238,0.4)',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#020617',
  },
  profileName: {
    fontSize: 16,
    fontWeight: '900',
    color: '#E0F2FE',
    letterSpacing: 0.3,
  },
  profileSub: {
    fontSize: 12,
    fontWeight: '700',
    color: '#22D3EE',
    marginTop: 2,
    letterSpacing: 1,
  },

  divider: {
    height: 1,
    backgroundColor: 'rgba(34,211,238,0.2)',
    marginVertical: 12,
  },

  /* Detail */
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 6,
  },
  detailLabel: {
    width: 44,
    fontSize: 10,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  detailValue: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: '#E0F2FE',
  },

  /* Footer */
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  footerText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748B',
    fontStyle: 'italic',
  },
});

export default FormMahasiswaLengkap;
// src/components/Counter.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
    Alert,
    Animated,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export interface CounterProps {
  initialValue: number;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
}

const Counter = ({
  initialValue,
  min = -999,
  max = 999,
  step = 1,
  label = 'Counter',
}: CounterProps) => {
  const [nilai, setNilai] = useState<number>(initialValue);

  /* ===== ANIMASI ===== */
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const entranceAnim = useRef(new Animated.Value(0)).current;
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(entranceAnim, {
      toValue: 1,
      tension: 50,
      friction: 8,
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const animateValue = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.12,
        duration: 110,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 120,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleTambah = () => {
    if (nilai + step > max) {
      Alert.alert('Batas Maksimal', `Nilai tidak boleh lebih dari ${max}`);
      return;
    }
    setNilai((prev) => prev + step);
    animateValue();
  };

  const handleKurang = () => {
    if (nilai - step < min) {
      Alert.alert('Batas Minimal', `Nilai tidak boleh kurang dari ${min}`);
      return;
    }
    setNilai((prev) => prev - step);
    animateValue();
  };

  const handleReset = () => {
    setNilai(initialValue);
    animateValue();
  };

  /* ===== HEADER GRADIENT DINAMIS ===== */
  const getHeaderGradient = (): [string, string, string] => {
    if (nilai > initialValue)
      return ['#0891B2', '#0369A1', '#0C4A6E'];
    if (nilai < initialValue)
      return ['#0E7490', '#155E75', '#082F49'];
    return ['#0369A1', '#0C4A6E', '#082F49'];
  };

  const getAccentColor = () => {
    if (nilai > initialValue) return '#22D3EE';
    if (nilai < initialValue) return '#7DD3FC';
    return '#38BDF8';
  };

  const progressPercent = useMemo(() => {
    if (max === min) return 0;
    const pct = ((nilai - min) / (max - min)) * 100;
    return Math.min(100, Math.max(0, pct));
  }, [nilai, min, max]);

  const isAtMin = nilai <= min;
  const isAtMax = nilai >= max;
  const isChanged = nilai !== initialValue;
  const accent = getAccentColor();

  const entranceStyle = {
    opacity: entranceAnim,
    transform: [
      {
        translateY: entranceAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [40, 0],
        }),
      },
      {
        scale: entranceAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.95, 1],
        }),
      },
    ],
  };

  return (
    <Animated.View style={[styles.wrapper, entranceStyle]}>
      <View style={styles.card}>
        {/* ============ HEADER GRADIENT ============ */}
        <LinearGradient
          colors={getHeaderGradient()}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          {/* Wave decoration */}
          <View style={styles.wave1} />
          <View style={styles.wave2} />
          <View style={styles.wave3} />
          <View style={styles.accentOrb} />

          {/* Top row: label + status */}
          <View style={styles.headerTop}>
            <View style={styles.labelPill}>
              <View
                style={[styles.labelDot, { backgroundColor: accent }]}
              />
              <Text style={styles.labelText}>
                {label.toUpperCase()}
              </Text>
            </View>

            {isChanged && (
              <View style={styles.statusPill}>
                <Ionicons
                  name={
                    nilai > initialValue
                      ? 'arrow-up'
                      : 'arrow-down'
                  }
                  size={11}
                  color={accent}
                />
                <Text style={[styles.statusText, { color: accent }]}>
                  {nilai > initialValue ? '+' : ''}
                  {nilai - initialValue}
                </Text>
              </View>
            )}
          </View>

          {/* BIG NUMBER PANEL */}
          <View style={styles.numberPanel}>
            <Animated.Text
              style={[
                styles.angka,
                { transform: [{ scale: scaleAnim }] },
              ]}
            >
              {nilai}
            </Animated.Text>

            <View style={styles.stepChip}>
              <Ionicons
                name="swap-vertical"
                size={11}
                color="rgba(255,255,255,0.9)"
              />
              <Text style={styles.stepChipText}>
                step {step > 0 ? `+${step}` : step}
              </Text>
            </View>
          </View>

          {/* PROGRESS ROW */}
          <View style={styles.progressBlock}>
            <View style={styles.progressTrack}>
              <LinearGradient
                colors={[accent, '#FFFFFF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[
                  styles.progressFill,
                  { width: `${progressPercent}%` },
                ]}
              />
            </View>

            <View style={styles.progressMeta}>
              <Text style={styles.progressMinMax}>{min}</Text>
              <View style={styles.progressCenterChip}>
                <Text style={[styles.progressCenterText, { color: accent }]}>
                  {Math.round(progressPercent)}%
                </Text>
              </View>
              <Text style={styles.progressMinMax}>{max}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* ============ CONTROL AREA (PUTIH) ============ */}
        <View style={styles.controlArea}>
          {/* Big pill buttons -/+ */}
          <View style={styles.pillRow}>
            <TouchableOpacity
              style={[
                styles.pillBtn,
                isAtMin && styles.pillBtnDisabled,
              ]}
              onPress={handleKurang}
              activeOpacity={0.85}
              disabled={isAtMin}
            >
              <Ionicons
                name="remove"
                size={22}
                color={isAtMin ? '#94A3B8' : '#0369A1'}
              />
              <Text
                style={[
                  styles.pillText,
                  isAtMin && styles.pillTextDisabled,
                ]}
              >
                Kurang
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.pillBtnPrimary,
                isAtMax && styles.pillBtnDisabled,
              ]}
              onPress={handleTambah}
              activeOpacity={0.85}
              disabled={isAtMax}
            >
              <LinearGradient
                colors={
                  isAtMax
                    ? ['#CBD5E1', '#94A3B8']
                    : ['#0891B2', '#0C4A6E']
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.pillGradient}
              >
                <Ionicons name="add" size={22} color="#FFFFFF" />
                <Text style={styles.pillTextPrimary}>Tambah</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Reset ghost button */}
          <TouchableOpacity
            style={[
              styles.resetBtn,
              !isChanged && styles.resetBtnDisabled,
            ]}
            onPress={handleReset}
            activeOpacity={0.7}
            disabled={!isChanged}
          >
            <Ionicons
              name="refresh-outline"
              size={15}
              color={isChanged ? '#0369A1' : '#94A3B8'}
            />
            <Text
              style={[
                styles.resetText,
                !isChanged && styles.resetTextDisabled,
              ]}
            >
              Reset ke {initialValue}
            </Text>
          </TouchableOpacity>

          {/* Info chips row */}
          <View style={styles.infoRow}>
            <View style={styles.infoChip}>
              <Ionicons
                name="flag-outline"
                size={12}
                color="#0891B2"
              />
              <Text style={styles.infoChipLabel}>Awal</Text>
              <Text style={styles.infoChipValue}>{initialValue}</Text>
            </View>

            <View style={styles.infoChip}>
              <Ionicons
                name="analytics-outline"
                size={12}
                color="#0891B2"
              />
              <Text style={styles.infoChipLabel}>Now</Text>
              <Text style={styles.infoChipValue}>{nilai}</Text>
            </View>

            <View
              style={[
                styles.infoChip,
                isChanged && styles.infoChipHighlight,
              ]}
            >
              <Ionicons
                name={
                  nilai > initialValue
                    ? 'trending-up'
                    : nilai < initialValue
                    ? 'trending-down'
                    : 'remove-outline'
                }
                size={12}
                color={isChanged ? '#0369A1' : '#94A3B8'}
              />
              <Text
                style={[
                  styles.infoChipLabel,
                  isChanged && styles.infoChipLabelHighlight,
                ]}
              >
                Delta
              </Text>
              <Text
                style={[
                  styles.infoChipValue,
                  isChanged && styles.infoChipValueHighlight,
                ]}
              >
                {isChanged
                  ? `${nilai > initialValue ? '+' : ''}${
                      nilai - initialValue
                    }`
                  : '—'}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 20,
    marginVertical: 10,
  },
  card: {
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    shadowColor: '#082F49',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.25,
    shadowRadius: 28,
    elevation: 12,
  },

  /* ============ HEADER ============ */
  header: {
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 22,
    position: 'relative',
    overflow: 'hidden',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  wave1: {
    position: 'absolute',
    top: -60,
    right: -50,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(34,211,238,0.15)',
  },
  wave2: {
    position: 'absolute',
    bottom: -70,
    left: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  wave3: {
    position: 'absolute',
    top: 40,
    left: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  accentOrb: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: 'rgba(34,211,238,0.4)',
  },

  /* Header top row */
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  labelPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  labelDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  labelText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '800',
    letterSpacing: 1,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '900',
  },

  /* Number panel */
  numberPanel: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  angka: {
    fontSize: 84,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -3,
    textShadowColor: 'rgba(0,0,0,0.25)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 12,
    lineHeight: 96,
  },
  stepChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 100,
    marginTop: 4,
  },
  stepChipText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 0.4,
  },

  /* Progress */
  progressBlock: {
    marginTop: 18,
  },
  progressTrack: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 4,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  progressMinMax: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '700',
  },
  progressCenterChip: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 100,
  },
  progressCenterText: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5,
  },

  /* ============ CONTROL AREA ============ */
  controlArea: {
    padding: 20,
    backgroundColor: '#FFFFFF',
  },

  /* Pill row */
  pillRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  pillBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: '#F0F9FF',
    borderWidth: 1.5,
    borderColor: '#BAE6FD',
  },
  pillBtnDisabled: {
    opacity: 0.5,
    backgroundColor: '#F1F5F9',
    borderColor: '#E2E8F0',
  },
  pillBtnPrimary: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#0891B2',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  pillGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 14,
  },
  pillText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0369A1',
    letterSpacing: 0.3,
  },
  pillTextDisabled: {
    color: '#94A3B8',
  },
  pillTextPrimary: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },

  /* Reset ghost button */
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
    marginBottom: 14,
  },
  resetBtnDisabled: {
    borderColor: '#E2E8F0',
  },
  resetText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0369A1',
    letterSpacing: 0.3,
  },
  resetTextDisabled: {
    color: '#94A3B8',
  },

  /* Info chips row */
  infoRow: {
    flexDirection: 'row',
    gap: 8,
  },
  infoChip: {
    flex: 1,
    backgroundColor: '#F0F9FF',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 2,
    borderWidth: 1,
    borderColor: '#E0F2FE',
  },
  infoChipHighlight: {
    backgroundColor: '#E0F2FE',
    borderColor: '#7DD3FC',
  },
  infoChipLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#0891B2',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  infoChipLabelHighlight: {
    color: '#0369A1',
  },
  infoChipValue: {
    fontSize: 14,
    fontWeight: '900',
    color: '#082F49',
  },
  infoChipValueHighlight: {
    color: '#0C4A6E',
  },
});

export default Counter;
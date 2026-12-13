import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchWindForecast } from '../api/openMeteo';
import DayForecastCard from '../components/DayForecastCard';
import EmptyState from '../components/EmptyState';
import { useSaved } from '../context/SavedContext';
import { colors } from '../theme/colors';
import { citySubtitle, normalizeForecast } from '../utils/weather';

export default function DetailScreen({ route }) {
  const { city } = route.params;
  const { ready, isSaved, toggleSaved } = useSaved();
  const [forecast, setForecast] = useState([]);
  const [unit, setUnit] = useState('km/sa');
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
    ///--------------


  const saved = isSaved(city.id);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchWindForecast(city, controller.signal);
        if (!controller.signal.aborted) {
          setUnit(data.daily_units?.wind_speed_10m_max || 'km/h');
          setForecast(normalizeForecast(data.daily));
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError('Rüzgâr tahmini alınamadı. İnternet bağlantınızı kontrol edin.');
          setForecast([]);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, [city.id, retryCount]);

  const averageSpeed = useMemo(() => {
    const speeds = forecast.map((day) => day.speed).filter(Number.isFinite);
    return speeds.length ? (speeds.reduce((total, speed) => total + speed, 0) / speeds.length).toFixed(1) : '—';
  }, [forecast]);

  return (
  <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <FlatList
  data={forecast}
  keyExtractor={(item) => item.id}
  contentContainerStyle={styles.content}
  ListHeaderComponent={
    <View>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>7 GÜNLÜK RÜZGÂR TAHMİNİ</Text>
        <Text style={styles.city}>{city.name}</Text>
          
        {/* Eski hali */}
        {/* */}
      
      <Text style={styles.subtitle}>{citySubtitle(city)}</Text>

        {/* Yeni hali 
       <View style={styles.headingRow}>
          <Text style={styles.subtitle}>Ülke</Text>
          <Text style={styles.subtitle}>{city.country}</Text>
        </View>

        <View style={styles.headingRow}>
          <Text style={styles.subtitle}>Enlem</Text>
          <Text style={styles.subtitle}>{city.latitude}</Text>
        </View>

        <View style={styles.headingRow}>
          <Text style={styles.subtitle}>Boylam</Text>
          <Text style={styles.subtitle}>{city.longitude}</Text>
        </View> */}
       
        

        <View style={styles.heroBottom}>
          <View>
            <Text style={styles.metricLabel}>Ortalama maksimum hız</Text>
            <Text style={styles.metric}>
              {loading ? '…' : averageSpeed}
              <Text style={styles.metricUnit}> {unit}</Text>
            </Text>
          </View>
          <Text style={styles.wind}>≋</Text>
        </View>
      </View>
            <Pressable accessibilityRole="button" disabled={!ready}
              style={[styles.saveButton, saved && styles.savedButton, !ready && styles.disabled]}
              onPress={() => toggleSaved(city)}>
              <Text style={[styles.saveText, saved && styles.savedText]}>
                {saved ? '★  Kaydedildi ✓ · Kayıttan çıkar' : '☆  Bu şehri kaydet'}
              </Text>
            </Pressable>
            <View style={styles.headingRow}>
              <Text style={styles.heading}>Günlük tahminler</Text>
              <Text style={styles.caption}>7 gün</Text>
            </View>
          </View>
        }
        renderItem={({ item }) => <DayForecastCard day={item} unit={unit} />}
        ListEmptyComponent={loading
          ? <View style={styles.center}><ActivityIndicator size="large" color={colors.blue} /><Text style={styles.hint}>Yükleniyor…</Text></View>
          : error
            ? <View style={styles.center}><EmptyState symbol="!" title="Bağlantı yok" description={error} />
                <Pressable style={styles.retry} onPress={() => setRetryCount((n) => n + 1)}>
                  <Text style={styles.retryText}>Tekrar dene</Text>
                </Pressable></View>
            : <EmptyState title="Tahmin bulunamadı" description="Bu şehir için tahmin verisi yok." />}
        ListFooterComponent={<Text style={styles.footer}>Tahmin ve hava kodları: Open-Meteo</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: 18, paddingBottom: 35, flexGrow: 1 },
  hero: { backgroundColor: colors.navy, padding: 23, borderRadius: 26 },
  eyebrow: { color: colors.cyan, fontSize: 10, fontWeight: '900', letterSpacing: 1.7 },
  city: { color: colors.white, fontSize: 32, fontWeight: '900', marginTop: 11 },
  subtitle: { color: '#BCD0E2', fontSize: 13, marginTop: 4 },
  heroBottom: { borderTopWidth: 1, borderTopColor: '#35506E', marginTop: 26,
    paddingTop: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metricLabel: { color: '#B6CBDD', fontSize: 12 },
  metric: { fontSize: 30, marginTop: 5, color: colors.white, fontWeight: '900' },
  metricUnit: { fontSize: 13, color: '#BDD6EC', fontWeight: '500' },
  wind: { color: colors.cyan, fontSize: 62 },
  saveButton: { marginTop: 14, marginBottom: 23, padding: 16,
    backgroundColor: colors.blue, borderRadius: 15, alignItems: 'center' },
  savedButton: { backgroundColor: colors.pale, borderWidth: 1, borderColor: '#B7DAFB' },
  disabled: { opacity: 0.5 },
  saveText: { color: colors.white, fontWeight: '900', fontSize: 14 },
  savedText: { color: colors.blue },
  headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  heading: { fontSize: 18, fontWeight: '900', color: colors.navy },
  caption: { fontSize: 12, color: colors.muted },
  center: { alignItems: 'center' },
  hint: { marginTop: 10, color: colors.muted },
  retry: { borderRadius: 12, backgroundColor: colors.blue, padding: 13, paddingHorizontal: 26 },
  retryText: { color: colors.white, fontWeight: '800' },
  footer: { textAlign: 'center', fontSize: 11, color: colors.muted, marginTop: 10 },
});

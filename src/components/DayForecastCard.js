import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { directionLabel, formatDay, weatherDescription, weatherIcon } from '../utils/weather';

export default function DayForecastCard({ day, unit = 'km/sa' }) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.iconWrap}><Text style={styles.icon}>{weatherIcon(day.weatherCode)}</Text></View>
        <View style={styles.left}>
          <Text style={styles.date}>{formatDay(day.date)}</Text>
          <Text style={styles.condition}>{weatherDescription(day.weatherCode)}</Text>
        </View>
        <View style={styles.speedWrap}>
          <Text style={styles.speed}>{day.speed == null ? '—' : Math.round(day.speed)}</Text>
          <Text style={styles.unit}>{unit}</Text>
        </View>
      </View>
      <View style={styles.bottom}>
        <Text style={styles.meta}>Rüzgâr yönü</Text>
        <Text style={styles.direction}>{directionLabel(day.direction)}  ·  {day.direction == null ? '—' : `${Math.round(day.direction)}°`}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white,
    marginBottom: 12, borderRadius: 19, padding: 15 },
  top: { flexDirection: 'row', alignItems: 'center' },
  iconWrap: { width: 51, height: 51, backgroundColor: colors.pale, borderRadius: 15,
    justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  icon: { fontSize: 28 },
  left: { flex: 1 },
  date: { textTransform: 'capitalize', fontSize: 15, color: colors.text, fontWeight: '800' },
  condition: { marginTop: 4, fontSize: 12, color: colors.muted },
  speedWrap: { alignItems: 'flex-end' },
  speed: { fontSize: 26, fontWeight: '900', color: colors.blue },
  unit: { fontSize: 11, fontWeight: '700', color: colors.muted },
  bottom: { borderTopWidth: 1, borderTopColor: colors.border, marginTop: 14, paddingTop: 11,
    flexDirection: 'row', justifyContent: 'space-between' },
  meta: { fontSize: 12, color: colors.muted },
  direction: { fontSize: 13, color: colors.navy, fontWeight: '800' },
});

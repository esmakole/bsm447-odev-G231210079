import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { citySubtitle } from '../utils/weather';

// Görev 1 ve 14: Parametrelere index = 0 ekle.
// Görev 10: Parametrelere show = true ekle.

export default function CityCard({ city, onPress, saved = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,

        // Görev 1: Zebra satırlar
        // index değerine göre dönüşümlü arka plan rengi uygula.
        // { backgroundColor: index % 2 === 0 ? colors.white : colors.pale },

        pressed && styles.pressed,
      ]}
    >
      <View style={styles.icon}>
        <Text style={styles.iconText}>⌖</Text>

        {/* Görev 3: Şehir adının ilk harfini göster.
            Yukarıdaki Text yerine aşağıdakini kullan.
            <Text style={styles.iconText}>{city.name.charAt(0)}</Text>
        */}
      </View>

      <View style={styles.content}>

        {/* Görev 4: Uzun başlığı üç noktayla kısalt.
            Text etiketine ellipsizeMode="tail" ekle.
        */}

        {/* Görev 14: Şehir adının başına sıra numarası ekle.
            {index + 1}. {city.name}
        */}

        <Text style={styles.title} numberOfLines={1}>
          {city.name}
        </Text>

        <Text style={styles.subtitle} numberOfLines={1}>
          {citySubtitle(city)}
        </Text>

        {/* Görev 2: API'den yeni bir alan ekle.
            <Text style={{ fontSize: 11, color: 'gray' }}>
              Enlem: {city.latitude}
            </Text>
        */}

        {/* Görev 10: Alt açıklamayı Switch ile gizle ve göster.
            Mevcut alt açıklamanın yerine aşağıdakini kullan.

            {show && (
              <Text style={styles.subtitle} numberOfLines={1}>
                {citySubtitle(city)}
              </Text>
            )}
        */}

      </View>

      {/* Kaydedilen şehirlerde yıldız simgesi göster */}
      {saved ? <Text style={styles.bookmark}>★</Text> : null}

      {/* Detay ekranına yönlendirme simgesi */}
      <Text style={styles.arrow}>›</Text>

    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,

    // Görev 3: Android'de karta gölge ekle.
    // elevation: 8,
  },

  pressed: {
    opacity: 0.7,
  },

  icon: {
    height: 46,
    width: 46,
    borderRadius: 15,

    // Görev 3: Daire oluşturmak için borderRadius değerini 23 yap.

    backgroundColor: colors.pale,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  iconText: {
    color: colors.blue,
    fontSize: 29,
    fontWeight: '700',
  },

  content: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,

    // Görev 2: Başlığın boyutunu ve rengini değiştir.
    // fontSize: 22,
    // color: 'purple',
  },

  subtitle: {
    marginTop: 4,
    fontSize: 12,
    color: colors.muted,
  },

  bookmark: {
    fontSize: 17,
    color: colors.blue,
    marginHorizontal: 6,
  },

  arrow: {
    marginLeft: 6,
    fontSize: 27,
    color: colors.muted,
  },
});
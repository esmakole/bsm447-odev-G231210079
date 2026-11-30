import React from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CityCard from '../components/CityCard';
import EmptyState from '../components/EmptyState';
import { useSaved } from '../context/SavedContext';
import { colors } from '../theme/colors';

export default function SavedScreen({ navigation }) {
  const { saved, ready, removeAll } = useSaved();
  const confirmClear = () => Alert.alert('Kaydedilenleri sil', 'Tüm kaydedilen şehirler silinsin mi?', [
    { text: 'Vazgeç', style: 'cancel' },
    { text: 'Tümünü sil', style: 'destructive', onPress: removeAll },
  ]);

  return (
   <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <FlatList
        data={saved}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <Text style={styles.eyebrow}>KİŞİSEL LİSTEN</Text>
            <Text style={styles.heading}>Kaydedilen şehirler</Text>
            <Text style={styles.description}>Takip ettiğin şehirler uygulamayı kapattığında da burada kalır.</Text>
            <View style={styles.actions}>
              <Text style={styles.count}>{saved.length} kayıt</Text>
              {saved.length > 0 && (
                <Pressable accessibilityRole="button" onPress={confirmClear}>
                  <Text style={styles.clear}>Tümünü sil</Text>
                </Pressable>
              )}
            </View>
          </View>
        }
        renderItem={({ item }) => <CityCard city={item} saved
          onPress={() => navigation.navigate('Detail', { city: item })} />}
        ListEmptyComponent={!ready
          ? <EmptyState symbol="…" title="Kayıtlar yükleniyor" />
          : <EmptyState symbol="☆" title="Henüz kayıt yok" description="Şehir arama ekranından bir şehir seçip kaydedebilirsin." />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: 18, flexGrow: 1 },
  eyebrow: { fontSize: 11, color: colors.blue, fontWeight: '900', letterSpacing: 2, marginTop: 12 },
  heading: { fontSize: 27, fontWeight: '900', color: colors.navy, marginTop: 9 },
  description: { fontSize: 13, color: colors.muted, lineHeight: 21, marginTop: 8 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 28, marginBottom: 16 },
  count: { fontSize: 15, fontWeight: '900', color: colors.navy },
  clear: { fontSize: 13, fontWeight: '800', color: colors.danger },
});

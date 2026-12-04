# BSM447 Ek 3: 30 canlı görev — kodda neresi değiştirilir?

Bu görevler temel ödevin parçası **değil**, sunumda rastgele seçilerek canlı yaptırılır. Burada çözüm konumları gösteriliyor; sunumdan önce tek tek deneyin.

| No | Görev | Değişiklik yapılacak dosya / ipucu |
|---|---|---|
| 1 | Zebra satırlar | `SearchScreen` `renderItem` içindeki `index % 2` ile arka plan |
| 2 | Başlık + alt satır | `CityCard`: `styles.title`, `city.admin1` |
| 3 | Yuvarlak görsel/gölge | `CityCard`: `styles.icon`, `borderRadius: 23`, `elevation` |
| 4 | Uzun başlık | `CityCard` `Text numberOfLines={1}` ve `ellipsizeMode="tail"` |
| 5 | İki sütunlu bilgi | `DetailScreen`: `View` satırlarında etiket/değer |
| 6 | Boş kaydedilenler | `SavedScreen`: `ListEmptyComponent`, `EmptyState` |
| 7 | Beğeni sayacı | `DetailScreen`: `const [count,setCount]=useState(0)` |
| 8 | Liste/ızgara | `SearchScreen`: `numColumns`, `key` değişimi, kart genişliği |
| 9 | Aramayı temizle | `SearchScreen`: `setQuery('')` düğmesi hazır |
| 10 | Görselleri gizle | `CityCard`: `Switch`, koşullu `icon` alanı |
| 11 | Devamını göster | `DetailScreen`: `expanded` state, `numberOfLines` |
| 12 | Kaydet düğmesi durumu | `DetailScreen`: `saved ? ... : ...` hazır |
| 13 | Ters sıra | `SearchScreen`: `[...visibleCities].reverse()` |
| 14 | Sıra numarası | `renderItem={({item,index}) => ...}`; `index + 1` |
| 15 | Toplam N | `SearchScreen`: `visibleCities.length` hazır |
| 16 | Ayraç | `FlatList` `ItemSeparatorComponent` |
| 17 | Sonuç bulunamadı | `SearchScreen` `ListEmptyComponent` hazır |
| 18 | A→Z sıralama | `[...visibleCities].sort((a,b)=>a.name.localeCompare(b.name,'tr'))` |
| 19 | API parametresi | `openMeteo.js`: `name`, `count`, `forecast_days` |
| 20 | Yükleniyor göstergesi | `SearchScreen` veya `DetailScreen`: `ActivityIndicator` hazır |
| 21 | Hata + tekrar dene | `SearchScreen` veya `DetailScreen`: `error`, `retryCount` hazır |
| 22 | Yeni alan | `DetailScreen` `city.country`, `city.latitude` vb. |
| 23 | Başlıkta kayıt adı | `AppNavigator`: `options={({route}) => ...}` hazır |
| 24 | Kaydedilenlerden detaya | `SavedScreen`: `navigation.navigate('Detail',{city:item})` hazır |
| 25 | Hakkında ekranı | `src/screens/AboutScreen.js` oluştur + Stack/Tab Screen ekle |
| 26 | Sekme etiketi/simgesi | `AppNavigator` `Tab.Screen options` |
| 27 | Tümünü sil | `SavedScreen` `confirmClear` ve `removeAll` hazır |
| 28 | Kayıt tarihi | `SavedContext` `savedAt` hazır; `SavedScreen` içinde göster |
| 29 | Son aramayı hatırla | `SearchScreen`: `AsyncStorage.getItem/setItem` |
| 30 | Son kaydedilen en üstte | `SavedContext` yeni kaydı `[newCity,...current]` ile ekler |

## Öğrenilecek temel kalıplar

- `useState`: ekrandaki değişken veriyi tutar.
- `useEffect`: ekran açılırken ve bağımlılık değişince API çağrısı yapar.
- `fetch`: dış API isteği; `response.ok` kontrolü ve `try/catch`.
- `FlatList`: `data`, `renderItem`, `keyExtractor`, `ListEmptyComponent`.
- `filter`: arama sonucunu azaltır; `map`: her veriyi yeni nesneye çevirir; `sort`: sıralar.
- `navigation.navigate`: ekrandan ekrana geçer; `route.params`: seçilen şehir verisini taşır.
- `AsyncStorage`: uygulama kapandıktan sonra da veriyi korur.

Not: Hoca ek kuralla aynı görevi yeniden çektirir. 3 numaralı ek kuralınızla 15 ve 17 örtüşmektedir.

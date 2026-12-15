# 🌬️ Rüzgâr Atlası

Rüzgâr Atlası, kullanıcıların şehir bazlı arama yaparak 7 günlük rüzgâr tahminlerini inceleyebildiği ve tercih ettikleri şehirleri kaydedebildiği, React Native ve Expo ile geliştirilmiş bir mobil uygulamadır.

## Proje Bilgileri

- **Ders:** BSM447 — Mobil Uygulama Geliştirme
- **Öğrenci Numarası:** G231210079
- **Konu:** K12 — Hava Durumu
- **Varyant:** C — Rüzgâr
- **Ek Kural:** 3
- **Kalıcı Veri Yöntemi:** AsyncStorage

## Uygulama Özellikleri

### 1. Şehirler

- Open-Meteo Geocoding API ile canlı şehir arama
- Türkçe büyük/küçük harf duyarsız arama
- Dinamik kayıt sayısı
- Yüklenme, hata ve boş sonuç yönetimi
- Yeniden deneme özelliği

### 2. Detay

- Seçilen şehre ait 7 günlük hava tahmini
- Günlük maksimum rüzgâr hızı
- Hâkim rüzgâr yönü
- Hava durumuna uygun görsel simgeler
- Şehir kaydetme ve kayıttan çıkarma

### 3. Kaydedilenler

- Kaydedilen şehirlerin listelenmesi
- Uygulama kapatıldığında verilerin korunması
- Kayıtlı şehirlerin detaylarına erişim
- Kaydedilen şehirlerin silinmesi

## Ek Kural 3

Liste üzerinde güncel sonuç sayısı dinamik olarak `N kayıt` biçiminde gösterilmektedir. Arama sonucunda herhangi bir kayıt bulunamadığında `Sonuç bulunamadı` mesajı görüntülenmektedir.

## Kullanılan Teknolojiler

| Teknoloji | Kullanım Amacı |
| --- | --- |
| React Native | Mobil uygulama geliştirme |
| Expo | Geliştirme ve derleme |
| JavaScript | Uygulama mantığı |
| React Navigation | Ekranlar arası geçiş |
| AsyncStorage | Kalıcı veri saklama |
| Open-Meteo API | Şehir ve hava tahmini verileri |
| FlatList | Verilerin listelenmesi |
| EAS Build | Android APK oluşturma |

## Kalıcı Veri Yönetimi

Kullanıcının kaydettiği şehirler AsyncStorage kullanılarak cihazda saklanmaktadır. Uygulama yeniden başlatıldığında kayıtlı şehirler otomatik olarak yüklenmektedir.

- **Benzersiz şehir anahtarı:** `city.id`
- **Depolama anahtarı:** `@bsm447:g231210079:saved-cities`

## Kullanılan API'ler

Uygulamada şehir bilgileri ve meteorolojik tahminler için Open-Meteo servisleri kullanılmaktadır.

- [Şehir Arama API — Geocoding](https://geocoding-api.open-meteo.com/v1/search?count=10&language=tr&name=Ankara)
- [7 Günlük Rüzgâr Tahmini API — Forecast](https://api.open-meteo.com/v1/forecast?latitude=39.93&longitude=32.86&timezone=Europe%2FIstanbul&forecast_days=7&daily=wind_speed_10m_max,wind_direction_10m_dominant,weather_code)

### Kullanılan Tahmin Parametreleri

| Parametre | Açıklama |
| --- | --- |
| `wind_speed_10m_max` | Günlük maksimum rüzgâr hızı |
| `wind_direction_10m_dominant` | Hâkim rüzgâr yönü |
| `weather_code` | Hava durumu kodu |

## 📱 Ekran Görüntüleri

- [Şehirler Ekranını Görüntüle](https://drive.google.com/file/d/1_Iu7rv8QV48xjhVreTLSR42MKVFDWIY-/view?usp=sharing)
- [Detay Ekranını Görüntüle](https://drive.google.com/file/d/1J9lkmp2EA93SXPyGElirEu74mTWogHsg/view?usp=sharing)
- [Kaydedilenler Ekranını Görüntüle](https://drive.google.com/file/d/15jP5_ac0x2CtNKmh48DsP9E2HdGv4Win/view?usp=sharing)

## 📥 Android APK

Uygulamanın Android cihazlara kurulabilir APK dosyasına aşağıdaki bağlantıdan ulaşabilirsiniz.

**[APK Dosyasını İndir](https://drive.google.com/file/d/1dkHKtNeE1iyNBCxfPmHYrGMjJMVzSADp/view?usp=sharing)**

## 🎥 Uygulama Tanıtım Videosu

Uygulamanın üç ekranını ve temel işlevlerini gösteren bir dakikadan kısa ekran kaydına aşağıdaki bağlantıdan ulaşabilirsiniz.

**[Uygulama Videosunu İzle](https://drive.google.com/file/d/1WXQqFMH5t9xUKhYB74HL7PFfDxzgWZrJ/view?usp=sharing)**

## Kurulum ve Çalıştırma

Projenin çalıştırılabilmesi için Node.js ve npm kurulu olmalıdır.

### Bağımlılıkların yüklenmesi

```bash
npm install
```

### Uygulamanın başlatılması

```bash
npx expo start
```

Uygulama başlatıldıktan sonra Expo Go üzerinden QR kod taranarak veya Android emülatöründe `a` tuşuna basılarak çalıştırılabilir.

---

**Veri Sağlayıcı:** [Open-Meteo](https://open-meteo.com/)

Tahminler meteorolojik model çıktılarına dayanmaktadır.

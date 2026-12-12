# Rüzgâr Atlası — BSM447 Dönem Ödevi

**Öğrenci numarası:** G231210079  
**Konu:** K12 — Hava Durumu  
**Varyant:** c — Rüzgâr  
**Ek kural 3:** Liste üstünde dinamik `N kayıt` ve sonuç yoksa `Sonuç bulunamadı`.

## Özellikler

- **Şehirler sekmesi:** Open-Meteo Geocoding API ile canlı şehir araması, `FlatList`, Türkçe büyük/küçük harf duyarsız arama, dinamik sonuç sayısı, boş sonuç, yükleniyor/hata/yeniden dene.
- **Detay ekranı:** Seçilen şehir `route.params.city` aracılığıyla alınır. İkinci API'den 7 günlük **maksimum rüzgâr hızı**, **hâkim rüzgâr yönü** ve **hava kodu** alınır. Paralel günlük diziler tek nesne dizisine dönüştürülüp `FlatList` ile gösterilir. Hava kodları emojiye çevrilir.
- **Kaydedilenler sekmesi:** Şehirler `AsyncStorage` ile kalıcı biçimde saklanır; kapanıp açılınca geri gelir, aynı detay ekranına gidilebilir; kayıt çıkarılabilir.
- **Gezinme:** React Navigation `Bottom Tab Navigator` + üst seviye `Native Stack Navigator`.
- **Uygulama:** Özel ad ve PNG simgesi `app.json` içinde; Android APK için `eas.json`.

## Başlatma (Mac / Windows)

Node.js kurulu olmalı. Proje kökünde:

```bash
npm install
npx expo install --fix
npx expo-doctor
npx expo start
```

Paket kurulumu sonrası Expo Go ile QR kodu tarayın veya Android emülatöründe `a` tuşuna basın. Ağ sorunu olursa `npx expo start --tunnel` deneyin.

> **Not:** Bu dosya paketi, bağımlılıklar indirilmeden oluşturulmuştur; gerçek cihazda çalışması ve `expo-doctor` sonucu bilgisayarda doğrulanmalıdır. `npx expo install --fix` komutu Expo SDK sürümüne uygun native bağımlılıkları eşleştirir. Expo Go sürümü ile proje SDK'sı uyumlu olmalıdır.

## Canlı API adresleri

1. Şehir arama: `https://geocoding-api.open-meteo.com/v1/search?count=10&language=tr&name=Ankara`
2. K12-c: `https://api.open-meteo.com/v1/forecast?latitude=39.93&longitude=32.86&timezone=Europe%2FIstanbul&forecast_days=7&daily=wind_speed_10m_max,wind_direction_10m_dominant,weather_code`

**Anahtar:** `city.id`. **Kaydetme:** `AsyncStorage` anahtarı `@bsm447:g231210079:saved-cities`. Başlangıçta `İstanbul` önerileri canlı API'den yüklenir; arama metni boşsa başlangıç önerileri gösterilir.

## Ekran görüntüleri (sonra ekle)

- [Şehirler Ekranını Görüntüle](https://drive.google.com/file/d/1_Iu7rv8QV48xjhVreTLSR42MKVFDWIY-/view?usp=sharing)
- [Detay Ekranını Görüntüle](https://drive.google.com/file/d/1J9lkmp2EA93SXPyGElirEu74mTWogHsg/view?usp=sharing)
- [Kaydedilenler Ekranını Görüntüle](https://drive.google.com/file/d/15jP5_ac0x2CtNKmh48DsP9E2HdGv4Win/view?usp=sharing)


## APK bağlantısı(sonra ekle)

Rüzgâr Atlası uygulamasının Android kurulum dosyası:

[APK Dosyasını İndir]([https://drive.google.com/file/d/1WXQqFMH5t9xUKhYB74HL7PFfDxzgWZrJ/view?usp=sharing](https://drive.google.com/file/d/1dkHKtNeE1iyNBCxfPmHYrGMjJMVzSADp/view?usp=sharing))

```bash
npx eas-cli login
npx eas-cli build -p android --profile preview
```

Build tamamlanınca verilen **gerçek APK bağlantısını** buraya ekleyin. APK'yı Android telefona veya emülatöre kurup test edin.

## 1 dakikalık ekran kaydı bağlantısı (teslimden önce eklenecek)

Rüzgâr Atlası uygulamasının Şehirler, Detay ve Kaydedilenler ekranlarını gösteren, bir dakikadan kısa ekran kaydı:

[Uygulama Videosunu İzle](https://drive.google.com/file/d/1WXQqFMH5t9xUKhYB74HL7PFfDxzgWZrJ/view?usp=sharing)

## Sunum kontrolü

17 Aralık 2026; tam randevu saati OBİS'te. VS Code açık, proje `npx expo start` ile çalışır, cihaz aynı ağdadır. PDF Ek 3'teki 30 görevden biri 2,5 dakikada canlı yapılacak. Bu projedeki kodu öğrenmek için `docs/sunum-kilavuzu.md` belgesini inceleyin.

## GitHub

Depo adı: `bsm447-odev-G231210079` (public). Commit'ler en az 10 **farklı gerçek günde**, anlamlı mesajlarla atılmalıdır. `node_modules` ve `.expo` repoya girmez. Plan: `docs/commit-plani.md`.

## Teslim

15 Aralık 2026 23.59'a kadar OBİS'e `G231210079_BSM447.zip` yüklenecek. ZIP içine `node_modules` ve `.expo` konmaz.

> Veri sağlayıcı: [Open-Meteo](https://open-meteo.com/). Tahminler meteorolojik model çıktılarıdır, gerçek zamanlı ölçüm değildir.

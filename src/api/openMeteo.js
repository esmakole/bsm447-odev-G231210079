// Şehir adından konum (enlem/boylam) bulan servis
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
// Koordinata göre hava tahmini veren servis
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

// API sonuçları projeye kopyalanmaz; her aramada canlı istek yapılır.
// Ortak yardımcı fonksiyon: verilen adrese istek atar ve JSON döndürür.
// "signal", gerektiğinde isteği iptal etmeye yarar (AbortController).
async function getJson(url, signal) {
  const response = await fetch(url, { signal });
  // Sunucu başarısız bir durum kodu döndürürse (404, 500 vb.) hata fırlat
  if (!response.ok) throw new Error(`Sunucu hatası (${response.status})`);
  return response.json();
}

// Yazılan metne göre şehir arar
export async function searchCities(term, signal) {
  // Baştaki ve sondaki boşlukları temizle
  const name = term.trim();
  // 2 karakterden kısa aramalarda istek atma, boş liste döndür
  if (name.length < 2) return [];
  // count=10: en fazla 10 sonuç, language=tr: Türkçe sonuçlar
  // encodeURIComponent: boşluk ve özel karakterleri URL'ye uygun hale getirir
  const url = `${GEO_URL}?count=10&language=tr&name=${encodeURIComponent(name)}`;
  const data = await getJson(url, signal);
  // Sonuç listesi yoksa hata vermek yerine boş dizi döndür
  return Array.isArray(data.results) ? data.results : [];
}

// Seçilen şehrin 7 günlük rüzgâr tahminini getirir
export async function fetchWindForecast(city, signal) {
  // Şehir nesnesinden enlem ve boylamı al
  const { latitude, longitude } = city;
  // Koordinatlar geçerli birer sayı değilse istek atmadan hata ver
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new Error('Şehrin koordinat bilgisi bulunamadı.');
  }
  // URL parametrelerini oluşturup "&" ile birleştir
  const query = [
    `latitude=${encodeURIComponent(latitude)}`,   // enlem
    `longitude=${encodeURIComponent(longitude)}`, // boylam
    'timezone=Europe%2FIstanbul',                 // günler Türkiye saatine göre (%2F = "/")
    'forecast_days=7',                            // 7 günlük tahmin
    // en yüksek rüzgâr hızı, baskın rüzgâr yönü (derece), hava durumu kodu
    'daily=wind_speed_10m_max,wind_direction_10m_dominant,weather_code',
  ].join('&');
  // İsteği gönder ve gelen veriyi olduğu gibi döndür
  return getJson(`${FORECAST_URL}?${query}`, signal);
}
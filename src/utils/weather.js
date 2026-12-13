
export function weatherIcon(code) {
  if (code === 0) return '☀️';
  if (code >= 1 && code <= 3) return '⛅';
  if (code >= 45 && code <= 48) return '🌫️';
  if (code >= 51 && code <= 67) return '🌧️';
  if (code >= 71 && code <= 77) return '❄️';
  if (code >= 80 && code <= 82) return '🌧️';
  if (code >= 85 && code <= 86) return '❄️';
  if (code >= 95 && code <= 99) return '⛈️';
  return '❔';
}

export function weatherDescription(code) {
  if (code === 0) return 'Açık';
  if (code >= 1 && code <= 3) return 'Parçalı bulutlu';
  if (code >= 45 && code <= 48) return 'Sisli';
  if (code >= 51 && code <= 67) return 'Yağışlı';
  if (code >= 71 && code <= 77) return 'Karlı';
  if (code >= 80 && code <= 82) return 'Sağanak yağışlı';
  if (code >= 85 && code <= 86) return 'Kar sağanaklı';
  if (code >= 95 && code <= 99) return 'Gök gürültülü fırtına';
  return 'Bilinmiyor';
}

export function directionLabel(degrees) {
  if (!Number.isFinite(degrees)) return 'Bilinmiyor';
  const names = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
  return names[Math.round(((degrees % 360) + 360) % 360 / 45) % 8];
}

// Open-Meteo paralel dizilerini yedi nesneye çevirir.
export function normalizeForecast(daily) {
  if (!daily || !Array.isArray(daily.time)) return [];

  return daily.time.map((date, index) => ({
    id: date,
    date,
    speed: daily.wind_speed_10m_max?.[index] ?? null,
    direction: daily.wind_direction_10m_dominant?.[index] ?? null,
    weatherCode: daily.weather_code?.[index] ?? null,
  }));
}

export function formatDay(date) {
  const parsed = new Date(`${date}T12:00:00`);
  return parsed.toLocaleDateString('tr-TR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}
// Şehir kartında bölge ve ülke bilgisini gösterir.
export function citySubtitle(city) {
  return [city.admin1, city.country].filter(Boolean).join(' · ');
}

export function normalizeText(text = '') {
  return String(text)
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .trim();
}

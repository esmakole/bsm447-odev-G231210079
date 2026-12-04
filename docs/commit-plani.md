# GitHub için 10 farklı gün planı

**Önemli:** Ödevin kodunun tamamı bu ilk çalışma paketinde hazırlandı. Geçmişe dönük veya değiştirilmiş tarihlerle commit yapılmaz. Hoca 10 farklı *gerçek gün* ve anlamlı değişiklik istiyor. Bu nedenle her gün mevcut kod üzerinde **gerçek bir iyileştirme/test/dokümantasyon değişikliği** yapıp commit oluşturun. Sadece aynı kodu 10 kez commit etmek gerekliliğin ruhuna uygun değildir.

1. Gün: Proje kuruluşu, bağımlılıklar ve gerçek cihazda ilk çalışma — `chore: Expo projesi ve uygulama ayarlari`
2. Gün: Şehir arama davranışı test edilip iyileştirilsin — `feat: sehir arama deneyimi iyilestirildi`
3. Gün: Liste erişilebilirliği, kayıt sayısı ve boş durum testleri — `feat: liste sonuc sayisi ve bos durumlar`
4. Gün: Navigasyon ve ekran başlıklarının test edilmesi — `feat: sekme ve detay gecisleri`
5. Gün: Rüzgâr API'si, hata senaryosu/istek iptali denemeleri — `feat: yedi gunluk ruzgar tahminleri`
6. Gün: Hava kodları ve yön etiketleri için testler — `feat: hava simgeleri ve ruzgar yonleri`
7. Gün: Favori ekleme/çıkarma akışının test edilmesi — `feat: sehirleri kaydetme ve cikarma`
8. Gün: Uygulama yeniden başlatma kalıcılık testleri — `fix: kayitlarin kaliciligi dogrulandi`
9. Gün: Arayüzde gerçek bir küçük iyileştirme — `style: kartlarin ve bos durumlarin duzenlenmesi`
10. Gün: README ekran görüntüleri, APK/video bağlantıları — `docs: teslim ve sunum belgeleri tamamlandi`

**Daha fazla commit:** Sunum görevlerini çalışırken örnek testler ve hata düzeltmeleri ekleyin. İlk gün tek push yapılabilir, ancak bütün projeyi bitirip sonraki günlerde anlamsız commit'ler oluşturmak yerine gerçekten yeni değişiklikler üretin.

İlk gerçek Git bağlantısı:

```bash
git init
git branch -M main
git add .
git commit -m "chore: Expo projesi ve uygulama ayarlari"
git remote add origin git@github.com:KULLANICI_ADI/bsm447-odev-G231210079.git
git push -u origin main
```

Önceden Git projesi oluşmuşsa `git init` tekrar gerekmez. Repo oluştururken GitHub'da ek README seçmeyin; bu paketin README'si zaten bulunuyor.

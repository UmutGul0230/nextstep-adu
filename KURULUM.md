# NextStep · ADÜ MVP — Kurulum Rehberi

## 📁 Proje Yapısı
```
nextstep/
├── src/
│   ├── App.jsx          # Ana uygulama + routing
│   ├── App.css          # Global stiller
│   ├── main.jsx         # Entry point
│   ├── data/
│   │   └── demoData.js  # ADÜ ders kataloğu + sektörler
│   └── pages/
│       ├── SektorSecim.jsx/.css   # Ekran 1: Sektör seç
│       ├── Mulakat.jsx/.css       # Ekran 2: AI mülakat chat
│       └── Rapor.jsx/.css         # Ekran 3: Yetkinlik raporu
├── netlify/
│   └── functions/
│       ├── mulakat.js   # AI mülakat servisi (Gemini)
│       └── analiz.js    # Yetkinlik analiz servisi (Gemini)
├── netlify.toml         # Netlify deploy ayarları
├── vite.config.js
└── package.json
```

---

## 🚀 ADIM 1 — Yerel Kurulum

```bash
# Proje klasörüne gir
cd nextstep

# Frontend bağımlılıklarını yükle
npm install

# Netlify Functions bağımlılıklarını yükle
cd netlify/functions && npm install && cd ../..

# Netlify CLI yükle (bir kez)
npm install -g netlify-cli
```

---

## 🔑 ADIM 2 — Gemini API Key Al

1. https://aistudio.google.com adresine git
2. "Get API Key" → "Create API Key" (ÜCRETSİZ)
3. Kopyala, bir yere kaydet

---

## 💻 ADIM 3 — Yerel Test

```bash
# .env dosyası oluştur (proje kökünde)
echo "GEMINI_API_KEY=senin_api_keyin" > .env

# Netlify dev ile çalıştır (hem frontend hem functions)
netlify dev
```

Tarayıcıda: http://localhost:8888

---

## ☁️ ADIM 4 — Netlify'a Deploy

### A) GitHub üzerinden (Önerilen)

1. GitHub'a yeni repo oluştur: `nextstep-adu`
2. Kodu push'la:
```bash
git init
git add .
git commit -m "feat: NextStep MVP ilk versiyon"
git remote add origin https://github.com/KULLANICI/nextstep-adu.git
git push -u origin main
```
3. https://netlify.com → "Add new site" → "Import from Git"
4. Repo seç, ayarlar otomatik gelir (netlify.toml sayesinde)
5. Deploy!

### B) Environment Variable Ekle (ZORUNLU)

Netlify Dashboard → Site → **Environment Variables**:
```
Key:   GEMINI_API_KEY
Value: senin_api_keyin_buraya
```

---

## ✅ Kontrol Listesi

- [ ] `npm install` tamamlandı
- [ ] `netlify/functions/npm install` tamamlandı  
- [ ] Gemini API key alındı
- [ ] `.env` dosyası oluşturuldu (yerel test için)
- [ ] `netlify dev` ile test edildi
- [ ] GitHub'a push edildi
- [ ] Netlify'da `GEMINI_API_KEY` environment variable eklendi
- [ ] Deploy başarılı ✓

---

## 🎯 MVP Özellikleri

| Özellik | Durum |
|---------|-------|
| 5 sektör seçimi (Yazılım, Veri, Pazarlama, Finans, İK) | ✅ |
| Gemini destekli STAR mülakat (5 soru) | ✅ |
| Yetkinlik gap analizi | ✅ |
| ADÜ ders önerileri (13 ders) | ✅ |
| Rapor yazdırma | ✅ |
| Mobil uyumlu | ✅ |

---

## 📧 Sorun Yaşarsan

Netlify Functions loglarını kontrol et:
Netlify Dashboard → Functions → "mulakat" veya "analiz" → Logs

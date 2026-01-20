# Windows 95 Portfolio - GitHub Deployment Guide

## Adım 1: GitHub'a Yükle

```bash
# Git repository'i başlat (eğer yoksa)
git init

# Tüm dosyaları ekle
git add .

# İlk commit
git commit -m "Initial commit: Windows 95 Portfolio"

# GitHub'da yeni bir repository oluştur (github.com'da)
# Sonra local repository'i bağla
git remote add origin https://github.com/KULLANICI_ADIN/windows-portfolio.git

# GitHub'a push et
git push -u origin main
```

## Adım 2: gh-pages Paketini Yükle

```bash
npm install --save-dev gh-pages
```

## Adım 3: Deploy Et

```bash
npm run deploy
```

Bu komut:
1. Projeyi build eder (`npm run build`)
2. `dist` klasörünü `gh-pages` branch'ine yükler
3. GitHub Pages otomatik olarak aktif olur

## Adım 4: GitHub Pages'i Aktifleştir

1. GitHub repository'ne git
2. **Settings** → **Pages**
3. **Source**: `gh-pages` branch seç
4. **Save** tıkla

## Site Adresi

Sitin yayınlanacağı adres:
```
https://KULLANICI_ADIN.github.io/windows-portfolio/
```

## Güncelleme

Değişiklik yaptıktan sonra:

```bash
git add .
git commit -m "Update: açıklama"
git push
npm run deploy
```

## Notlar

- ✅ `vite.config.js` - base path ayarlandı
- ✅ `package.json` - deploy scriptleri eklendi
- ⚠️ Repository adını değiştirirsen `vite.config.js`'deki `base` değerini güncelle
- 🎨 İlk deploy 2-3 dakika sürebilir

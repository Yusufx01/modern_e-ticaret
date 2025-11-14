# Modern E-Ticaret Sitesi

Modern ve responsive bir e-ticaret web uygulaması. Kullanıcı kayıt/giriş sistemi, ürün yönetimi, sepet ve sipariş takibi özellikleri içerir.

## 🚀 Özellikler

- ✅ Kullanıcı kayıt ve giriş sistemi
- ✅ Ürün listeleme ve filtreleme
- ✅ Sepet yönetimi
- ✅ Sipariş oluşturma ve takip
- ✅ Admin paneli (ürün/sipariş/kullanıcı yönetimi)
- ✅ Profil sayfası
- ✅ Tema değiştirme (açık/koyu mod)
- ✅ Responsive tasarım
- ✅ LocalStorage ile veri saklama

## 📁 Proje Yapısı

```
e-ticaret/
├── css/
│   ├── variables.css      # Renk ve değişkenler
│   ├── base.css          # Temel stiller
│   ├── components.css    # Yeniden kullanılabilir bileşenler
│   ├── navigation.css    # Navigasyon stilleri
│   ├── pages.css         # Sayfa stilleri
│   ├── utilities.css     # Yardımcı sınıflar
│   └── responsive.css    # Responsive tasarım
├── index.html            # Ana sayfa
├── cart.html            # Sepet sayfası
├── checkout.html        # Ödeme sayfası
├── orders.html          # Siparişler sayfası
├── profile.html         # Profil sayfası
├── login.html           # Giriş sayfası
├── register.html        # Kayıt sayfası
├── admin.html           # Admin giriş
├── admin-panel.html     # Admin paneli
├── script.js            # JavaScript kodları
└── style.css            # CSS import dosyası
```

## 🛠️ Teknolojiler

- HTML5
- CSS3 (Modüler yapı)
- Vanilla JavaScript
- LocalStorage API
- Font Awesome Icons
- Google Fonts (Poppins)

## 📦 Kurulum

1. Repoyu klonlayın:
```bash
git clone https://github.com/kullanici-adi/e-ticaret.git
cd e-ticaret
```

2. Tarayıcıda `index.html` dosyasını açın veya bir local server kullanın:
```bash
# Python ile
python -m http.server 8000

# Node.js ile (http-server)
npx http-server
```

3. Tarayıcınızda `http://localhost:8000` adresine gidin

## 👤 Test Kullanıcıları

### Admin Girişi
- Kullanıcı adı: `admin`
- Şifre: `admin123`

### Normal Kullanıcı
- Email: `test@test.com`
- Şifre: `123456`

## 🎨 Özellikler Detay

### Kullanıcı Özellikleri
- Kayıt olma ve giriş yapma
- Ürünleri kategori ve fiyata göre filtreleme
- Sepete ürün ekleme/çıkarma
- Sipariş oluşturma
- Sipariş geçmişini görüntüleme
- Profil bilgilerini güncelleme
- Tema değiştirme

### Admin Özellikleri
- Ürün ekleme/silme
- Sipariş yönetimi
- Kullanıcı listesi görüntüleme
- İstatistikler

## 📱 Responsive Tasarım

Tüm cihazlarda sorunsuz çalışır:
- Desktop (1920px+)
- Laptop (1024px - 1920px)
- Tablet (768px - 1024px)
- Mobile (320px - 768px)

## 🎯 Gelecek Özellikler

- [ ] Ödeme sistemi entegrasyonu
- [ ] Favori ürünler
- [ ] Ürün yorumları
- [ ] Arama önerileri
- [ ] Email doğrulama
- [ ] Backend entegrasyonu

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/yeniOzellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/yeniOzellik`)
5. Pull Request açın

## 📞 İletişim

Sorularınız için issue açabilirsiniz.

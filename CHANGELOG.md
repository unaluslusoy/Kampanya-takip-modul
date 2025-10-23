# Değişiklik Günlüğü

Tüm önemli değişiklikler bu dosyada belgelenecektir.

## [1.0.0] - 2024-10-23

### Eklenenler

#### Template
- `page.promotions.liquid` - Ana kampanyalar sayfası template'i

#### Sections
- `promotions-hero.liquid` - Hero banner section'ı
  - Özelleştirilebilir görsel ve metin
  - CTA butonu
  - Renk ayarları
- `promotions-list.liquid` - Kampanya listesi section'ı
  - Grid layout
  - Kampanya kartları
  - Promosyon kodu kopyalama
  - Geçerlilik tarihi gösterimi
- `collection-discounts.liquid` - Koleksiyon indirimleri section'ı
  - Koleksiyon seçici
  - İndirim rozetleri
  - Örnek ürün gösterimi
  - Fiyat aralığı
- `cart-promotions.liquid` - Sepet promosyonları section'ı
  - Progress bar
  - Hedefe göre ilerleme
  - Özelleştirilebilir ikonlar
  - Sepet entegrasyonu

#### Snippets
- `promotion-card.liquid` - Tekrar kullanılabilir kampanya kartı

#### Assets
- `promotions.css` - Kapsamlı stil dosyası
  - CSS değişkenleri
  - Responsive tasarım
  - Dark mode desteği
  - Animasyonlar
  - Grid sistemleri
- `promotions.js` - JavaScript fonksiyonları
  - Kod kopyalama
  - Filtreleme
  - Progress bar
  - Analytics tracking
  - Favori sistemi
  - Sosyal paylaşım

#### Locales
- `tr.json` - Türkçe çeviriler
  - Tüm UI metinleri
  - Hata mesajları
  - Bildirimler

#### Dokümantasyon
- `README.md` - Ana dokümantasyon
- `INSTALLATION.md` - Detaylı kurulum rehberi
- `CHANGELOG.md` - Değişiklik günlüğü

### Özellikler

#### Kullanıcı Arayüzü
- Modern ve temiz tasarım
- Responsive grid layout
- Hover animasyonları
- Smooth transitions
- Loading states

#### Fonksiyonellik
- Tek tıkla promosyon kodu kopyalama
- Kampanya filtreleme sistemi
- Sepet progress tracking
- Favori kampanyalar (LocalStorage)
- Sosyal medya paylaşım
- Analytics entegrasyonu

#### Erişilebilirlik
- Klavye navigasyonu
- ARIA etiketleri
- Focus stilleri
- Screen reader desteği
- Semantic HTML

#### Performans
- Lazy loading
- Intersection Observer
- Debounced events
- Optimized CSS
- Minimal JavaScript

#### SEO
- Semantic markup
- Meta açıklamalar
- Proper heading hierarchy
- Alt texts

### Teknik Detaylar

#### Tarayıcı Desteği
- Chrome (son 2 versiyon)
- Firefox (son 2 versiyon)
- Safari (son 2 versiyon)
- Edge (son 2 versiyon)
- iOS Safari
- Chrome Mobile

#### Shopify Uyumluluğu
- Shopify 2.0 theme structure
- Liquid templating
- Shopify Ajax API
- Theme Customizer integration

#### Bağımlılıklar
- Vanilla JavaScript (jQuery gerekmez)
- Modern CSS (CSS Grid, Flexbox)
- Clipboard API
- Intersection Observer API
- LocalStorage API

### Bilinen Sorunlar
- Yok

### Güvenlik
- XSS koruması
- Input sanitization
- HTTPS zorunlu

---

## Gelecek Sürümler

### [1.1.0] - Planlanan

#### Eklenecekler
- Multi-language support
- Email newsletter entegrasyonu
- Push notification desteği
- A/B testing
- Countdown timer widget
- Kampanya arama özelliği

#### İyileştirmeler
- Daha fazla filtre seçeneği
- Gelişmiş analytics
- Kişiselleştirme özellikleri
- Performance optimizasyonları

### [1.2.0] - Planlanan

#### Eklenecekler
- Admin dashboard entegrasyonu
- Otomatik kampanya oluşturma
- Kampanya performans raporları
- Customer segmentation
- Dynamic pricing

---

## Notasyon

- **Eklenenler**: Yeni özellikler
- **Değiştirilenler**: Mevcut fonksiyonlarda değişiklikler
- **Düzeltilenler**: Bug fix'ler
- **Kaldırılanlar**: Kaldırılan özellikler
- **Güvenlik**: Güvenlik yamalarını
- **Deprecated**: Yakında kaldırılacak özellikler

---

## Katkıda Bulunanlar

Bu sürümü mümkün kılan herkese teşekkürler!

## Lisans

MIT License - Detaylar için LICENSE dosyasına bakın.

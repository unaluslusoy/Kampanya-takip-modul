# Shopify Kampanya Takip Modülü

Shopify mağazanız için kapsamlı bir kampanya ve indirim gösterim modülü. Bu modül kampanyaları, indirimleri, koleksiyon indirimlerini ve özel sepet promosyonlarını güzel bir şekilde gösterir.

## 📋 İçerik

- [Özellikler](#özellikler)
- [Kurulum](#kurulum)
- [Dosya Yapısı](#dosya-yapısı)
- [Kullanım](#kullanım)
- [Özelleştirme](#özelleştirme)
- [Sık Sorulan Sorular](#sık-sorulan-sorular)

## ✨ Özellikler

### 🎯 Ana Özellikler

- **Kampanya Hero Bölümü**: Öne çıkan kampanyalar için büyük banner alanı
- **Kampanya Listesi**: Grid layout ile tüm aktif kampanyaları gösterir
- **Koleksiyon İndirimleri**: İndirimli koleksiyonları özel kartlarla sergiler
- **Sepet Promosyonları**: Sepet tutarına göre kazanılabilecek avantajları gösterir
- **Promosyon Kodu Kopyalama**: Tek tıkla kodu kopyalama özelliği
- **Progress Bar**: Sepet hedeflerine ne kadar yakın olduğunuzu gösterir
- **Responsive Tasarım**: Mobil, tablet ve desktop uyumlu
- **Filtreleme Sistemi**: Kampanyaları kategorilere göre filtreleme
- **Sosyal Paylaşım**: Kampanyaları sosyal medyada paylaşma
- **Favori Sistemi**: Kampanyaları favorilere ekleme (LocalStorage)
- **Analytics Entegrasyonu**: Google Analytics ve Facebook Pixel desteği

### 🎨 Görsel Özellikler

- Modern ve temiz tasarım
- Özelleştirilebilir renkler
- Animasyonlar ve hover efektleri
- Gradient arka planlar
- Lazy loading desteği
- Dark mode desteği

## 📦 Kurulum

### Adım 1: Dosyaları Yükleyin

Proje dosyalarını Shopify temanıza yükleyin:

```
tema-dizini/
├── templates/
│   └── page.promotions.liquid
├── sections/
│   ├── promotions-hero.liquid
│   ├── promotions-list.liquid
│   ├── collection-discounts.liquid
│   └── cart-promotions.liquid
├── snippets/
│   └── promotion-card.liquid
├── assets/
│   ├── promotions.css
│   └── promotions.js
└── locales/
    └── tr.json
```

### Adım 2: Asset Dosyalarını Dahil Edin

Theme.liquid dosyanızın `<head>` bölümüne ekleyin:

```liquid
{{ 'promotions.css' | asset_url | stylesheet_tag }}
```

`</body>` etiketinden önce ekleyin:

```liquid
{{ 'promotions.js' | asset_url | script_tag }}
```

### Adım 3: Sayfa Oluşturun

1. Shopify Admin panelinde **Online Store > Pages** bölümüne gidin
2. **Add page** butonuna tıklayın
3. Sayfa başlığını "Kampanyalar" olarak ayarlayın
4. Sağ taraftaki **Template** dropdown'ından `page.promotions` seçin
5. Sayfayı kaydedin

### Adım 4: Menüye Ekleyin

1. **Online Store > Navigation** bölümüne gidin
2. Ana menünüze yeni link ekleyin
3. Oluşturduğunuz kampanyalar sayfasını seçin

## 📁 Dosya Yapısı

### Templates

#### `page.promotions.liquid`
Ana kampanyalar sayfası template'i. Tüm section'ları çağırır ve sayfa yapısını oluşturur.

### Sections

#### `promotions-hero.liquid`
- Öne çıkan kampanya banner'ı
- Özelleştirilebilir görsel, başlık, açıklama
- Call-to-action butonu

#### `promotions-list.liquid`
- Kampanya kartları grid'i
- Her kampanya için özelleştirilebilir bloklar
- Promosyon kodu, indirim miktarı, geçerlilik tarihi
- Kopyalanabilir promosyon kodları

#### `collection-discounts.liquid`
- İndirimli koleksiyonları listeler
- Koleksiyon görselleri ve meta bilgileri
- Örnek ürün gösterimi
- Fiyat aralığı gösterimi

#### `cart-promotions.liquid`
- Sepet bazlı promosyonlar
- İlerleme çubukları
- Hediye/indirim kazanma durumu
- Özelleştirilebilir ikonlar

### Assets

#### `promotions.css`
- Tüm stil tanımlamaları
- CSS değişkenleri ile kolay özelleştirme
- Responsive tasarım
- Dark mode desteği
- Animasyonlar

#### `promotions.js`
- Kopyalama fonksiyonları
- Filtreleme sistemi
- Progress bar güncellemeleri
- Analytics tracking
- Favori sistemi
- Sosyal paylaşım

## 🎨 Kullanım

### Hero Section Özelleştirme

1. Theme Customizer'da kampanyalar sayfasını açın
2. "Kampanya Hero" section'ını bulun
3. Ayarları özelleştirin:
   - Hero görseli
   - Başlık ve açıklama
   - Arka plan rengi
   - Buton metni ve linki

### Kampanya Ekleme

1. Theme Customizer'da "Kampanyalar Listesi" section'ına gidin
2. "Add block" butonuna tıklayın
3. "Kampanya" bloğunu seçin
4. Kampanya bilgilerini doldurun:
   - Görsel
   - Başlık
   - İndirim miktarı
   - Açıklama
   - Promosyon kodu
   - Geçerlilik tarihi
   - Minimum alışveriş tutarı
   - CTA linki

### Koleksiyon İndirimi Ekleme

1. "Koleksiyon İndirimleri" section'ına gidin
2. Yeni koleksiyon bloğu ekleyin
3. Shopify koleksiyonunuzu seçin
4. İndirim rozeti ve rengini ayarlayın
5. Özel açıklama ekleyin (isteğe bağlı)

### Sepet Promosyonu Ekleme

1. "Sepet Promosyonları" section'ına gidin
2. Yeni promosyon bloğu ekleyin
3. İkon tipini seçin (hediye, kargo, indirim)
4. Koşul ve kazanç metinlerini yazın
5. Progress bar için hedef tutarı belirleyin

## ⚙️ Özelleştirme

### Renk Şeması

`assets/promotions.css` dosyasındaki CSS değişkenlerini düzenleyin:

```css
:root {
  --promo-primary: #e91e63;      /* Ana renk */
  --promo-secondary: #000;       /* İkincil renk */
  --promo-success: #4caf50;      /* Başarı rengi */
  --promo-warning: #ff9800;      /* Uyarı rengi */
  --promo-info: #2196f3;         /* Bilgi rengi */
}
```

### Metinleri Özelleştirme

`locales/tr.json` dosyasını düzenleyerek tüm metinleri özelleştirebilirsiniz.

### Grid Layout

CSS'teki grid sınıflarını kullanarak layout'u değiştirin:

```css
.promotions-grid {
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
}
```

### Animasyonları Kapatma

Animasyonları istemiyorsanız CSS'ten silin veya yorum satırına alın:

```css
/* .promotion-card:hover {
  transform: translateY(-5px);
} */
```

## 🔧 Gelişmiş Özellikler

### Analytics Tracking

JavaScript'te otomatik tracking aktiftir:

```javascript
trackPromotion('click', promoId, promoName);
```

Google Analytics ve Facebook Pixel ile uyumludur.

### Countdown Timer Ekleme

Bir kampanya için geri sayım eklemek için:

```javascript
var targetDate = new Date('2024-12-31 23:59:59').getTime();
initCountdown(targetDate, 'promo-countdown');
```

### Favori Sistemi

Kullanıcılar kampanyaları favorilere ekleyebilir:

```javascript
PromoFavorites.toggle(promoId);
```

Veriler LocalStorage'da saklanır.

### Sepet Entegrasyonu

Cart değişikliklerinde progress bar otomatik güncellenir:

```javascript
document.addEventListener('cart:updated', function() {
  updateCartProgress();
});
```

## 📱 Responsive Tasarım

Modül tüm ekran boyutlarında mükemmel çalışır:

- **Desktop**: 3-4 sütunlu grid
- **Tablet**: 2 sütunlu grid
- **Mobile**: Tek sütun

## ♿ Erişilebilirlik

- Klavye navigasyonu desteklenir
- ARIA etiketleri eklenmiştir
- Focus stilleri tanımlanmıştır
- Screen reader uyumludur

## 🔍 SEO

- Semantic HTML kullanımı
- Meta açıklamalar
- Structured data hazır (isteğe bağlı eklenebilir)

## 🐛 Sorun Giderme

### Stiller Görünmüyor

1. CSS dosyasının doğru yüklendiğini kontrol edin
2. Theme.liquid'de asset tag'ini kontrol edin
3. Cache'i temizleyin

### JavaScript Çalışmıyor

1. Console'da hata kontrolü yapın
2. JS dosyasının doğru yüklendiğini kontrol edin
3. jQuery bağımlılığı olup olmadığını kontrol edin

### Progress Bar Güncellenmeme

1. Cart objesi erişilebilir mi kontrol edin
2. data-cart-total attribute'unun doğru olduğunu kontrol edin

## 📊 Performans

- Lazy loading ile görsel optimizasyonu
- Minified CSS/JS kullanımı önerilir
- Intersection Observer API ile scroll performansı
- Debouncing ile event optimizasyonu

## 🔐 Güvenlik

- XSS koruması
- Input sanitization
- HTTPS zorunlu
- CSP uyumlu

## 📈 Metrikler

Takip edilebilecek metrikler:

- Kampanya tıklama oranı
- Kod kopyalama sayısı
- Favori ekleme oranı
- Sosyal paylaşım sayısı
- Dönüşüm oranı

## 🆕 Gelecek Özellikler

- [ ] A/B testing desteği
- [ ] Kişiselleştirilmiş öneriler
- [ ] Email kampanya entegrasyonu
- [ ] Push notification desteği
- [ ] Multi-language support

## 📞 Destek

Sorularınız için:
- GitHub Issues
- Shopify Community
- Email: support@example.com

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🙏 Katkıda Bulunma

Pull request'ler memnuniyetle karşılanır. Büyük değişiklikler için önce bir issue açın.

## 📚 Kaynaklar

- [Shopify Liquid Dokümantasyonu](https://shopify.dev/docs/themes/liquid)
- [Shopify Theme Development](https://shopify.dev/docs/themes)
- [Shopify Ajax API](https://shopify.dev/docs/api/ajax)

---

**Geliştirici Notu**: Bu modül Shopify 2.0 theme yapısı ile uyumludur. Eski theme yapısında bazı uyarlamalar gerekebilir.

# Kurulum Rehberi

Bu rehber, Shopify Kampanya Takip Modülü'nü adım adım nasıl kuracağınızı gösterir.

## Gereksinimler

- Shopify mağazası (herhangi bir plan)
- Theme erişimi
- Theme Customizer erişimi

## Hızlı Kurulum (5 Dakika)

### 1. Dosyaları Yükleyin

#### A. Shopify Admin Üzerinden

1. Shopify Admin'e giriş yapın
2. **Online Store > Themes** bölümüne gidin
3. Aktif temanızın yanındaki **Actions > Edit code** butonuna tıklayın

#### B. Templates Klasörü

1. Sol menüden **Templates** klasörünü bulun
2. **Add a new template** butonuna tıklayın
3. "page" seçin ve adını "promotions" yapın
4. `templates/page.promotions.liquid` dosyasının içeriğini yapıştırın
5. Kaydedin

#### C. Sections Klasörü

1. **Sections** klasörünü açın
2. **Add a new section** butonuna tıklayın
3. Aşağıdaki dosyaları tek tek oluşturun:
   - `promotions-hero.liquid`
   - `promotions-list.liquid`
   - `collection-discounts.liquid`
   - `cart-promotions.liquid`
4. Her birinin içeriğini ilgili dosyadan kopyalayıp yapıştırın

#### D. Snippets Klasörü

1. **Snippets** klasörünü açın
2. **Add a new snippet** butonuna tıklayın
3. Adını `promotion-card` yapın
4. İçeriği yapıştırın ve kaydedin

#### E. Assets Klasörü

1. **Assets** klasörünü açın
2. **Add a new asset** butonuna tıklayın
3. CSS dosyası ekleyin:
   - Adı: `promotions.css`
   - Türü: Stylesheet
   - İçeriği yapıştırın
4. JavaScript dosyası ekleyin:
   - Adı: `promotions.js`
   - Türü: JavaScript
   - İçeriği yapıştırın

#### F. Locales Klasörü

1. **Locales** klasörünü açın
2. Varolan `tr.json` dosyasını açın (yoksa oluşturun)
3. `locales/tr.json` içeriğini mevcut dosyaya ekleyin

### 2. Theme.liquid'i Güncelleyin

1. **Layout** klasöründen `theme.liquid` dosyasını açın
2. `<head>` bölümünde, diğer stylesheet taglerinin yanına ekleyin:

```liquid
{{ 'promotions.css' | asset_url | stylesheet_tag }}
```

3. `</body>` etiketinden hemen önce ekleyin:

```liquid
{{ 'promotions.js' | asset_url | script_tag }}
```

4. Kaydedin

### 3. Kampanyalar Sayfasını Oluşturun

1. **Online Store > Pages** bölümüne gidin
2. **Add page** butonuna tıklayın
3. Aşağıdaki bilgileri girin:
   - **Title**: Kampanyalar
   - **Content**: İsteğe bağlı açıklama yazabilirsiniz
4. Sağ taraftaki **Template** dropdown'ını açın
5. `page.promotions` seçeneğini seçin
6. **Save** butonuna tıklayın

### 4. Sayfayı Özelleştirin

1. **Online Store > Themes** bölümüne gidin
2. **Customize** butonuna tıklayın
3. Üst menüden **Pages** dropdown'ını açın
4. "Kampanyalar" sayfasını seçin
5. Artık tüm section'ları görebilir ve özelleştirebilirsiniz:

#### Kampanya Hero Özelleştirme
- Görsel yükleyin
- Başlık ve açıklama yazın
- Arka plan rengini seçin
- Buton ekleyin

#### Kampanya Ekleme
- "Kampanyalar Listesi" section'ına gidin
- **Add block** > **Kampanya** seçin
- Kampanya bilgilerini doldurun
- Tekrar ederek birden fazla kampanya ekleyin

#### Koleksiyon İndirimi Ekleme
- "Koleksiyon İndirimleri" section'ına gidin
- **Add block** > **Koleksiyon** seçin
- Koleksiyonunuzu seçin
- İndirim bilgilerini girin

#### Sepet Promosyonu Ekleme
- "Sepet Promosyonları" section'ına gidin
- **Add block** > **Sepet Promosyonu** seçin
- Promosyon detaylarını doldurun

6. **Save** butonuna tıklayın

### 5. Menüye Ekleyin (İsteğe Bağlı)

1. **Online Store > Navigation** bölümüne gidin
2. Ana menünüzü seçin (genellikle "Main menu")
3. **Add menu item** butonuna tıklayın
4. **Link** kısmından **Pages** > **Kampanyalar** seçin
5. **Add** butonuna tıklayın
6. Sürükle-bırak ile menü sırasını ayarlayın
7. **Save menu** butonuna tıklayın

## Alternatif: Shopify CLI ile Kurulum

### Gereksinimler
- [Shopify CLI](https://shopify.dev/themes/tools/cli) yüklü olmalı
- Git yüklü olmalı

### Adımlar

```bash
# Projeyi klonlayın
git clone [proje-url]
cd Kampanya-takip-modul

# Shopify'a bağlanın
shopify login

# Tema dosyalarını push edin
shopify theme push

# Veya development server başlatın
shopify theme dev
```

## Doğrulama

Kurulum tamamlandıktan sonra:

1. Mağazanızın ön yüzüne gidin
2. Menüden veya URL'den kampanyalar sayfasına gidin
   - URL: `https://magazaniz.myshopify.com/pages/kampanyalar`
3. Sayfanın düzgün yüklendiğini kontrol edin
4. Console'da JavaScript hatası olmadığından emin olun
5. Stil dosyalarının yüklendiğini kontrol edin (Elements inspector ile)

## Sorun Giderme

### Sayfa 404 Hatası Veriyor

- Template'in doğru oluşturulduğunu kontrol edin
- Sayfanın template'i "page.promotions" olarak ayarlandığını kontrol edin
- Cache'i temizleyin ve tekrar deneyin

### Stiller Görünmüyor

1. `promotions.css` dosyasının Assets klasöründe olduğunu kontrol edin
2. `theme.liquid` dosyasında stylesheet tag'inin eklendiğini kontrol edin
3. Browser console'da CSS dosyasının 404 hatası vermediğini kontrol edin
4. Hard refresh yapın (Ctrl+Shift+R veya Cmd+Shift+R)

### JavaScript Çalışmıyor

1. `promotions.js` dosyasının Assets klasöründe olduğunu kontrol edin
2. `theme.liquid` dosyasında script tag'inin eklendiğini kontrol edin
3. Browser console'da JavaScript hatası olup olmadığını kontrol edin

### Section'lar Görünmüyor

1. Theme Customizer'da sayfayı açın
2. Sol panelde section'ların listelendiğini kontrol edin
3. Section'ların visibility (görünürlük) ayarlarını kontrol edin

### Kopyalama Özelliği Çalışmıyor

- HTTPS kullandığınızdan emin olun (Clipboard API gerektirir)
- Browser'ın güncel versiyonda olduğunu kontrol edin
- Console'da hata mesajı olup olmadığına bakın

## Test Etme

### Temel Testler

- [ ] Sayfa yükleniyor
- [ ] Tüm section'lar görünüyor
- [ ] Görseller yükleniyor
- [ ] Responsive tasarım çalışıyor
- [ ] Butonlar tıklanabiliyor
- [ ] Kod kopyalama çalışıyor

### Mobil Testler

- [ ] Mobil görünüm düzgün
- [ ] Touch interaction çalışıyor
- [ ] Grid düzeni uygun
- [ ] Fontlar okunabilir

### Browser Testleri

- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobil browserlar

## Performans Optimizasyonu

### CSS Optimizasyonu
```bash
# CSS'i minify edin
cssnano promotions.css promotions.min.css
```

### JavaScript Optimizasyonu
```bash
# JS'i minify edin
uglifyjs promotions.js -o promotions.min.js
```

### Görsel Optimizasyonu
- Görselleri WebP formatına çevirin
- Lazy loading kullanın (zaten aktif)
- Uygun boyutlarda görseller kullanın

## Güncelleme

Modülü güncellemek için:

1. Yeni dosyaları indirin
2. Sadece değiştirdiğiniz dosyaları yükleyin
3. Özelleştirmelerinizi backup alın
4. Test edin

## Destek

- GitHub Issues: [link]
- Dokümantasyon: README.md
- Email: support@example.com

## Başarılı Kurulum!

Artık kampanya modülünüz hazır. Başarılar! 🎉

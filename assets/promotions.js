/**
 * Kampanya Modülü - JavaScript İşlevleri
 * Dinamik özellikler ve etkileşimler
 */

(function() {
  'use strict';

  // Promosyon kodu kopyalama fonksiyonu
  window.copyPromoCode = function(code) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(function() {
        showNotification('Promosyon kodu kopyalandı: ' + code, 'success');
      }).catch(function() {
        fallbackCopyCode(code);
      });
    } else {
      fallbackCopyCode(code);
    }
  };

  // Fallback kopyalama metodu (eski tarayıcılar için)
  function fallbackCopyCode(code) {
    var textArea = document.createElement('textarea');
    textArea.value = code;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();

    try {
      document.execCommand('copy');
      showNotification('Promosyon kodu kopyalandı: ' + code, 'success');
    } catch (err) {
      showNotification('Kopyalama başarısız. Lütfen manuel olarak kopyalayın: ' + code, 'error');
    }

    document.body.removeChild(textArea);
  }

  // Bildirim gösterme
  function showNotification(message, type) {
    var notification = document.createElement('div');
    notification.className = 'promo-notification ' + (type || 'info');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '10000';
    notification.style.maxWidth = '400px';

    document.body.appendChild(notification);

    setTimeout(function() {
      notification.style.opacity = '0';
      setTimeout(function() {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  // Countdown timer
  function initCountdown(targetDate, elementId) {
    var countdownElement = document.getElementById(elementId);
    if (!countdownElement || !targetDate) return;

    function updateCountdown() {
      var now = new Date().getTime();
      var distance = targetDate - now;

      if (distance < 0) {
        countdownElement.innerHTML = '<p>Kampanya sona erdi!</p>';
        return;
      }

      var days = Math.floor(distance / (1000 * 60 * 60 * 24));
      var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      var seconds = Math.floor((distance % (1000 * 60)) / 1000);

      countdownElement.innerHTML = `
        <div class="countdown-item">
          <span class="countdown-number">${days}</span>
          <span class="countdown-label">Gün</span>
        </div>
        <div class="countdown-item">
          <span class="countdown-number">${hours}</span>
          <span class="countdown-label">Saat</span>
        </div>
        <div class="countdown-item">
          <span class="countdown-number">${minutes}</span>
          <span class="countdown-label">Dakika</span>
        </div>
        <div class="countdown-item">
          <span class="countdown-number">${seconds}</span>
          <span class="countdown-label">Saniye</span>
        </div>
      `;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // Kampanya filtreleme
  function initPromoFilters() {
    var filterButtons = document.querySelectorAll('.filter-btn');
    var promoCards = document.querySelectorAll('.promotion-card');

    filterButtons.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var filterValue = this.getAttribute('data-filter');

        // Aktif buton stilini güncelle
        filterButtons.forEach(function(b) {
          b.classList.remove('active');
        });
        this.classList.add('active');

        // Kartları filtrele
        promoCards.forEach(function(card) {
          if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
            card.style.display = 'block';
            card.classList.add('fade-in');
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Sepet progress bar güncelleme
  function updateCartProgress() {
    var cartTotal = parseFloat(document.body.getAttribute('data-cart-total')) || 0;
    var progressBars = document.querySelectorAll('.progress-fill');

    progressBars.forEach(function(bar) {
      var target = parseFloat(bar.getAttribute('data-target')) || 0;
      var percentage = Math.min((cartTotal / target) * 100, 100);
      bar.style.width = percentage + '%';

      var remaining = Math.max(target - cartTotal, 0);
      var remainingEl = bar.closest('.cart-promotion-card')?.querySelector('.remaining-amount');

      if (remainingEl) {
        remainingEl.textContent = remaining.toFixed(2) + ' TL';
      }

      // Hedefe ulaşıldıysa özel mesaj göster
      if (percentage >= 100) {
        var progressText = bar.closest('.progress-container')?.querySelector('.progress-text');
        if (progressText) {
          progressText.innerHTML = '<strong style="color: #4caf50;">🎉 Tebrikler! Hediye kazandınız!</strong>';
        }
      }
    });
  }

  // Lazy loading için intersection observer
  function initLazyLoading() {
    if ('IntersectionObserver' in window) {
      var imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            var img = entry.target;
            var src = img.getAttribute('data-src');
            if (src) {
              img.src = src;
              img.removeAttribute('data-src');
              imageObserver.unobserve(img);
            }
          }
        });
      });

      document.querySelectorAll('img[data-src]').forEach(function(img) {
        imageObserver.observe(img);
      });
    }
  }

  // Sosyal paylaşım
  window.sharePromotion = function(platform, url, title) {
    var shareUrl;

    switch(platform) {
      case 'facebook':
        shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
        break;
      case 'twitter':
        shareUrl = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(title);
        break;
      case 'whatsapp':
        shareUrl = 'https://wa.me/?text=' + encodeURIComponent(title + ' ' + url);
        break;
      case 'email':
        shareUrl = 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(url);
        break;
      default:
        return;
    }

    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  // Local storage'da favori kampanyaları takip et
  var PromoFavorites = {
    key: 'shopify_promo_favorites',

    get: function() {
      try {
        return JSON.parse(localStorage.getItem(this.key)) || [];
      } catch(e) {
        return [];
      }
    },

    add: function(promoId) {
      var favorites = this.get();
      if (!favorites.includes(promoId)) {
        favorites.push(promoId);
        localStorage.setItem(this.key, JSON.stringify(favorites));
        return true;
      }
      return false;
    },

    remove: function(promoId) {
      var favorites = this.get();
      var index = favorites.indexOf(promoId);
      if (index > -1) {
        favorites.splice(index, 1);
        localStorage.setItem(this.key, JSON.stringify(favorites));
        return true;
      }
      return false;
    },

    toggle: function(promoId) {
      var favorites = this.get();
      if (favorites.includes(promoId)) {
        return this.remove(promoId);
      } else {
        return this.add(promoId);
      }
    }
  };

  window.PromoFavorites = PromoFavorites;

  // Favori butonuna tıklama
  window.toggleFavorite = function(promoId, element) {
    PromoFavorites.toggle(promoId);
    var isFavorite = PromoFavorites.get().includes(promoId);

    if (element) {
      element.classList.toggle('favorited', isFavorite);
      element.innerHTML = isFavorite ? '❤️' : '🤍';
    }

    showNotification(
      isFavorite ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı',
      'success'
    );
  };

  // Analytics tracking
  window.trackPromotion = function(action, promoId, promoName) {
    // Google Analytics
    if (typeof gtag !== 'undefined') {
      gtag('event', action, {
        'event_category': 'Promotions',
        'event_label': promoName,
        'value': promoId
      });
    }

    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
      fbq('trackCustom', 'PromotionInteraction', {
        action: action,
        promotion_id: promoId,
        promotion_name: promoName
      });
    }

    console.log('Promo tracked:', action, promoId, promoName);
  };

  // Kampanya kartlarına tıklama tracking
  function initPromoTracking() {
    document.querySelectorAll('.promotion-card').forEach(function(card) {
      card.addEventListener('click', function() {
        var promoId = this.getAttribute('data-promo-id');
        var promoName = this.querySelector('.promotion-title')?.textContent || 'Unknown';
        trackPromotion('click', promoId, promoName);
      });
    });

    document.querySelectorAll('.copy-code-btn').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var promoId = this.closest('.promotion-card')?.getAttribute('data-promo-id');
        var promoCode = this.previousElementSibling?.textContent || 'Unknown';
        trackPromotion('copy_code', promoId, promoCode);
      });
    });
  }

  // Sayfa yüklendiğinde initialize
  document.addEventListener('DOMContentLoaded', function() {
    initPromoFilters();
    updateCartProgress();
    initLazyLoading();
    initPromoTracking();

    // Countdown için örnek kullanım
    // var targetDate = new Date('2024-12-31 23:59:59').getTime();
    // initCountdown(targetDate, 'promo-countdown');

    console.log('Kampanya modülü yüklendi ✓');
  });

  // Shopify theme events
  if (typeof Shopify !== 'undefined') {
    // Cart update olduğunda progress bar'ı güncelle
    document.addEventListener('cart:updated', function() {
      updateCartProgress();
    });
  }

  // Scroll animasyonları
  function initScrollAnimations() {
    if ('IntersectionObserver' in window) {
      var scrollObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            scrollObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      document.querySelectorAll('.promotion-card, .collection-card, .cart-promotion-card').forEach(function(el) {
        scrollObserver.observe(el);
      });
    }
  }

  initScrollAnimations();

})();

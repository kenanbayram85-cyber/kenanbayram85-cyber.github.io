// HELK web portal köprüsü (Playgama Bridge).
// Telefondaki HelkAndroid arayüzünün web karşılığı: ödüllü ve tur arası reklam,
// oyun olayları, duraklatma/ses ve platform kaydı. Oyun dosyası (index.html) aynı kalır;
// tools/build_web_portal.py oyun betiklerini Bridge hazır olana kadar erteler.
(function () {
  'use strict';
  var PREFIX = 'cg01-';
  var SAVE_KEY = 'helk-save';
  var LOCALES = ['tr', 'en', 'de', 'fr', 'es', 'pt', 'ja', 'ko'];
  var B = window.bridge;
  var web = window.HELK_WEB = { rewarded: false, interstitial: false, platform: 'standalone', save: function () {} };

  function result(kind, status) {
    if (typeof window.helkAdResult === 'function') window.helkAdResult(kind, status);
  }
  function fire(name) { document.dispatchEvent(new Event(name)); }
  function msg(name) { try { B.platform.sendMessage(name).catch(function () {}); } catch (e) {} }

  // Oyunun localStorage kayıtlarını (cg01-*) tek bir platform kaydında tutar.
  function collect() {
    var out = {};
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf(PREFIX) === 0) out[k] = localStorage.getItem(k);
    }
    return out;
  }
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { B.storage.set(SAVE_KEY, JSON.stringify(collect())).catch(function () {}); } catch (e) {}
    }, 1500);
  }

  function restore(raw) {
    if (!raw) return;
    var data = raw;
    if (typeof raw === 'string') { try { data = JSON.parse(raw); } catch (e) { return; } }
    if (!data || typeof data !== 'object') return;
    Object.keys(data).forEach(function (k) {
      if (k.indexOf(PREFIX) === 0 && typeof data[k] === 'string') {
        try { localStorage.setItem(k, data[k]); } catch (e) {}
      }
    });
  }

  // Ertelenen oyun betiklerini sırayla çalıştırır.
  function runGame() {
    var list = [].slice.call(document.querySelectorAll('script[type="text/helk-deferred"]'));
    return list.reduce(function (p, old) {
      return p.then(function () {
        return new Promise(function (done) {
          var s = document.createElement('script');
          var src = old.getAttribute('data-src');
          if (src) { s.src = src; s.onload = s.onerror = function () { done(); }; old.replaceWith(s); }
          else { s.text = old.text; old.replaceWith(s); done(); }
        });
      });
    }, Promise.resolve());
  }

  // Açılış logosu kapanınca oyun oynanabilir: game_ready ancak o zaman gider.
  function whenPlayable(cb) {
    var t0 = Date.now();
    (function wait() {
      var intro = document.getElementById('intro');
      var showing = intro && intro.isConnected && getComputedStyle(intro).display !== 'none' && !intro.classList.contains('gone') && !intro.hidden;
      if (!showing || Date.now() - t0 > 10000) cb(); else setTimeout(wait, 150);
    })();
  }

  var rewardKind = null, rewardGranted = false, adOpen = false, rewardOpened = false;
  function adOpened() { if (!adOpen) { adOpen = true; fire('helk-background'); } }
  function adClosed() { if (adOpen) { adOpen = false; fire('helk-foreground'); } }

  function makeNative(ad) {
    var n = {
      isTestBuild: function () { return false; },
      privacyRequired: function () { return false; },
      privacyOptions: function () {},
      restore: function () {},
      logEvent: function (name) {
        if (name === 'game_start') msg('gameplay_started');
        else if (name === 'game_over') msg('gameplay_stopped');
      }
    };
    if (web.interstitial) {
      n.showInterstitial = function () { ad.showInterstitial('round_end'); };
    }
    if (web.rewarded) {
      n.showRewarded = function (kind) { rewardKind = kind; rewardGranted = false; ad.showRewarded(kind); };
    }
    return n;
  }

  function wireAds(ad) {
    ad.on('interstitial_state_changed', function (state) {
      if (state === 'opened') adOpened();
      else if (state === 'closed' || state === 'failed') { adClosed(); result('interstitial', state); }
    });
    ad.on('rewarded_state_changed', function (state) {
      if (state === 'opened') { rewardOpened = true; adOpened(); }
      // Reklam hiç açılmadan başarısız olduysa platform ödüllü reklam vermiyor
      // (ör. CrazyGames Basic Launch): ikinci şans teklifi bir daha gösterilmez.
      if (state === 'failed' && !rewardOpened) web.rewarded = false;
      else if (state === 'rewarded') rewardGranted = true;
      else if (state === 'closed' || state === 'failed') {
        adClosed();
        var kind = rewardKind; rewardKind = null;
        if (kind) result(kind, rewardGranted ? 'rewarded' : state === 'closed' ? 'dismissed' : 'failed');
      }
    });
  }

  function wirePlatform(platform) {
    platform.on('pause_state_changed', function (paused) { fire(paused ? 'helk-background' : 'helk-foreground'); });
    platform.on('audio_state_changed', function (on) { if (!adOpen) fire(on ? 'helk-foreground' : 'helk-background'); });
  }

  function start() {
    if (!B) { runGame(); return; }
    B.initialize().then(function () {
      // CDN yükleyicisi window.bridge'i asıl SDK ile değiştirebilir; hep güncel nesneyi kullan.
      B = window.bridge || B;
      var ad = B.advertisement, platform = B.platform;
      web.platform = platform.id;
      web.rewarded = !!ad.isRewardedSupported;
      web.interstitial = !!ad.isInterstitialSupported;
      web.save = save;
      web.sdk = function () { return B; };
      wireAds(ad);
      wirePlatform(platform);
      window.HelkAndroid = makeNative(ad);
      // Dil: oyuncu daha önce seçmediyse platformun dili.
      if (!localStorage.getItem(PREFIX + 'language')) {
        var l = String(platform.language || '').toLowerCase().split(/[-_]/)[0];
        if (LOCALES.indexOf(l) >= 0) localStorage.setItem(PREFIX + 'language', JSON.stringify(l));
      }
      return B.storage.get(SAVE_KEY).then(restore, function () {});
    }).catch(function () {}).then(function () {
      try { B.setGameLoadingProgress(100); } catch (e) {}
      return runGame();
    }).then(function () {
      whenPlayable(function () {
        msg('game_ready');
        try {
          if (B.advertisement && B.advertisement.isBannerSupported) {
            // Alan yalnız banner gerçekten görünürken ayrılır (Basic Launch'ta banner yok).
            B.advertisement.on('banner_state_changed', function (state) {
              document.body.classList.toggle('web-banner', state === 'shown');
            });
            B.advertisement.showBanner('bottom');
          }
        } catch (e) {}
        try { if (B.platform && B.platform.isAudioEnabled === false) fire('helk-background'); } catch (e) {}
      });
    });
  }

  start();
})();

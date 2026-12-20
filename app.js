const UI_TEXT = {
  tr: {
    pageTitle: "NextKen Games | Mobil oyunlar ve uygulamalar",
    brandSub: "Mobil oyunlar ve uygulamalar",
    themeSlate: "Slate",
    themePaper: "Krem",
    themeDusk: "Gece",
    eyebrow: "KENAN BAYRAM · BAĞIMSIZ GELİŞTİRİCİ",
    heroTitle: "Telefon için yaptığım oyunlar ve uygulamalar",
    heroLead:
      "Dördü de ücretsiz indiriliyor. Undercut ve Trenchfall şimdilik yalnızca iPhone'da, Android sürümleri yolda.",
    filterAll: "Tümü",
    filterGames: "Oyunlar",
    filterApps: "Uygulamalar",
    appStore: "App Store",
    googlePlay: "Google Play",
    forIos: "iPhone için",
    forAndroid: "Android için",
    playWeb: "Tarayıcıda oyna",
    playWebSub: "Hemen dene",
    androidSoon: "Android yakında",
    privacy: "Gizlilik Politikası",
    zoomHint: "Büyütmek için görsele dokun",
    contact: "İletişim",
    footerNote: "NextSoccer, Undercut, Trenchfall ve HELK’in geliştiricisi Kenan Bayram.",
    free: "Ücretsiz",
    version: "Sürüm"
  },
  en: {
    pageTitle: "NextKen Games | Mobile games and apps",
    brandSub: "Mobile games and apps",
    themeSlate: "Slate",
    themePaper: "Paper",
    themeDusk: "Dusk",
    eyebrow: "KENAN BAYRAM · INDEPENDENT DEVELOPER",
    heroTitle: "Games and apps I make for phones",
    heroLead:
      "All four are free to download. Undercut and Trenchfall are currently available on iPhone, with Android versions on the way.",
    filterAll: "All",
    filterGames: "Games",
    filterApps: "Apps",
    appStore: "App Store",
    googlePlay: "Google Play",
    forIos: "For iPhone",
    forAndroid: "For Android",
    playWeb: "Play in browser",
    playWebSub: "Try it now",
    androidSoon: "Android soon",
    privacy: "Privacy Policy",
    zoomHint: "Tap a screenshot to enlarge it",
    contact: "Contact",
    footerNote: "NextSoccer, Undercut, Trenchfall and HELK are made by Kenan Bayram.",
    free: "Free",
    version: "Version"
  }
};

const PROJECTS = [
  {
    id: "nextsoccer",
    name: "NextSoccer",
    type: "game",
    icon: "assets/nextsoccer/icon.jpg",
    orientation: "landscape",
    screenshots: [
      "assets/nextsoccer/ss1.jpg",
      "assets/nextsoccer/ss2.jpg",
      "assets/nextsoccer/ss3.jpg",
      "assets/nextsoccer/ss4.jpg",
      "assets/nextsoccer/ss5.jpg",
      "assets/nextsoccer/ss6.jpg"
    ],
    appStore: "https://apps.apple.com/tr/app/id6826183689",
    googlePlay: "https://play.google.com/store/apps/details?id=com.kenanbayram.nextsoccer",
    privacy: "https://51-178-45-21.sslip.io/privacy.html",
    tr: {
      genre: "Futbol · Piksel",
      tagline: "Kısa ve hareketli maçların oynandığı piksel futbol oyunu.",
      description:
        "Kaleci ve taç yok, top hep oyunda. Dokununca pas, basılı tutunca şut, doğru anda kayarak top kapıyorsun. Botlara karşı ya da internetten gerçek oyunculara karşı oynanıyor.",
      highlights: [
        "1v1, 2v2, 3v3: üç zorlukta botlara ya da gerçek oyunculara karşı",
        "4 harfli oda kodu ya da Nick#tag ile arkadaşınla maç",
        "Süreli maç, 3 ya da 5 gole kadar maç, berabere biterse altın gol",
        "5 saha ve 6 hava durumu; top yağmurda kayıyor, karda yavaşlıyor",
        "28 karakter, saç ve renk seçimi, haftalık ve tüm zamanlar sıralaması",
        "Reklamlar maç arasında çıkıyor, maç sırasında değil; tek ödemeyle kalkıyor"
      ],
      note: "İnternetten ve botlara karşı"
    },
    en: {
      genre: "Football · Pixel art",
      tagline: "A pixel-art football game with short, busy matches.",
      description:
        "No goalkeepers and no throw-ins, so the ball is always in play. Tap to pass, hold to shoot, slide in to win the ball. Play bots or real people online.",
      highlights: [
        "1v1, 2v2 and 3v3 against bots on three difficulties or real players",
        "Play friends with a 4-letter room code or a Nick#tag",
        "Timed matches, first to 3 or 5, and a golden goal when it's level",
        "5 pitches and 6 weather types; the ball skids in rain and slows in snow",
        "28 characters with hair and colour options, weekly and all-time leaderboards",
        "Ads show between matches, never during one, and a one-time purchase removes them"
      ],
      note: "Online and against bots"
    }
  },
  {
    id: "undercut",
    name: "Undercut",
    type: "app",
    icon: "assets/undercut/icon.jpg",
    orientation: "portrait",
    screenshots: [
      "assets/undercut/ss1.jpg",
      "assets/undercut/ss2.jpg",
      "assets/undercut/ss3.jpg",
      "assets/undercut/ss4.jpg",
      "assets/undercut/ss5.jpg"
    ],
    appStore: "https://apps.apple.com/tr/app/id6840851672",
    googlePlay: null,
    privacy: "https://sites.google.com/view/undercut-gizlilik",
    tr: {
      genre: "Uygulama · Oyun indirimleri",
      tagline: "Bilgisayar oyunları için indirim takibi.",
      description:
        "Takip ettiğin oyunların Steam, GOG ve Epic fiyatlarına bakıyor, fiyat düşünce bildirim gönderiyor. Hesap açmana gerek yok, reklam ve izleme yok; listen yalnızca telefonunda duruyor.",
      highlights: [
        "Steam, GOG ve Epic fiyatları yan yana",
        "Hedef fiyat koyabiliyorsun: \"300 TL'nin altına düşerse haber ver\"",
        "Uygulamanın gördüğü en düşük fiyat ve tarihi",
        "Epic'in o haftaki bedava oyunları ve Friend's Pass filtresi",
        "Online co-op, Soulslike, RPG, açık dünya gibi kategorilerle arama",
        "20 ülke, her biri kendi para birimiyle"
      ],
      note: "Ücretsiz sürümde 2 oyun · Undercut Pro ile sınırsız, tek seferlik ödeme"
    },
    en: {
      genre: "App · PC game deals",
      tagline: "Price alerts for PC games.",
      description:
        "Undercut checks the Steam, GOG and Epic prices of the games you follow and notifies you when one drops. No account, no ads, no tracking; your list stays on your phone.",
      highlights: [
        "Steam, GOG and Epic prices side by side",
        "Set a target price: \"tell me when it's under $20\"",
        "The lowest price the app has seen, and when",
        "Epic's free games of the week and a Friend's Pass filter",
        "Browse by category: online co-op, Soulslike, RPG, open world",
        "20 countries, each in its own currency"
      ],
      note: "Follow 2 games free · Undercut Pro removes the limit with a one-time purchase"
    }
  },
  {
    id: "trenchfall",
    name: "Trenchfall",
    type: "game",
    icon: "assets/trenchfall/icon.jpg",
    orientation: "landscape",
    screenshots: [
      "assets/trenchfall/ss1.jpg",
      "assets/trenchfall/ss2.jpg",
      "assets/trenchfall/ss3.jpg",
      "assets/trenchfall/ss4.jpg",
      "assets/trenchfall/ss5.jpg"
    ],
    appStore: "https://apps.apple.com/tr/app/id6840304356",
    googlePlay: null,
    privacy: "https://trenchfall.51-178-45-21.sslip.io/privacy",
    tr: {
      genre: "Kart oyunu · Strateji",
      tagline: "Siperlerde geçen, üç turluk bir kart oyunu.",
      description:
        "Düşüş'ten on bir yıl sonra savaş tüfek, kürek ve çamurla sürüyor. Maçlar üç tur ve turlar arasında çok az kart çekiyorsun, yani bu turda oynadığın kart sonraki turda elinde olmuyor. Bazen en iyi hamle erkenden pas geçmek.",
      highlights: [
        "İki hat, tek toplam güç; pas geçmek de bir hamle",
        "Mana yok, her sırada tek hamle",
        "4 fraksiyon: Koloni Birliği, VOID, Sentetikler ve Sürgünler",
        "Ücretsiz başlangıç: 2 fraksiyon, hazır desteler, eğitim ve bot maçları",
        "İnternetten maç, arkadaşla oda kodu ve aynı telefonda iki kişi",
        "Reklam, kart paketi ve enerji sistemi yok"
      ],
      note: "Reklamsız · Tam sürüm tek seferlik ödeme"
    },
    en: {
      genre: "Card game · Strategy",
      tagline: "A three-round card game set in the trenches.",
      description:
        "Eleven years after the Fall, the war is fought with rifles, shovels and mud. Matches are best of three rounds and you draw very few cards between them, so a card you play now is one you won't have later. Sometimes the best move is to pass early.",
      highlights: [
        "Two rows, one total power; passing is a move too",
        "No mana, one action per turn",
        "4 factions: Colony Union, VOID, Synthetics and Exiles",
        "Free to start with 2 factions, ready decks, a tutorial and bot matches",
        "Online matches, friend room codes and same-device Pass & Play",
        "No ads, no card packs, no energy timers"
      ],
      note: "No ads · The full game is a one-time purchase"
    }
  },
  {
    id: "helk",
    name: "HELK",
    type: "game",
    icon: "assets/helk/icon.jpg",
    orientation: "portrait",
    screenshots: [
      "assets/helk/ss1.jpg",
      "assets/helk/ss2.jpg",
      "assets/helk/ss3.jpg",
      "assets/helk/ss4.jpg",
      "assets/helk/ss5.jpg"
    ],
    appStore: "https://apps.apple.com/tr/app/id6820585124",
    googlePlay: "https://play.google.com/store/apps/details?id=com.nextkengames.helk",
    webPlay: "oyna/helk/",
    privacy: "https://sites.google.com/view/helk-privacy-policy/ana-sayfa",
    tr: {
      genre: "Bulmaca",
      tagline: "8×8 tahtada blok bulmacası, üstüne bir de yayılan enfeksiyon.",
      description:
        "Blokları tahtaya yerleştirip dolan satır ve sütunları temizliyorsun. Tahtada bir enfeksiyon var ve her üç hamlede bir yayılıyor. Bir sonraki adımda nereye gideceğini önceden gördüğün için hamleni ona göre planlıyorsun.",
      highlights: [
        "Parçayı bırakmadan önce temizlenecek satırlar parlıyor",
        "Üst üste temizlemeler seri yapıyor, tahtayı tamamen boşaltmak +1000 puan",
        "Her gün herkese aynı tahta: günlük görev ve günlük seri",
        "13 başarım, açılan temalar ve 10 parçalık özgün müzik",
        "İnternetsiz oynanıyor, süre yok; enfeksiyon sen hamle yaptıkça ilerliyor",
        "Satın alınan hiçbir şey oyunda avantaj sağlamıyor"
      ],
      note: "8 dil · İnternetsiz"
    },
    en: {
      genre: "Puzzle",
      tagline: "A block puzzle on an 8×8 board, with an infection that spreads.",
      description:
        "Place blocks and clear full rows and columns. An infection on the board spreads every three moves, and you can see where it will go next, so you plan around it.",
      highlights: [
        "Rows and columns light up before you drop a piece",
        "Back-to-back clears build a streak, and emptying the board is worth +1000",
        "A daily board that's the same for everyone, with a daily streak",
        "13 achievements, unlockable themes and a 10-track original soundtrack",
        "Plays offline with no timer; the infection only moves when you do",
        "Nothing you can buy gives you an edge"
      ],
      note: "8 languages · Offline"
    }
  }
];

const APPLE_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z"/></svg>`;
const PLAY_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.6 2.4c-.36.38-.58.95-.58 1.68v15.84c0 .73.22 1.3.58 1.68l.09.08 8.87-8.87v-.21L3.69 2.32l-.09.08zm11.83 12.04-2.96-2.96v-.21l2.96-2.96.07.04 3.51 1.99c1 .57 1 1.5 0 2.07l-3.51 1.99-.07.04zm-3.03-2.86L4.53 20.5c.39.41 1.03.46 1.76.05l9.14-5.19-3.03-3.78zm0-.21 3.03-3.03-9.14-5.19c-.73-.41-1.37-.36-1.76.05l7.87 8.17z"/></svg>`;

// Resolve shared assets relative to app.js so /en/ keeps its own hash links.
const siteRoot = new URL(".", document.currentScript.src);
const siteUrl = path => new URL(path, siteRoot).href;
const entryLang = document.documentElement.dataset.entryLang;
let currentLang = entryLang || "tr";
let currentTheme = "slate";
try {
  if (!entryLang && localStorage.getItem("nk_lang") === "en") currentLang = "en";
  currentTheme = localStorage.getItem("nk_theme") || currentTheme;
} catch { /* Some in-app browsers disable storage. */ }

function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Session only. */ }
}
let currentFilter = "all";

let lbImages = [];
let lbIndex = 0;
let lbTitle = "";

function setTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  savePreference("nk_theme", theme);
  document.querySelectorAll("[data-theme-set]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.themeSet === theme));
  });
}

function setLang(lang, remember = true) {
  currentLang = lang;
  document.documentElement.lang = lang;
  if (remember) savePreference("nk_lang", lang);
  const t = UI_TEXT[lang];
  document.title = t.pageTitle;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key]) el.textContent = t[key];
  });
  document.querySelectorAll("[data-lang-set]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.langSet === lang));
  });
  renderProjects();
}

const PLAY_WEB_ICON = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>`;

function renderProjects() {
  const container = document.getElementById("projects");
  const t = UI_TEXT[currentLang];
  const visible = PROJECTS.filter((p) => currentFilter === "all" || p.type === currentFilter);

  container.innerHTML = visible
    .map((p) => {
      const copy = p[currentLang];
      const androidMarkup = p.googlePlay
        ? `<a class="store-btn" href="${p.googlePlay}" target="_blank" rel="noopener">${PLAY_ICON}<span class="store-text"><small>${t.forAndroid}</small>${t.googlePlay}</span></a>`
        : `<span class="store-soon">${PLAY_ICON}<span>${t.androidSoon}</span></span>`;

      const shotsHtml = p.screenshots
        .map(
          (src, idx) =>
            `<button class="shot-btn" type="button" data-project="${p.id}" data-index="${idx}" aria-label="${p.name} ${idx + 1}">
              <img src="${siteUrl(src)}" alt="${p.name} screenshot ${idx + 1}" loading="lazy">
            </button>`
        )
        .join("");

      return `
        <article class="project-card" id="${p.id}">
          <div class="project-head">
            <div class="project-identity">
              <img class="app-icon" src="${siteUrl(p.icon)}" alt="${p.name} icon" width="74" height="74">
              <div class="project-title-wrap">
                <h2>${p.name}</h2>
                <div class="project-meta">
                  <span class="badge badge-accent">${copy.genre}</span>
                  <span class="badge">${t.free}</span>
                </div>
              </div>
            </div>
            <div class="store-actions">
              <a class="store-btn store-btn-primary" href="${p.appStore}" target="_blank" rel="noopener">${APPLE_ICON}<span class="store-text"><small>${t.forIos}</small>${t.appStore}</span></a>
              ${androidMarkup}
              ${p.webPlay ? `<a class="store-btn store-btn-web" href="${siteUrl(p.webPlay)}">${PLAY_WEB_ICON}<span class="store-text"><small>${t.playWebSub}</small>${t.playWeb}</span></a>` : ""}
            </div>
          </div>

          <p class="project-tagline">${copy.tagline}</p>
          <p class="project-desc">${copy.description}</p>

          <ul class="highlights">
            ${copy.highlights.map((item) => `<li>${item}</li>`).join("")}
          </ul>

          <div class="gallery-wrap">
            <div class="gallery gallery-${p.orientation}">
              ${shotsHtml}
            </div>
          </div>

          <div class="project-foot">
            <span>${copy.note} · ${t.zoomHint}</span>
            <a class="privacy-link" href="${p.privacy}" target="_blank" rel="noopener">${t.privacy} &rarr;</a>
          </div>
        </article>
      `;
    })
    .join("");
}

function openLightbox(projectId, index) {
  const proj = PROJECTS.find((p) => p.id === projectId);
  if (!proj) return;
  lbImages = proj.screenshots;
  lbIndex = index;
  lbTitle = proj.name;
  updateLightbox();
  const lb = document.getElementById("lightbox");
  lb.hidden = false;
  document.body.style.overflow = "hidden";
}

function updateLightbox() {
  const img = document.getElementById("lbImg");
  const cap = document.getElementById("lbCaption");
  img.src = siteUrl(lbImages[lbIndex]);
  img.alt = `${lbTitle} ${lbIndex + 1}`;
  cap.textContent = `${lbTitle} · ${lbIndex + 1} / ${lbImages.length}`;
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  lb.hidden = true;
  document.body.style.overflow = "";
}

function stepLightbox(delta) {
  if (!lbImages.length) return;
  lbIndex = (lbIndex + delta + lbImages.length) % lbImages.length;
  updateLightbox();
}

// Event listeners
document.querySelectorAll("[data-theme-set]").forEach((btn) => {
  btn.addEventListener("click", () => setTheme(btn.dataset.themeSet));
});

document.querySelectorAll("[data-lang-set]").forEach((btn) => {
  btn.addEventListener("click", () => setLang(btn.dataset.langSet));
});

document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((b) => {
      const active = b.dataset.filter === currentFilter;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderProjects();
  });
});

document.getElementById("projects").addEventListener("click", (e) => {
  const shotBtn = e.target.closest(".shot-btn");
  if (!shotBtn) return;
  openLightbox(shotBtn.dataset.project, Number(shotBtn.dataset.index));
});

document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));

document.getElementById("lightbox").addEventListener("click", (e) => {
  if (e.target.id === "lightbox") closeLightbox();
});

document.addEventListener("keydown", (e) => {
  const lb = document.getElementById("lightbox");
  if (lb.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

// Init
setTheme(currentTheme);
setLang(currentLang, false);

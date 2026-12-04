const STORAGE_KEY = "kasa_encrypted_vault_v1";
const THEME_KEY = "kasa_theme_v1";
const AUTO_LOCK_MS = 5 * 60 * 1000; // 5 minutes inactivity auto-lock

const CATEGORIES = ["Tümü", "★ Favoriler", "Mail", "Banka", "Oyun", "Sosyal", "İş", "Genel"];

let vaultData = null; // { entries: [...] } — ONLY in memory while unlocked
let activeKey = null;
let activeSaltB64 = null;
let activeIterations = 310000;

let activeCategory = "Tümü";
let searchQuery = "";
let revealedIds = new Set();
let idleTimer = null;
let toastTimer = null;

// Import state
let pendingImportBlob = null;
let pendingImportMode = "merge"; // "merge" | "replace" | "setup"

// DOM refs
const authView = document.getElementById("authView");
const vaultView = document.getElementById("vaultView");
const setupForm = document.getElementById("setupForm");
const unlockForm = document.getElementById("unlockForm");
const authSubtitle = document.getElementById("authSubtitle");
const setupError = document.getElementById("setupError");
const unlockError = document.getElementById("unlockError");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const accountsList = document.getElementById("accountsList");
const emptyState = document.getElementById("emptyState");
const emptyTitle = document.getElementById("emptyTitle");
const emptyDesc = document.getElementById("emptyDesc");
const countBadge = document.getElementById("countBadge");
const categoryBar = document.getElementById("categoryBar");
const toastEl = document.getElementById("toast");

// === Helpers ===
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2200);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getStoredVault() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function persistVault() {
  if (!vaultData || !activeKey || !activeSaltB64) return;
  const blob = await window.KasaCrypto.encryptVaultWithKey(
    vaultData,
    activeKey,
    activeSaltB64,
    activeIterations
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blob));
}

function resetIdleTimer() {
  clearTimeout(idleTimer);
  if (!vaultData) return;
  idleTimer = setTimeout(() => {
    lockVault("5 dakika işlem yapılmadığı için kasa kilitlendi.");
  }, AUTO_LOCK_MS);
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "paper" ? "#f4f1ea" : "#11151b");
  const btn = document.getElementById("themeBtn");
  if (btn) btn.textContent = theme === "paper" ? "🌙 Koyu" : "☀ Açık";
}

function openModal(id) {
  document.getElementById(id).hidden = false;
}

function closeModal(id) {
  document.getElementById(id).hidden = true;
}

async function copyText(text, label) {
  if (!text) {
    showToast(`${label} boş.`);
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast(`✓ ${label} kopyalandı`);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast(`✓ ${label} kopyalandı`);
  }
}

// === Auth / Lock Flow ===
function showAuthScreen() {
  vaultView.hidden = true;
  authView.hidden = false;
  setupError.hidden = true;
  unlockError.hidden = true;

  const existing = getStoredVault();
  if (existing) {
    setupForm.hidden = true;
    unlockForm.hidden = false;
    authSubtitle.textContent = "Kasayı açmak için ana şifreni yaz.";
    document.getElementById("unlockPass").value = "";
    setTimeout(() => document.getElementById("unlockPass").focus(), 40);
  } else {
    unlockForm.hidden = true;
    setupForm.hidden = false;
    authSubtitle.textContent = "Tamamen çevrimdışı, AES-256 şifreli kişisel kasan.";
    document.getElementById("setupPass").value = "";
    document.getElementById("setupPass2").value = "";
    setTimeout(() => document.getElementById("setupPass").focus(), 40);
  }
}

function showVaultScreen() {
  authView.hidden = true;
  vaultView.hidden = false;
  revealedIds.clear();
  renderCategories();
  renderAccounts();
  resetIdleTimer();
  if (window.innerWidth > 700) {
    setTimeout(() => searchInput.focus(), 40);
  }
}

function lockVault(reason) {
  vaultData = null;
  activeKey = null;
  activeSaltB64 = null;
  revealedIds.clear();
  clearTimeout(idleTimer);
  closeModal("entryModal");
  closeModal("syncModal");
  closeModal("pasteImportModal");
  closeModal("importPassModal");
  showAuthScreen();
  if (reason) showToast(reason);
}

setupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  setupError.hidden = true;
  const p1 = document.getElementById("setupPass").value;
  const p2 = document.getElementById("setupPass2").value;
  if (p1.length < 4) {
    setupError.textContent = "Ana şifre en az 4 karakter olmalı.";
    setupError.hidden = false;
    return;
  }
  if (p1 !== p2) {
    setupError.textContent = "İki şifre birbiriyle eşleşmiyor.";
    setupError.hidden = false;
    return;
  }

  const initialData = { entries: [] };
  const res = await window.KasaCrypto.createEncryptedVault(initialData, p1);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(res.blob));
  vaultData = initialData;
  activeKey = res.key;
  activeSaltB64 = res.saltB64;
  activeIterations = res.iterations;
  showVaultScreen();
  showToast("Kasa oluşturuldu!");
});

unlockForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  unlockError.hidden = true;
  const pass = document.getElementById("unlockPass").value;
  const blob = getStoredVault();
  if (!blob) {
    showAuthScreen();
    return;
  }
  try {
    const res = await window.KasaCrypto.unlockEncryptedVault(blob, pass);
    vaultData = res.data && Array.isArray(res.data.entries) ? res.data : { entries: [] };
    activeKey = res.key;
    activeSaltB64 = res.saltB64;
    activeIterations = res.iterations;
    document.getElementById("unlockPass").value = "";
    showVaultScreen();
  } catch {
    unlockError.textContent = "Ana şifre yanlış. Tekrar dene.";
    unlockError.hidden = false;
    document.getElementById("unlockPass").select();
  }
});

// === Render Categories & Accounts ===
function renderCategories() {
  categoryBar.innerHTML = CATEGORIES.map(
    (cat) =>
      `<button type="button" class="cat-pill ${cat === activeCategory ? "active" : ""}" data-cat="${cat}" role="tab" aria-selected="${cat === activeCategory}">${cat}</button>`
  ).join("");
}

function getFilteredEntries() {
  if (!vaultData) return [];
  const q = searchQuery.trim().toLocaleLowerCase("tr");
  return vaultData.entries
    .filter((item) => {
      if (activeCategory === "★ Favoriler" && !item.fav) return false;
      if (activeCategory !== "Tümü" && activeCategory !== "★ Favoriler" && (item.category || "Genel") !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const hay = `${item.title || ""} ${item.username || ""} ${item.note || ""} ${item.category || ""}`.toLocaleLowerCase("tr");
      return hay.includes(q);
    })
    .sort((a, b) => {
      if (Boolean(b.fav) !== Boolean(a.fav)) return b.fav ? 1 : -1;
      return (a.title || "").localeCompare(b.title || "", "tr");
    });
}

function renderAccounts() {
  if (!vaultData) return;
  countBadge.textContent = String(vaultData.entries.length);
  const items = getFilteredEntries();

  if (items.length === 0) {
    accountsList.innerHTML = "";
    emptyState.hidden = false;
    if (vaultData.entries.length === 0) {
      emptyTitle.textContent = "Henüz kayıtlı hesap yok";
      emptyDesc.innerHTML = "İlk hesabını eklemek için yukarıdaki <strong>+ Yeni Hesap</strong> butonuna dokun.";
    } else {
      emptyTitle.textContent = "Eşleşen hesap bulunamadı";
      emptyDesc.textContent = "Arama kelimesini veya seçili kategoriyi değiştir.";
    }
    return;
  }

  emptyState.hidden = true;
  accountsList.innerHTML = items
    .map((item) => {
      const initial = (item.title || "?").trim().slice(0, 2);
      const isShown = revealedIds.has(item.id);
      const cat = item.category || "Genel";
      return `
        <article class="account-card" data-id="${escapeHtml(item.id)}">
          <div class="account-top">
            <div class="account-left">
              <div class="avatar" aria-hidden="true">${escapeHtml(initial)}</div>
              <div class="account-info">
                <div class="account-title-row">
                  <h3 class="account-title">${escapeHtml(item.title)}</h3>
                  <span class="cat-tag">${escapeHtml(cat)}</span>
                  <button type="button" class="star-btn ${item.fav ? "is-fav" : ""}" data-action="fav" title="Favori">${item.fav ? "★" : "☆"}</button>
                </div>
                <div class="account-user">${escapeHtml(item.username || "Kullanıcı adı yok")}</div>
              </div>
            </div>
            <div class="account-actions">
              ${item.username ? `<button type="button" class="btn copy-btn btn-ghost" data-action="copy-user">Kullanıcı Adı</button>` : ""}
              <button type="button" class="btn copy-btn copy-pass" data-action="copy-pass">Şifre Kopyala</button>
              <button type="button" class="icon-btn" data-action="reveal" title="${isShown ? "Gizle" : "Şifreyi göster"}">${isShown ? "🙈" : "👁"}</button>
              <button type="button" class="icon-btn" data-action="edit" title="Düzenle">✎</button>
            </div>
          </div>
          ${
            isShown
              ? `<div class="reveal-box"><span>${escapeHtml(item.password)}</span><button type="button" class="btn btn-sm btn-ghost" data-action="copy-pass">Kopyala</button></div>`
              : ""
          }
          ${item.note ? `<div class="account-note">${escapeHtml(item.note)}</div>` : ""}
        </article>
      `;
    })
    .join("");
}

// === Add / Edit / Delete ===
function openEntryModal(entry = null) {
  document.getElementById("entryModalTitle").textContent = entry ? "Hesabı Düzenle" : "Yeni Hesap";
  document.getElementById("entryId").value = entry ? entry.id : "";
  document.getElementById("entryTitle").value = entry ? entry.title : "";
  document.getElementById("entryUser").value = entry ? entry.username || "" : "";
  document.getElementById("entryPass").value = entry ? entry.password || "" : "";
  document.getElementById("entryPass").type = "password";
  document.getElementById("entryCat").value = entry ? entry.category || "Genel" : "Genel";
  document.getElementById("entryFav").checked = entry ? Boolean(entry.fav) : false;
  document.getElementById("entryNote").value = entry ? entry.note || "" : "";
  document.getElementById("deleteEntryBtn").hidden = !entry;
  openModal("entryModal");
  setTimeout(() => document.getElementById("entryTitle").focus(), 40);
}

document.getElementById("entryForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("entryId").value;
  const now = Date.now();
  const payload = {
    id: id || (crypto.randomUUID ? crypto.randomUUID() : `k_${now}_${Math.random().toString(16).slice(2)}`),
    title: document.getElementById("entryTitle").value.trim(),
    username: document.getElementById("entryUser").value.trim(),
    password: document.getElementById("entryPass").value,
    category: document.getElementById("entryCat").value,
    fav: document.getElementById("entryFav").checked,
    note: document.getElementById("entryNote").value.trim(),
    updatedAt: now
  };

  if (!payload.title || !payload.password) return;

  const idx = vaultData.entries.findIndex((x) => x.id === payload.id);
  if (idx >= 0) {
    vaultData.entries[idx] = payload;
  } else {
    vaultData.entries.push(payload);
  }
  await persistVault();
  closeModal("entryModal");
  renderAccounts();
  showToast(idx >= 0 ? "✓ Hesap güncellendi" : "✓ Hesap kaydedildi");
});

document.getElementById("deleteEntryBtn").addEventListener("click", async () => {
  const id = document.getElementById("entryId").value;
  if (!id) return;
  const item = vaultData.entries.find((x) => x.id === id);
  if (!confirm(`"${item ? item.title : "Bu hesap"}" silinsin mi?`)) return;
  vaultData.entries = vaultData.entries.filter((x) => x.id !== id);
  revealedIds.delete(id);
  await persistVault();
  closeModal("entryModal");
  renderAccounts();
  showToast("Hesap silindi");
});

document.getElementById("genPassBtn").addEventListener("click", () => {
  const passInput = document.getElementById("entryPass");
  passInput.value = window.KasaCrypto.generateStrongPassword(16);
  passInput.type = "text";
  showToast("Güçlü şifre üretildi");
});

// === Account Card Actions ===
accountsList.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const card = btn.closest(".account-card");
  if (!card) return;
  const item = vaultData.entries.find((x) => x.id === card.dataset.id);
  if (!item) return;

  const action = btn.dataset.action;
  if (action === "copy-user") {
    await copyText(item.username, "Kullanıcı adı");
  } else if (action === "copy-pass") {
    await copyText(item.password, "Şifre");
  } else if (action === "reveal") {
    if (revealedIds.has(item.id)) revealedIds.delete(item.id);
    else revealedIds.add(item.id);
    renderAccounts();
  } else if (action === "edit") {
    openEntryModal(item);
  } else if (action === "fav") {
    item.fav = !item.fav;
    item.updatedAt = Date.now();
    await persistVault();
    renderAccounts();
  }
});

// === Export & Import (.kasa.json / .kasa / .bin / Paste) ===
function readFileAsTextSafe(file) {
  return new Promise((resolve, reject) => {
    if (typeof FileReader !== "undefined") {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(reader.error || new Error("READ_ERR"));
      reader.readAsText(file, "utf-8");
      return;
    }
    file.text().then(resolve, reject);
  });
}

function parseVaultBlob(rawText) {
  const cleaned = String(rawText || "").replace(/^\uFEFF/, "").trim();
  const parsed = JSON.parse(cleaned);
  if (!parsed || parsed.app !== "kasa-vault" || !parsed.ct || !parsed.salt || !parsed.iv) {
    throw new Error("NOT_KASA_VAULT");
  }
  return parsed;
}

function openImportPasswordPrompt(parsedBlob) {
  pendingImportBlob = parsedBlob;
  document.getElementById("importPassInput").value = "";
  document.getElementById("importPassError").hidden = true;
  closeModal("syncModal");
  closeModal("pasteImportModal");
  openModal("importPassModal");
  setTimeout(() => document.getElementById("importPassInput").focus(), 40);
}

document.getElementById("exportBtn").addEventListener("click", async () => {
  await persistVault();
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  const blob = new Blob([raw], { type: "application/json;charset=utf-8" });
  const dateStr = new Date().toISOString().slice(0, 10);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `kasa-yedek-${dateStr}.kasa.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("✓ Şifreli yedek (.kasa.json) indirildi");
});

document.getElementById("copyBackupBtn").addEventListener("click", async () => {
  await persistVault();
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  await copyText(raw, "Şifreli yedek metni");
});

function triggerImport(mode) {
  pendingImportMode = mode;
  const fi = document.getElementById("importFileInput");
  fi.value = "";
  fi.click();
}

function triggerPasteImport(mode) {
  pendingImportMode = mode;
  document.getElementById("pasteBackupInput").value = "";
  document.getElementById("pasteImportError").hidden = true;
  closeModal("syncModal");
  openModal("pasteImportModal");
  setTimeout(() => document.getElementById("pasteBackupInput").focus(), 40);
}

document.getElementById("importMergeBtn").addEventListener("click", () => triggerImport("merge"));
document.getElementById("importReplaceBtn").addEventListener("click", () => triggerImport("replace"));
document.getElementById("setupRestoreBtn").addEventListener("click", () => triggerImport("setup"));
document.getElementById("pasteMergeBtn").addEventListener("click", () => triggerPasteImport("merge"));
document.getElementById("setupPasteBtn").addEventListener("click", () => triggerPasteImport("setup"));

document.getElementById("importFileInput").addEventListener("change", async (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  try {
    const text = await readFileAsTextSafe(file);
    const parsed = parseVaultBlob(text);
    openImportPasswordPrompt(parsed);
  } catch (err) {
    if (err && err.message === "NOT_KASA_VAULT") {
      showToast("Bu dosya geçerli bir Kasa yedeği değil.");
    } else {
      showToast("Dosya okunamadı — 'Şifreli Metni Kopyala/Yapıştır' yöntemini deneyebilirsin.");
    }
  }
});

document.getElementById("pasteImportForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const errEl = document.getElementById("pasteImportError");
  errEl.hidden = true;
  const raw = document.getElementById("pasteBackupInput").value;
  try {
    const parsed = parseVaultBlob(raw);
    openImportPasswordPrompt(parsed);
  } catch {
    errEl.textContent = "Geçerli bir şifreli Kasa metni değil. Tüm metni eksiksiz yapıştırdığından emin ol.";
    errEl.hidden = false;
  }
});

document.getElementById("importPassForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("importPassError");
  errEl.hidden = true;
  const pass = document.getElementById("importPassInput").value;
  if (!pendingImportBlob) return;

  try {
    const res = await window.KasaCrypto.unlockEncryptedVault(pendingImportBlob, pass);
    const incoming = Array.isArray(res.data.entries) ? res.data.entries : [];

    if (pendingImportMode === "setup") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pendingImportBlob));
      vaultData = { entries: incoming };
      activeKey = res.key;
      activeSaltB64 = res.saltB64;
      activeIterations = res.iterations;
      pendingImportBlob = null;
      closeModal("importPassModal");
      showVaultScreen();
      showToast(`✓ Yedek yüklendi (${incoming.length} hesap)`);
      return;
    }

    if (pendingImportMode === "replace") {
      vaultData.entries = incoming;
    } else {
      // Smart merge by id (keep newer updatedAt)
      const map = new Map(vaultData.entries.map((item) => [item.id, item]));
      let added = 0;
      let updated = 0;
      for (const inc of incoming) {
        const cur = map.get(inc.id);
        if (!cur) {
          map.set(inc.id, inc);
          added++;
        } else if ((inc.updatedAt || 0) > (cur.updatedAt || 0)) {
          map.set(inc.id, inc);
          updated++;
        }
      }
      vaultData.entries = Array.from(map.values());
      showToast(`✓ Birleştirildi (+${added} yeni, ${updated} güncel)`);
    }

    await persistVault();
    pendingImportBlob = null;
    closeModal("importPassModal");
    renderAccounts();
    if (pendingImportMode === "replace") {
      showToast(`✓ Kasa değiştirildi (${incoming.length} hesap)`);
    }
  } catch {
    errEl.textContent = "Bu .kasa dosyasının şifresi yanlış.";
    errEl.hidden = false;
  }
});

// === Change Master Password ===
document.getElementById("changePassForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("changePassError");
  errEl.hidden = true;
  const p1 = document.getElementById("newMasterPass").value;
  const p2 = document.getElementById("newMasterPass2").value;
  if (p1.length < 4) {
    errEl.textContent = "Yeni şifre en az 4 karakter olmalı.";
    errEl.hidden = false;
    return;
  }
  if (p1 !== p2) {
    errEl.textContent = "Şifreler eşleşmiyor.";
    errEl.hidden = false;
    return;
  }
  const res = await window.KasaCrypto.createEncryptedVault(vaultData, p1);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(res.blob));
  activeKey = res.key;
  activeSaltB64 = res.saltB64;
  activeIterations = res.iterations;
  document.getElementById("newMasterPass").value = "";
  document.getElementById("newMasterPass2").value = "";
  closeModal("syncModal");
  showToast("✓ Ana şifre güncellendi");
});

// === Global UI Events ===
searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  clearSearchBtn.hidden = !searchQuery;
  renderAccounts();
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  clearSearchBtn.hidden = true;
  renderAccounts();
  searchInput.focus();
});

categoryBar.addEventListener("click", (e) => {
  const pill = e.target.closest("[data-cat]");
  if (!pill) return;
  activeCategory = pill.dataset.cat;
  renderCategories();
  renderAccounts();
});

document.getElementById("addBtn").addEventListener("click", () => openEntryModal(null));
document.getElementById("syncBtn").addEventListener("click", () => openModal("syncModal"));
document.getElementById("lockBtn").addEventListener("click", () => lockVault("Kasa kilitlendi"));
document.getElementById("themeBtn").addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || "slate";
  setTheme(cur === "slate" ? "paper" : "slate");
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
});

document.querySelectorAll(".modal").forEach((m) => {
  m.addEventListener("click", (e) => {
    if (e.target === m) m.hidden = true;
  });
});

document.querySelectorAll(".toggle-vis").forEach((btn) => {
  btn.addEventListener("click", () => {
    const inp = document.getElementById(btn.dataset.target);
    if (!inp) return;
    inp.type = inp.type === "password" ? "text" : "password";
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal").forEach((m) => (m.hidden = true));
  }
  if (e.key === "/" && !vaultView.hidden && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
    e.preventDefault();
    searchInput.focus();
  }
});

["click", "keydown", "touchstart"].forEach((ev) => {
  document.addEventListener(ev, resetIdleTimer, { passive: true });
});

// Register offline Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

// Init
setTheme(localStorage.getItem(THEME_KEY) || "slate");
showAuthScreen();

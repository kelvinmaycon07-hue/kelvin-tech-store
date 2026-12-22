const WHATSAPP_NUMBER = "5593999999999"; // Troque pelo seu DDI+DDD+Número
const PIX_KEY = "sua-chave-pix-aqui";
const DELIVERY_FEE = 15;
const THEME_KEY = "kelvin_tech_theme";

const ART = {
  gpu: `<svg viewBox="0 0 240 120" fill="none"><rect x="18" y="28" width="204" height="68" rx="10" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/><circle cx="72" cy="62" r="22" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><circle cx="72" cy="62" r="7" fill="#38bdf8"/><circle cx="132" cy="62" r="22" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><circle cx="132" cy="62" r="7" fill="#38bdf8"/><rect x="168" y="42" width="38" height="12" rx="3" fill="#22c55e" opacity="0.8"/><rect x="168" y="64" width="38" height="10" rx="3" fill="#475569"/></svg>`,
  ssd: `<svg viewBox="0 0 240 120" fill="none"><rect x="34" y="42" width="172" height="36" rx="6" fill="#111827" stroke="#22c55e" stroke-width="2"/><rect x="46" y="51" width="34" height="18" rx="2" fill="#1f2937"/><rect x="88" y="51" width="34" height="18" rx="2" fill="#1f2937"/><rect x="130" y="51" width="34" height="18" rx="2" fill="#1f2937"/><circle cx="194" cy="60" r="5" fill="#eab308"/></svg>`,
  ram: `<svg viewBox="0 0 240 120" fill="none"><rect x="24" y="38" width="192" height="42" rx="5" fill="#0f172a" stroke="#a855f7" stroke-width="2"/><rect x="36" y="46" width="168" height="8" rx="2" fill="#c084fc" opacity="0.85"/><rect x="42" y="62" width="22" height="12" fill="#334155"/><rect x="74" y="62" width="22" height="12" fill="#334155"/><rect x="106" y="62" width="22" height="12" fill="#334155"/><rect x="138" y="62" width="22" height="12" fill="#334155"/><rect x="170" y="62" width="22" height="12" fill="#334155"/></svg>`,
  psu: `<svg viewBox="0 0 240 120" fill="none"><rect x="52" y="20" width="136" height="82" rx="10" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><circle cx="120" cy="61" r="28" fill="#0b1120" stroke="#22c55e" stroke-width="2"/><path d="M120 38v46M97 61h46" stroke="#475569" stroke-width="3"/></svg>`,
  keyboard: `<svg viewBox="0 0 240 120" fill="none"><rect x="22" y="36" width="196" height="52" rx="8" fill="#111827" stroke="#38bdf8" stroke-width="2"/><rect x="34" y="48" width="172" height="10" rx="2" fill="#1f2937"/><rect x="34" y="65" width="120" height="12" rx="2" fill="#334155"/><rect x="162" y="65" width="44" height="12" rx="2" fill="#22c55e" opacity="0.7"/></svg>`,
  mouse: `<svg viewBox="0 0 240 120" fill="none"><rect x="86" y="20" width="68" height="82" rx="34" fill="#111827" stroke="#a855f7" stroke-width="2"/><line x1="120" y1="22" x2="120" y2="56" stroke="#64748b" stroke-width="2"/><rect x="116" y="34" width="8" height="16" rx="4" fill="#22c55e"/></svg>`,
  headset: `<svg viewBox="0 0 240 120" fill="none"><path d="M56 76V62a64 64 0 0 1 128 0v14" stroke="#60a5fa" stroke-width="6" stroke-linecap="round"/><rect x="44" y="64" width="24" height="34" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><rect x="172" y="64" width="24" height="34" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/></svg>`,
  monitor: `<svg viewBox="0 0 240 120" fill="none"><rect x="38" y="18" width="164" height="72" rx="7" fill="#0f172a" stroke="#22c55e" stroke-width="2"/><path d="M104 98h32M120 90v8" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/></svg>`,
  service: `<svg viewBox="0 0 240 120" fill="none"><rect x="45" y="24" width="150" height="74" rx="12" fill="#111827" stroke="#3b82f6" stroke-width="2"/><path d="M84 61h72M120 40v44" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/></svg>`,
  cpu: `<svg viewBox="0 0 240 120" fill="none"><rect x="74" y="24" width="92" height="72" rx="8" fill="#111827" stroke="#38bdf8" stroke-width="2"/><rect x="94" y="44" width="52" height="32" rx="4" fill="#1e293b" stroke="#22c55e" stroke-width="2"/></svg>`,
  mobo: `<svg viewBox="0 0 240 120" fill="none"><rect x="56" y="18" width="128" height="84" rx="8" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/><rect x="74" y="34" width="38" height="24" rx="3" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/><rect x="122" y="34" width="44" height="52" rx="3" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/><rect x="74" y="68" width="38" height="18" rx="3" fill="#111827" stroke="#22c55e" stroke-width="1.5"/></svg>`
};

const products = [
  { id: 1, cat: "GPU", condition: "Seminovo", art: "gpu", photo: "img/gpu.jpg", name: "RTX 5060Ti 8GB MSI Ventus x2", price: 3500, desc: "Placa testada em FurMark e jogos, temperaturas estáveis e caixa original.", specs: "Garantia de bancada • Teste de vídeo na entrega" },
  { id: 2, cat: "Armazenamento", condition: "Novo", art: "ssd", photo: "img/ssd-adata-legend-710-512gb.webp", name: "NVMe M.2 512GB ADATA Legend 710", price: 400, desc: "Alta velocidade de leitura para sistema operacional e carregamento rápido.", specs: "PCIe Gen3 x4 NVMe • Ideal para upgrades" },
  { id: 3, cat: "Memória", condition: "Seminovo", art: "ram", photo: "img/ram-corsair-vengeance-ddr5-branca.webp", name: "Kit 32GB DDR5 Corsair Vengeance Branca", price: 3500, desc: "Validado em teste de estabilidade, dual-channel pronto para uso.", specs: "Compatibilidade conferida antes da venda" },
  { id: 4, cat: "Fontes", condition: "Novo", art: "psu", photo: "img/fonte-msi-mag.webp", name: "Fonte Full Modular 80 Plus Gold MSI MAG", price: 600, desc: "Cabeamento revisado, proteção contra surtos e teste de carga.", specs: "Consulte disponibilidade de potência" },
  { id: 5, cat: "Periféricos", condition: "Novo", art: "keyboard", photo: "img/teclado.jpg", name: "Teclado Mecânico Compacto", price: 230, desc: "Resposta rápida, iluminação limpa para setup e digitação.", specs: "Layout ABNT/ANSI • Testado antes do envio" },
  { id: 6, cat: "Periféricos", condition: "Testado", art: "mouse", photo: "img/rato.jpg", name: "Mouse Gamer Sem Fio", price: 175, desc: "Sensor preciso e peso equilibrado para FPS e uso diário.", specs: "DPI ajustável • Bateria revisada" },
  { id: 7, cat: "Periféricos", condition: "Novo", art: "headset", photo: "img/headset.jpg", name: "Headset Surround Sem Fio Tri Mod", price: 350, desc: "Conforto prolongado, áudio limpo e microfone nítido.", specs: "Compatível com PC e consoles" },
  { id: 8, cat: "Periféricos", condition: "Seminovo", art: "monitor", photo: "img/monitor.jpg", name: "Monitor Alta Taxa (260Hz)", price: 980, desc: "Sem dead pixels relevantes, testado em HDMI e DisplayPort.", specs: "Retirada ou entrega combinada em Santarém" },
  { id: 9, cat: "Serviços", condition: "Serviço", art: "service", photo: "img/manutencao.jpg", name: "Preventiva + Pasta Térmica", price: 120, desc: "Remoção de poeira, troca de pasta térmica e diagnóstico geral do PC.", specs: "Inclui relatório de temperaturas" },
  { id: 10, cat: "CPU/PROCESSADOR", condition: "Testado", art: "cpu", photo: "img/cpu-ryzen-7-7800x3d.avif", name: "Ryzen 7 7800X3D", price: 1900, desc: "Processador testado na bancada, ideal para setups gamer de alta performance.", specs: "Consulte disponibilidade e condições" },
  { id: 11, cat: "Armazenamento", condition: "Novo", art: "ssd", photo: "img/ssd-kingston-sata.avif", name: "SSD 480GB KINGSTON", price: 400, desc: "Alta velocidade de leitura para sistema operacional e armazenamento extra.", specs: "SATA III • Testado na bancada" },
  { id: 12, cat: "Placas-Mãe", condition: "Novo", art: "mobo", photo: "img/placa-mae-b850m-aorus-elite-wifi6e-ice.jpg", name: "Gigabyte B850M AORUS ELITE WIFI6E ICE", price: 1500, desc: "Placa-mãe AM5 branca para DDR5, Wi-Fi e construção limpa.", specs: "Consulte disponibilidade e valor" }
];

const categories = ["Todos", ...new Set(products.map(p => p.cat))];
let activeCat = "Todos";
const cart = {};
let toastTimer;

const fmt = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function applyTheme(mode) {
  const isLight = mode === "light";
  document.body.classList.toggle("light", isLight);
  const sw = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  const label = document.getElementById("themeLabel");
  if (sw) sw.setAttribute("aria-checked", String(isLight));
  if (icon) icon.textContent = isLight ? "☀️" : "🌙";
  if (label) label.textContent = isLight ? "Claro" : "Escuro";
}

function toggleTheme() {
  const next = document.body.classList.contains("light") ? "dark" : "light";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

function handleImgError(img, artKey) {
  const wrap = document.createElement("div");
  wrap.className = "thumb-fallback";
  wrap.innerHTML = ART[artKey] || ART.service;
  img.replaceWith(wrap);
}

function renderThumb(p) {
  const fallback = ART[p.art] || ART.service;
  if (!p.photo) return `<div class="thumb-fallback">${fallback}</div>`;
  const safeAlt = escapeHtml(p.name);
  return `
    <img
      src="${escapeHtml(p.photo)}"
      alt="${safeAlt}"
      loading="lazy"
      onerror="handleImgError(this, '${escapeHtml(p.art)}')"
    />
  `;
}

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

function renderFilters() {
  const el = document.getElementById("filters");
  if (!el) return;
  el.innerHTML = categories.map(c =>
    `<button type="button" class="chip ${c === activeCat ? "active" : ""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
  ).join("");
  el.querySelectorAll(".chip").forEach(btn => {
    btn.addEventListener("click", () => setCat(btn.dataset.cat));
  });
}

function setCat(c) {
  activeCat = c;
  renderFilters();
  renderProducts();
}

function renderProducts() {
  const searchEl = document.getElementById("searchInput");
  const gridEl = document.getElementById("catalogGrid");
  if (!gridEl) return;

  const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
  const list = products.filter(p => {
    const matchCat = activeCat === "Todos" || p.cat === activeCat;
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  gridEl.innerHTML = list.length
    ? list.map(p => `
        <article class="card">
          <div class="thumb">
            <span class="condition">${escapeHtml(p.condition)}</span>${renderThumb(p)}
          </div>
          <div class="card-body">
            <span class="cat">${escapeHtml(p.cat)}</span>
            <h3 class="title">${escapeHtml(p.name)}</h3>
            <p class="desc">${escapeHtml(p.desc)}</p>
            <div class="price-row">
              <span class="price">${fmt(p.price)}</span>
              <span class="pix-note">à vista no Pix</span>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-ghost" onclick="openDetails(${p.id})">Detalhes</button>
              <button type="button" class="btn btn-blue" onclick="addItem(${p.id})">Adicionar</button>
            </div>
          </div>
        </article>
      `).join("")
    : `<p style="color:var(--muted)">Nenhum item encontrado.</p>`;
}

function openDetails(id) {
  const p = products.find(x => x.id === id);
  const box = document.getElementById("productModal");
  const backdrop = document.getElementById("productModalBackdrop");
  if (!p || !box || !backdrop) return;

  box.innerHTML = `
    <div class="thumb" style="border-radius:12px;border:1px solid var(--border)">${renderThumb(p)}</div>
    <span class="cat">${escapeHtml(p.cat)} • ${escapeHtml(p.condition)}</span>
    <h2>${escapeHtml(p.name)}</h2>
    <p class="desc">${escapeHtml(p.desc)}</p>
    <p style="font-size:0.86rem;color:var(--accent-2)">${escapeHtml(p.specs)}</p>
    <div class="price">${fmt(p.price)}</div>
    <div style="display:flex;gap:10px;margin-top:6px;">
      <button type="button" class="btn btn-ghost" style="flex:1" onclick="closeModal()">Fechar</button>
      <button type="button" class="btn btn-primary" style="flex:1" onclick="addItem(${p.id});closeModal()">Adicionar ao carrinho</button>
    </div>
  `;
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
}

function closeModal() {
  const backdrop = document.getElementById("productModalBackdrop");
  if (!backdrop) return;
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
}

function addItem(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  cart[id] = (cart[id] || 0) + 1;
  updateBadge();
  renderCart();
  showToast(`${p.name} adicionado`);
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id] += delta;
  if (cart[id] <= 0) delete cart[id];
  updateBadge();
  renderCart();
}

function updateBadge() {
  const totalQty = Object.values(cart).reduce((sum, q) => sum + q, 0);
  const badge = document.getElementById("cartCount");
  if (badge) badge.textContent = String(totalQty);
}

function openCart() {
  renderCart();
  const backdrop = document.getElementById("cartBackdrop");
  if (!backdrop) return;
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
}

function closeCart() {
  const backdrop = document.getElementById("cartBackdrop");
  if (!backdrop) return;
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
}

function backdropClose(event, id) {
  if (event.target.id === id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  }
}

function renderCart() {
  const listEl = document.getElementById("cartList");
  const ids = Object.keys(cart).map(Number);
  let subtotal = 0;

  if (listEl) {
    if (!ids.length) {
      listEl.innerHTML = `<p style="color:var(--muted);font-size:0.9rem;">Seu carrinho está vazio.</p>`;
    } else {
      listEl.innerHTML = ids.map(id => {
        const p = products.find(x => x.id === id);
        if (!p) return "";
        const qty = cart[id];
        subtotal += p.price * qty;
        return `
          <div class="cart-row">
            <div>
              <div style="font-weight:700;font-size:0.92rem;">${escapeHtml(p.name)}</div>
              <div style="color:var(--muted);font-size:0.8rem;">${fmt(p.price)} cada</div>
            </div>
            <div class="qty">
              <button type="button" onclick="changeQty(${id}, -1)">-</button>
              <span>${qty}</span>
              <button type="button" onclick="changeQty(${id}, 1)">+</button>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  const modeEl = document.getElementById("deliveryType");
  const mode = modeEl ? modeEl.value : "local";
  const shipping = ids.length && mode === "local" ? DELIVERY_FEE : 0;
  const total = subtotal + shipping;

  const subtotalEl = document.getElementById("subtotalText");
  const shippingEl = document.getElementById("shippingText");
  const totalEl = document.getElementById("totalText");

  if (subtotalEl) subtotalEl.textContent = fmt(subtotal);
  if (shippingEl) shippingEl.textContent = fmt(shipping);
  if (totalEl) totalEl.textContent = fmt(total);
}

function copyPix() {
  if (!PIX_KEY || PIX_KEY === "sua-chave-pix-aqui") {
    showToast("Configure sua chave Pix em PIX_KEY");
    return;
  }
  navigator.clipboard?.writeText(PIX_KEY).then(
    () => showToast("Chave Pix copiada!"),
    () => showToast(PIX_KEY)
  );
}

function checkoutWhatsApp() {
  const ids = Object.keys(cart).map(Number);
  if (!ids.length) {
    showToast("Adicione pelo menos 1 item");
    return;
  }

  const nameEl = document.getElementById("customerName");
  const modeEl = document.getElementById("deliveryType");
  const neighborhoodEl = document.getElementById("buyer-neighborhood");

  const name = (nameEl ? nameEl.value : "").trim() || "Cliente";
  const mode = modeEl ? modeEl.value : "local";
  const neighborhood = (neighborhoodEl ? neighborhoodEl.value : "").trim();

  let subtotal = 0;
  const lines = ids.map(id => {
    const p = products.find(x => x.id === id);
    if (!p) return "";
    const qty = cart[id];
    subtotal += p.price * qty;
    return `• ${qty}x ${p.name} (${fmt(p.price * qty)})`;
  }).filter(Boolean);

  const shipping = mode === "local" ? DELIVERY_FEE : 0;
  const total = subtotal + shipping;

  const msg = [
    "Olá Kelvin Tech Store! Gostaria de finalizar este pedido:",
    ...lines,
    `Entrega: ${mode === "local" ? `Moto-entrega Santarém (${fmt(shipping)})` : "Retirada combinada (R$ 0,00)"}`,
    neighborhood ? `Bairro/Obs: ${neighborhood}` : null,
    `Total: ${fmt(total)}`,
    `Nome: ${name}`
  ].filter(Boolean).join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function syncHeroWhatsApp() {
  const link = document.getElementById("hero-whatsapp");
  if (link) link.href = `https://wa.me/${WHATSAPP_NUMBER}`;
}

function bindEvents() {
  document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);
  document.getElementById("openCart")?.addEventListener("click", openCart);
  document.getElementById("closeCart")?.addEventListener("click", closeCart);
  document.getElementById("checkoutBtn")?.addEventListener("click", checkoutWhatsApp);
  document.getElementById("deliveryType")?.addEventListener("change", renderCart);
  document.getElementById("searchInput")?.addEventListener("input", renderProducts);

  document.getElementById("cartBackdrop")?.addEventListener("click", e => backdropClose(e, "cartBackdrop"));
  document.getElementById("productModalBackdrop")?.addEventListener("click", e => backdropClose(e, "productModalBackdrop"));
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(localStorage.getItem(THEME_KEY) || "dark");
  syncHeroWhatsApp();
  bindEvents();
  renderFilters();
  renderProducts();
  updateBadge();
  renderCart();
});
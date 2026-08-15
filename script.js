// ======================================
// KONFIGURASI WEBSITE
// ======================================
// GANTI DATA DI BAGIAN INI
const CONFIG = {
  salesName: "Mila",
  salesRole: "Mitsubishi Sales Consultant",
  whatsapp: "628xxxxxxxxxx", // format: kode negara tanpa "+", contoh 6281234567890
  instagram: "#",
  facebook: "#",
  maps: "#",
  city: "Tasikmalaya"
};

// ======================================
// WHATSAPP HELPER
// ======================================
function openWhatsApp(message) {
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

function defaultMessage() {
  return `Halo Kak ${CONFIG.salesName}, saya ingin konsultasi mengenai mobil Mitsubishi. Boleh dibantu?`;
}

function productMessage(productName) {
  return `Halo Kak ${CONFIG.salesName}, saya tertarik dengan Mitsubishi ${productName}. Boleh minta informasi harga dan promo terbaru?`;
}

function promoMessage() {
  return `Halo Kak ${CONFIG.salesName}, saya ingin menanyakan promo Mitsubishi bulan ini.`;
}

// ======================================
// PRODUCT DATA
// GANTI DATA DI BAGIAN INI
// ======================================
const products = [
  {
    name: "Xpander",
    category: "MPV • Family",
    price: "Rp xxx.xxx.xxx",
    image: "assets/images/xpander.webp",
    description: "MPV keluarga dengan kabin luas, desain modern, dan kenyamanan berkendara harian.",
    features: ["Kabin luas untuk 7 penumpang", "Desain dynamic shield", "Efisien untuk pemakaian harian", "Fitur keselamatan lengkap"]
  },
  {
    name: "Xpander Cross",
    category: "Crossover MPV",
    price: "Rp xxx.xxx.xxx",
    image: "assets/images/xpander.webp",
    description: "Perpaduan MPV dan SUV dengan tampilan tangguh serta ground clearance tinggi.",
    features: ["Ground clearance tinggi", "Body kit crossover", "Interior premium", "Cocok untuk berbagai medan"]
  },
  {
    name: "XFORCE",
    category: "Compact SUV",
    price: "Rp xxx.xxx.xxx",
    image: "assets/images/xforce.webp",
    description: "SUV kompak dengan teknologi terkini dan desain futuristik untuk gaya hidup urban.",
    features: ["Desain futuristik", "Fitur konektivitas modern", "Handling responsif", "Efisiensi bahan bakar baik"]
  },
  {
    name: "Pajero Sport",
    category: "SUV • Tangguh",
    price: "Rp xxx.xxx.xxx",
    image: "assets/images/pajero.webp",
    description: "SUV tangguh dengan performa mesin diesel dan kenyamanan berkendara jarak jauh.",
    features: ["Performa mesin diesel bertenaga", "Kenyamanan kabin premium", "Fitur off-road mumpuni", "Cocok untuk keluarga aktif"]
  },
  {
    name: "Triton",
    category: "Pick Up • Adventure",
    price: "Rp xxx.xxx.xxx",
    image: "assets/images/triton.webp",
    description: "Pick-up tangguh untuk kebutuhan bisnis maupun petualangan dengan daya angkut besar.",
    features: ["Daya angkut besar", "Mesin tangguh & bertenaga", "Cocok untuk medan berat", "Fleksibel untuk bisnis"]
  },
  {
    name: "L300",
    category: "Commercial • Niaga",
    price: "Rp xxx.xxx.xxx",
    image: "assets/images/hero-car.webp",
    description: "Kendaraan niaga andalan dengan daya angkut besar dan biaya operasional efisien.",
    features: ["Kapasitas angkut besar", "Perawatan mudah & terjangkau", "Suku cadang mudah didapat", "Andal untuk operasional bisnis"]
  }
];

// ======================================
// RENDER PRODUCT CARDS
// ======================================
const productGrid = document.getElementById("productGrid");

function renderProducts() {
  productGrid.innerHTML = products.map((p, index) => `
    <article class="product-card reveal" data-index="${index}">
      <div class="product-card__media">
        <img src="${p.image}" alt="Mitsubishi ${p.name}" loading="lazy" width="480" height="360">
      </div>
      <div class="product-card__body">
        <span class="product-card__category">${p.category}</span>
        <h3 class="product-card__name">${p.name}</h3>
        <p class="product-card__desc">${p.description}</p>
        <span class="product-card__price-label">Mulai dari</span>
        <div class="product-card__price">${p.price}</div>
        <div class="product-card__actions">
          <button class="btn btn--outline btn-detail" data-index="${index}">Lihat Detail</button>
          <button class="btn btn--primary btn-consult" data-index="${index}">Konsultasi</button>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".btn-detail").forEach(btn => {
    btn.addEventListener("click", () => openModal(products[btn.dataset.index]));
  });
  document.querySelectorAll(".btn-consult").forEach(btn => {
    btn.addEventListener("click", () => openWhatsApp(productMessage(products[btn.dataset.index].name)));
  });

  observeReveal();
}

// ======================================
// PRODUCT DETAIL MODAL
// ======================================
const modalOverlay = document.getElementById("modalOverlay");
const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDesc = document.getElementById("modalDesc");
const modalFeatures = document.getElementById("modalFeatures");
const modalWaBtn = document.getElementById("modalWaBtn");
const modalClose = document.getElementById("modalClose");

let lastFocusedElement = null;

function openModal(product) {
  modalImage.src = product.image;
  modalImage.alt = `Mitsubishi ${product.name}`;
  modalCategory.textContent = product.category;
  modalTitle.textContent = product.name;
  modalPrice.textContent = `Mulai dari ${product.price}`;
  modalDesc.textContent = product.description;
  modalFeatures.innerHTML = product.features.map(f => `<li>${f}</li>`).join("");
  modalWaBtn.onclick = () => openWhatsApp(productMessage(product.name));

  lastFocusedElement = document.activeElement;
  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalOverlay.classList.contains("active")) closeModal();
});

// ======================================
// NAVBAR: STICKY + SCROLL STATE
// ======================================
const navbar = document.getElementById("navbar");

function handleNavbarScroll() {
  if (window.scrollY > 24) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}
window.addEventListener("scroll", handleNavbarScroll, { passive: true });
handleNavbarScroll();

// ======================================
// MOBILE MENU
// ======================================
const burgerBtn = document.getElementById("burgerBtn");
const mobileMenu = document.getElementById("mobileMenu");

function toggleMobileMenu(forceClose) {
  const isActive = forceClose ? false : !mobileMenu.classList.contains("active");
  mobileMenu.classList.toggle("active", isActive);
  burgerBtn.classList.toggle("active", isActive);
  burgerBtn.setAttribute("aria-expanded", String(isActive));
  document.body.style.overflow = isActive ? "hidden" : "";
}

burgerBtn.addEventListener("click", () => toggleMobileMenu());
document.querySelectorAll(".mobile-menu__link").forEach(link => {
  link.addEventListener("click", () => toggleMobileMenu(true));
});

// ======================================
// ACTIVE NAV LINK ON SCROLL
// ======================================
const sections = document.querySelectorAll("main section[id], .hero[id]");
const navLinks = document.querySelectorAll(".navbar__link");

function updateActiveNav() {
  let current = "";
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}
window.addEventListener("scroll", updateActiveNav, { passive: true });

// ======================================
// FAQ ACCORDION
// ======================================
document.querySelectorAll(".faq__item").forEach(item => {
  const question = item.querySelector(".faq__question");
  question.addEventListener("click", () => {
    const isActive = item.classList.contains("active");
    document.querySelectorAll(".faq__item").forEach(i => {
      i.classList.remove("active");
      i.querySelector(".faq__question").setAttribute("aria-expanded", "false");
    });
    if (!isActive) {
      item.classList.add("active");
      question.setAttribute("aria-expanded", "true");
    }
  });
});

// ======================================
// CONSULTATION FORM
// ======================================
const consultForm = document.getElementById("consultForm");

function validateField(id, errId, message) {
  const field = document.getElementById(id);
  const errEl = document.getElementById(errId);
  if (!field.value.trim()) {
    errEl.textContent = message;
    return false;
  }
  errEl.textContent = "";
  return true;
}

consultForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const validName = validateField("cName", "errName", "Nama wajib diisi.");
  const validPhone = validateField("cPhone", "errPhone", "Nomor WhatsApp wajib diisi.");
  const validCar = validateField("cCar", "errCar", "Silakan pilih mobil yang diminati.");

  if (!validName || !validPhone || !validCar) return;

  const name = document.getElementById("cName").value.trim();
  const phone = document.getElementById("cPhone").value.trim();
  const car = document.getElementById("cCar").value;
  const budget = document.getElementById("cBudget").value.trim() || "-";
  const message = document.getElementById("cMessage").value.trim() || "-";

  const waMessage =
    `Halo Kak ${CONFIG.salesName}, saya ingin konsultasi mengenai Mitsubishi ${car}.\n\n` +
    `Nama: ${name}\n` +
    `No. WhatsApp: ${phone}\n` +
    `Budget: ${budget}\n` +
    `Pesan: ${message}`;

  openWhatsApp(waMessage);
  consultForm.reset();
});

// ======================================
// WHATSAPP BUTTON BINDINGS
// ======================================
const waButtonIds = [
  "navWaBtn", "mobileWaBtn", "heroWaBtn", "salesWaBtn",
  "promoWaBtn", "finalWaBtn", "footerWaBtn", "floatWaBtn"
];

waButtonIds.forEach(id => {
  const btn = document.getElementById(id);
  if (!btn) return;
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    if (id === "promoWaBtn") {
      openWhatsApp(promoMessage());
    } else {
      openWhatsApp(defaultMessage());
    }
  });
});

// ======================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ======================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (targetId.length <= 1) return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const offset = target.offsetTop - (window.innerWidth <= 900 ? 60 : 84);
    window.scrollTo({ top: offset, behavior: "smooth" });
  });
});

// ======================================
// SCROLL REVEAL (Intersection Observer)
// ======================================
let revealObserver;

function observeReveal() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
  }
  document.querySelectorAll(".reveal:not(.is-visible)").forEach(el => revealObserver.observe(el));
}

// ======================================
// INIT
// ======================================
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  observeReveal();
  updateActiveNav();
});
/**
 * Interaktivitas Slide Pengenalan Building Information Modeling (BIM)
 * Mengatur pilar konsep, filter disiplin 3D, mode terurai (exploded view),
 * pembacaan metadata BIM, tema warna, serta mode layar penuh.
 */

(function () {
  "use strict";

  const CONCEPTS = {
    parametric: {
      badge: "GEOMETRI CERDAS",
      html:
        "Setiap komponen (kolom, dinding, ducting) saling terhubung secara relasional. Perubahan dimensi pada <strong>satu tampak otomatis memperbarui</strong> denah, potongan, tampak, dan daftar volume secara instan."
    },
    information: {
      badge: "BASIS DATA OBJEK",
      html:
        "Huruf <strong>&ldquo;I&rdquo; pada BIM</strong> adalah inti utamanya: tiap elemen 3D menyimpan atribut mutu material, spesifikasi teknis, jadwal pemasangan (4D), estimasi biaya (5D), hingga garansi pemeliharaan (7D)."
    },
    cde: {
      badge: "ISO 19650 · CDE",
      html:
        "Seluruh disiplin bekerja dalam satu <strong>Common Data Environment (CDE)</strong> terpusat. Revisi model tersinkronisasi secara transparan sehingga miskomunikasi gambar kerja antar tim dapat dieliminasi."
    }
  };

  const LAYER_METADATA = {
    all: {
      object: "Model Federasi Terpadu (LOD 350)",
      quantity: "3 Disiplin · Sinkronisasi Real-Time",
      status: "0 Konflik (Clash-Free)"
    },
    arch: {
      object: "Curtain Wall Double Low-E · U-Val 1,6 W/m²K",
      quantity: "Luas 412,0 m² · Tahap Fasad Minggu 14",
      status: "Analisis Termal (6D) Optimal"
    },
    struct: {
      object: "Rangka Beton fc' 35 MPa & Core Geser",
      quantity: "Volume 186,4 m³ · Baja Tulangan 24,8 Ton",
      status: "QTO (5D) Terverifikasi Otomatis"
    },
    mep: {
      object: "Ducting HVAC Supply 800×450 mm & Riser",
      quantity: "Debit 4.200 CFM · Elevasi +3.450 mm",
      status: "Clearance +180 mm di Bawah Balok"
    }
  };

  // State
  let currentLayer = "all";
  let isExploded = false;

  // Elements
  const htmlRoot = document.documentElement;
  const slideEl = document.getElementById("bim-slide");

  const conceptTabs = document.querySelectorAll(".concept-tab");
  const conceptBadge = document.getElementById("concept-badge");
  const conceptDesc = document.getElementById("concept-description");

  const layerButtons = document.querySelectorAll(".layer-btn");
  const svgLayers = {
    arch: document.getElementById("svg-layer-arch"),
    mep: document.getElementById("svg-layer-mep"),
    struct: document.getElementById("svg-layer-struct")
  };

  const metaObject = document.getElementById("meta-object");
  const metaQuantity = document.getElementById("meta-quantity");
  const metaStatus = document.getElementById("meta-status");

  const benefitItems = document.querySelectorAll(".benefit-item");
  const btnExplode = document.getElementById("btn-explode-toggle");
  const explodeLabel = document.getElementById("explode-label");
  const btnTheme = document.getElementById("btn-theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const btnFullscreen = document.getElementById("btn-fullscreen");

  /**
   * Perbarui tampilan lapisan SVG & transformasi mode terurai (exploded axonometric)
   */
  function applyVisualState() {
    const offsets = isExploded
      ? { arch: -20, mep: -2, struct: 16 }
      : { arch: 0, mep: 0, struct: 0 };

    Object.entries(svgLayers).forEach(([key, groupEl]) => {
      if (!groupEl) return;
      const isSelected = currentLayer === "all" || currentLayer === key;
      groupEl.classList.toggle("is-dimmed", !isSelected);
      groupEl.classList.toggle("is-highlighted", isSelected);
      groupEl.style.transform = `translateY(${offsets[key]}px)`;
    });

    // Update toolbar button active states
    layerButtons.forEach((btn) => {
      const target = btn.getAttribute("data-layer");
      btn.classList.toggle("is-active", target === currentLayer);
    });

    // Update BIM Metadata Inspector
    const info = LAYER_METADATA[currentLayer] || LAYER_METADATA.all;
    metaObject.textContent = info.object;
    metaQuantity.textContent = info.quantity;
    metaStatus.textContent = info.status;

    // Update Explode Button State
    btnExplode.setAttribute("aria-pressed", String(isExploded));
    explodeLabel.textContent = isExploded ? "Satukan Lapisan" : "Urai Lapisan 3D";
  }

  /**
   * Pilih tab pilar konsep BIM
   */
  function selectConcept(conceptKey) {
    const data = CONCEPTS[conceptKey];
    if (!data) return;

    conceptTabs.forEach((tab) => {
      const active = tab.getAttribute("data-concept") === conceptKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    conceptBadge.textContent = data.badge;
    conceptDesc.innerHTML = data.html;
  }

  /**
   * Pilih filter disiplin pada model BIM
   */
  function selectLayer(layerKey) {
    if (!LAYER_METADATA[layerKey]) return;
    currentLayer = layerKey;
    applyVisualState();
  }

  /**
   * Toggle mode terurai (Exploded 3D View)
   */
  function toggleExplode() {
    isExploded = !isExploded;
    applyVisualState();
  }

  /**
   * Toggle tema Terang / Gelap
   */
  function toggleTheme() {
    const current = htmlRoot.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    htmlRoot.setAttribute("data-theme", next);
    themeLabel.textContent = next === "dark" ? "Mode Terang" : "Mode Gelap";
  }

  /**
   * Toggle mode presentasi layar penuh
   */
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      if (slideEl.requestFullscreen) {
        slideEl.requestFullscreen().catch(() => {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  // Event Listeners — Concept Tabs
  conceptTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectConcept(tab.getAttribute("data-concept"));
    });
  });

  // Event Listeners — Discipline Buttons
  layerButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectLayer(btn.getAttribute("data-layer"));
    });
  });

  // Event Listeners — Direct Click on SVG Discipline Groups
  Object.entries(svgLayers).forEach(([key, groupEl]) => {
    if (!groupEl) return;
    groupEl.addEventListener("click", () => {
      selectLayer(currentLayer === key ? "all" : key);
    });
  });

  // Event Listeners — Bottom 4 Benefit Columns
  benefitItems.forEach((item) => {
    const activate = () => {
      const targetLayer = item.getAttribute("data-target-layer") || "all";
      selectLayer(targetLayer);
    };
    item.addEventListener("click", activate);
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  // Event Listeners — Header Controls
  btnExplode.addEventListener("click", toggleExplode);
  btnTheme.addEventListener("click", toggleTheme);
  btnFullscreen.addEventListener("click", toggleFullscreen);

  // Keyboard Shortcuts for Smooth Live Presentation
  document.addEventListener("keydown", (e) => {
    if (e.target && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;

    const key = e.key.toLowerCase();
    if (key === "1") selectLayer("all");
    else if (key === "2") selectLayer("arch");
    else if (key === "3") selectLayer("struct");
    else if (key === "4") selectLayer("mep");
    else if (key === "e") toggleExplode();
    else if (key === "t") toggleTheme();
    else if (key === "f") toggleFullscreen();
  });

  // Initialize
  applyVisualState();
})();

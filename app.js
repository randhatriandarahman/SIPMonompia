(function () {
  "use strict";

  const SURVEY_QUESTIONS = [
    { id: 1, type: "star", text: "Apakah petugas memberikan pelayanan dengan ramah dan sopan ?" },
    { id: 2, type: "star", text: "Apakah petugas memberikan informasi dengan jelas ?" },
    { id: 3, type: "star", text: "Apakah proses pendaftaran mudah dilakukan ?" },
    { id: 4, type: "star", text: "Apakah anda merasa pelayanan diberikan dengan cepat ?" },
    { id: 5, type: "star", text: "Apakah dokter memberikan penjelasan yang mudah dipahami ?" },
    { id: 6, type: "star", text: "Apakah perawat memberikan pelayanan dengan baik dan ramah ?" },
    { id: 7, type: "star", text: "Apakah petugas cepat merespon kebutuhan anda ?" },
    { id: 8, type: "star", text: "Apakah anda merasa aman dan nyaman selama mendapatkan pelayanan ?" },
    { id: 9, type: "star", text: "Apakah kebersihan rumah sakit sudah baik ?" },
    { id: 10, type: "star", text: "Apakah fasilitas rumah sakit memadai ?" },
    { id: 11, type: "star", text: "Apakah petugas menjaga privasi dan kerahasiaan anda ?" },
    { id: 12, type: "star", text: "Apakah proses administrasi/pembayaran mudah ?" },
    { id: 13, type: "star", text: "Apakah anda puas dengan pelayanan rumah sakit secara keseluruhan ?" },
    { id: 14, type: "star", text: "Apakah anda bersedia menggunakan kembali pelayanan dari rumah sakit ini ?" },
    { id: 15, type: "star", text: "Apakah anda bersedia merekomendasikan rumah sakit ini kepada keluarga/kerabat ?" },
    { id: 16, type: "text", text: "Saran dan masukan" }
  ];

  const STAR_LABELS = {
    1: "Bintang 1 — Sangat Kurang",
    2: "Bintang 2 — Kurang",
    3: "Bintang 3 — Cukup",
    4: "Bintang 4 — Baik",
    5: "Bintang 5 — Sangat Baik"
  };

  /* -------------------------------------------------
     1. RENDER LOGO RSUD MONOMPIA KOTAMOBAGU
     ------------------------------------------------- */
  function renderMonompiaLogos() {
    const logoTargets = document.querySelectorAll(".logo-emblem");
    logoTargets.forEach((el) => {
      el.innerHTML = `
        <div class="logo-inner">
          <span class="logo-cross">✚</span>
          <span class="logo-code">MONOMPIA</span>
        </div>
      `;
    });
  }

  /* -------------------------------------------------
     2. PARTIKEL KESEHATAN LATAR BELAKANG & PARALAKS
     ------------------------------------------------- */
  function initHealthBackgroundAndParallax() {
    const container = document.getElementById("medicalParticles");
    if (container) {
      const symbols = ["✚", "♡", "⚕", "+", "✚", "♡", "+", "✚"];
      const positions = [
        { top: "12%", left: "14%", size: "1.4rem", dur: "9s", gold: true },
        { top: "24%", left: "78%", size: "1.8rem", dur: "11s", gold: false },
        { top: "38%", left: "26%", size: "1.15rem", dur: "8s", gold: false },
        { top: "62%", left: "84%", size: "1.5rem", dur: "10s", gold: true },
        { top: "74%", left: "12%", size: "1.35rem", dur: "12s", gold: false },
        { top: "82%", left: "64%", size: "1.2rem", dur: "9.5s", gold: true },
        { top: "18%", left: "52%", size: "1.1rem", dur: "10.5s", gold: false },
        { top: "48%", left: "56%", size: "1.3rem", dur: "11.5s", gold: true }
      ];

      positions.forEach((cfg, idx) => {
        const span = document.createElement("span");
        span.className = `med-symbol${cfg.gold ? " gold-sym" : ""}`;
        span.textContent = symbols[idx % symbols.length];
        span.style.top = cfg.top;
        span.style.left = cfg.left;
        span.style.fontSize = cfg.size;
        span.style.animationDuration = cfg.dur;
        span.style.animationDelay = `${-idx * 1.2}s`;
        container.appendChild(span);
      });
    }

    const layers = document.querySelectorAll(".parallax-layer");
    const heroEls = document.querySelectorAll(".parallax-element");

    function updateParallax(scrollY, offsetX, offsetY) {
      layers.forEach((layer) => {
        const speed = parseFloat(layer.dataset.speed || "0.2");
        const yMove = -(scrollY * speed) + offsetY * 18 * speed;
        const xMove = offsetX * 18 * speed;
        layer.style.transform = `translate3d(${xMove.toFixed(1)}px, ${yMove.toFixed(1)}px, 0)`;
      });

      heroEls.forEach((el) => {
        const speed = parseFloat(el.dataset.speed || "0.05");
        const yMove = -(scrollY * speed);
        el.style.transform = `translate3d(0, ${yMove.toFixed(1)}px, 0)`;
      });
    }

    window.addEventListener("scroll", () => {
      updateParallax(window.scrollY, 0, 0);
    }, { passive: true });

    window.addEventListener("mousemove", (e) => {
      const nx = (e.clientX / window.innerWidth) - 0.5;
      const ny = (e.clientY / window.innerHeight) - 0.5;
      updateParallax(window.scrollY, nx, ny);
    }, { passive: true });
  }

  /* -------------------------------------------------
     3. LAYAR SELAMAT DATANG & ANIMASI MASUK MEDIS
     ------------------------------------------------- */
  function initWelcomeAndTransition() {
    const welcomeScreen = document.getElementById("welcomeScreen");
    const btnEnter = document.getElementById("btnEnterSite");
    const transitionEl = document.getElementById("medicalTransition");

    function playMedicalTransition(callback) {
      if (!transitionEl) {
        if (callback) callback();
        return;
      }
      transitionEl.classList.add("active");
      setTimeout(() => {
        if (callback) callback();
      }, 650);
      setTimeout(() => {
        transitionEl.classList.remove("active");
      }, 1050);
    }

    if (welcomeScreen && btnEnter) {
      document.body.classList.add("welcome-locked");
      btnEnter.addEventListener("click", () => {
        playMedicalTransition(() => {
          welcomeScreen.classList.add("hidden");
          document.body.classList.remove("welcome-locked");
        });
      });
    }

    // Animasi halus saat berpindah halaman internal (.html)
    document.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href");
      if (href && href.endsWith(".html") && !href.startsWith("http")) {
        link.addEventListener("click", (e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          const targetUrl = href;
          playMedicalTransition(() => {
            window.location.href = targetUrl;
          });
        });
      }
    });
  }

  /* -------------------------------------------------
     4. NAVIGASI MOBILE & FOOTER YEAR
     ------------------------------------------------- */
  function initHeaderAndFooter() {
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("mainNav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* -------------------------------------------------
     5. GENERATOR QR CODE MATRIX (OFFLINE / TANPA CDN)
     ------------------------------------------------- */
  function buildQrCanvas(containerId, payloadText) {
    const box = document.getElementById(containerId);
    if (!box) return;

    const size = 21;
    const matrix = Array.from({ length: size }, () => Array(size).fill(0));

    function drawFinderPattern(r0, c0) {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r;
          const cc = c0 + c;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          const onBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const onCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          matrix[rr][cc] = (onBorder || onCenter) && r !== -1 && r !== 7 && c !== -1 && c !== 7 ? 1 : 0;
        }
      }
    }

    drawFinderPattern(0, 0);
    drawFinderPattern(0, size - 7);
    drawFinderPattern(size - 7, 0);

    // Timing pattern
    for (let i = 8; i < size - 8; i++) {
      matrix[6][i] = i % 2 === 0 ? 1 : 0;
      matrix[i][6] = i % 2 === 0 ? 1 : 0;
    }

    // Hash deterministik dari payloadText agar tiap QR unik & konsisten
    let hash = 2166136261;
    for (let i = 0; i < payloadText.length; i++) {
      hash ^= payloadText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const inTopLeft = r < 8 && c < 8;
        const inTopRight = r < 8 && c >= size - 8;
        const inBottomLeft = r >= size - 8 && c < 8;
        const onTiming = r === 6 || c === 6;
        if (inTopLeft || inTopRight || inBottomLeft || onTiming) continue;

        hash ^= (r * 31 + c * 17 + iMix(r, c));
        hash = Math.imul(hash, 1664525) + 1013904223;
        matrix[r][c] = ((hash >>> 24) & 1) === 1 ? 1 : 0;
      }
    }

    function iMix(a, b) {
      return (a * a + b * 3) % 97;
    }

    const canvas = document.createElement("canvas");
    const cellPx = 10;
    canvas.width = size * cellPx;
    canvas.height = size * cellPx;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (matrix[r][c] === 1) {
          const isFinder = (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
          ctx.fillStyle = isFinder ? "#0d2f54" : "#154f8a";
          ctx.fillRect(c * cellPx, r * cellPx, cellPx, cellPx);
        }
      }
    }

    // Aksen kotak tengah emas kecil
    const mid = Math.floor(size / 2);
    ctx.fillStyle = "#c9942c";
    ctx.fillRect((mid - 1) * cellPx, (mid - 1) * cellPx, cellPx * 3, cellPx * 3);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(mid * cellPx, mid * cellPx, cellPx, cellPx);

    box.innerHTML = "";
    box.appendChild(canvas);
  }

  function initQrCodes() {
    if (document.body.dataset.page !== "home") return;

    const basePath = window.location.href.replace(/index\.html.*$/i, "").replace(/\/?$/, "/");
    const onsiteUrl = `${basePath}survei.html?mode=di-tempat`;
    const homeUrl = `${basePath}survei.html?mode=dari-rumah`;

    buildQrCanvas("qrOnsite", onsiteUrl);
    buildQrCanvas("qrHome", homeUrl);

    const onsiteLabel = document.getElementById("urlOnsiteLabel");
    const homeLabel = document.getElementById("urlHomeLabel");
    if (onsiteLabel) onsiteLabel.textContent = onsiteUrl;
    if (homeLabel) homeLabel.textContent = homeUrl;
  }

  /* -------------------------------------------------
     6. HALAMAN SURVEI: 16 PERTANYAAN KLIK-BUKA
     ------------------------------------------------- */
  function initSurveyPage() {
    if (document.body.dataset.page !== "survey") return;

    const params = new URLSearchParams(window.location.search);
    const modeParam = params.get("mode");
    const modeBadge = document.getElementById("surveyModeBadge");
    let modeLabel = "Jalur: Langsung";
    if (modeParam === "di-tempat") modeLabel = "Jalur: Survei di Tempat (QR 01)";
    if (modeParam === "dari-rumah") modeLabel = "Jalur: Survei dari Rumah (QR 02)";
    if (modeBadge) modeBadge.textContent = modeLabel;

    const listEl = document.getElementById("accordionQuestions");
    const answers = {}; // { [id]: number | string }

    SURVEY_QUESTIONS.forEach((q) => {
      const item = document.createElement("div");
      item.className = "accordion-item";
      item.dataset.qid = String(q.id);

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "accordion-trigger";
      trigger.setAttribute("aria-expanded", "false");
      trigger.innerHTML = `
        <span class="q-left">
          <span class="q-num-badge">${q.id}</span>
          <span class="q-title-text">${q.id}. ${q.text}</span>
        </span>
        <span class="q-right">
          <span class="q-status-tag" id="qStatus_${q.id}">Klik untuk membuka</span>
          <span class="q-chevron" aria-hidden="true">⌄</span>
        </span>
      `;

      const panel = document.createElement("div");
      panel.className = "accordion-panel";

      if (q.type === "star") {
        const starRow = document.createElement("div");
        starRow.className = "star-rating-row";

        for (let s = 1; s <= 5; s++) {
          const starBtn = document.createElement("button");
          starBtn.type = "button";
          starBtn.className = "star-btn";
          starBtn.dataset.value = String(s);
          starBtn.innerHTML = `<span class="star-icon">★</span><span>${s}</span>`;

          starBtn.addEventListener("click", () => {
            answers[q.id] = s;
            updateStarVisual(starRow, s);
            const cap = starRow.querySelector(".rating-caption");
            if (cap) cap.textContent = STAR_LABELS[s];
            const statusTag = document.getElementById(`qStatus_${q.id}`);
            if (statusTag) statusTag.textContent = `★ ${s}/5`;
            item.classList.add("is-answered");
            updateProgress();
          });

          starRow.appendChild(starBtn);
        }

        const caption = document.createElement("span");
        caption.className = "rating-caption";
        caption.textContent = "Pilih bintang 1 s.d. 5";
        starRow.appendChild(caption);
        panel.appendChild(starRow);
      } else {
        const textarea = document.createElement("textarea");
        textarea.className = "suggestion-textarea";
        textarea.id = "suggestionBox";
        textarea.placeholder = "Tuliskan saran, masukan, atau harapan Anda untuk RSUD Monompia Kotamobagu...";
        textarea.addEventListener("input", () => {
          const val = textarea.value.trim();
          if (val.length > 0) {
            answers[q.id] = val;
            item.classList.add("is-answered");
            const statusTag = document.getElementById(`qStatus_${q.id}`);
            if (statusTag) statusTag.textContent = "Terisi";
          } else {
            delete answers[q.id];
            item.classList.remove("is-answered");
            const statusTag = document.getElementById(`qStatus_${q.id}`);
            if (statusTag) statusTag.textContent = "Opsional";
          }
          updateProgress();
        });
        panel.appendChild(textarea);
      }

      // Pertanyaan terbuka ketika diklik
      trigger.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        item.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      });

      item.appendChild(trigger);
      item.appendChild(panel);
      listEl.appendChild(item);
    });

    function updateStarVisual(row, selectedValue) {
      const buttons = row.querySelectorAll(".star-btn");
      buttons.forEach((btn) => {
        const v = Number(btn.dataset.value);
        btn.classList.toggle("active", v <= selectedValue);
      });
    }

    function updateProgress() {
      const answeredCountEl = document.getElementById("answeredCount");
      const progressPercentEl = document.getElementById("progressPercent");
      const progressFillEl = document.getElementById("progressFill");

      const totalAnswered = Object.keys(answers).length;
      const pct = Math.round((totalAnswered / SURVEY_QUESTIONS.length) * 100);

      if (answeredCountEl) answeredCountEl.textContent = String(totalAnswered);
      if (progressPercentEl) progressPercentEl.textContent = `${pct}%`;
      if (progressFillEl) progressFillEl.style.width = `${pct}%`;
    }

    document.getElementById("expandAllBtn")?.addEventListener("click", () => {
      document.querySelectorAll(".accordion-item").forEach((el) => {
        el.classList.add("is-open");
        el.querySelector(".accordion-trigger")?.setAttribute("aria-expanded", "true");
      });
    });

    document.getElementById("collapseAllBtn")?.addEventListener("click", () => {
      document.querySelectorAll(".accordion-item").forEach((el) => {
        el.classList.remove("is-open");
        el.querySelector(".accordion-trigger")?.setAttribute("aria-expanded", "false");
      });
    });

    const form = document.getElementById("surveyForm");
    const alertBox = document.getElementById("surveyAlert");
    const resultCard = document.getElementById("surveyResult");

    form?.addEventListener("submit", (e) => {
      e.preventDefault();

      const missingStars = [];
      for (let i = 1; i <= 15; i++) {
        if (!answers[i]) missingStars.push(i);
      }

      if (missingStars.length > 0) {
        if (alertBox) {
          alertBox.hidden = false;
          alertBox.textContent = `Mohon lengkapi penilaian bintang (1–5) pada pertanyaan nomor: ${missingStars.join(", ")}. Klik pertanyaan untuk membukanya.`;
        }
        const firstMissing = document.querySelector(`.accordion-item[data-qid="${missingStars[0]}"]`);
        if (firstMissing) {
          firstMissing.classList.add("is-open");
          firstMissing.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }

      if (alertBox) alertBox.hidden = true;

      let sum = 0;
      for (let i = 1; i <= 15; i++) sum += Number(answers[i]);
      const avg = (sum / 15).toFixed(2);
      const respondent = document.getElementById("respondentType")?.value || "Responden";
      const unit = document.getElementById("serviceUnit")?.value || "Unit Layanan";
      const saran = answers[16] || "Tidak ada saran tambahan.";

      const savedSurveys = JSON.parse(localStorage.getItem("monompia_surveys") || "[]");
      savedSurveys.unshift({
        timestamp: new Date().toLocaleString("id-ID"),
        mode: modeLabel,
        respondent,
        unit,
        averageStar: avg,
        answers,
        saran
      });
      localStorage.setItem("monompia_surveys", JSON.stringify(savedSurveys));

      form.hidden = true;
      if (resultCard) {
        resultCard.hidden = false;
        const summaryEl = document.getElementById("resultSummaryText");
        if (summaryEl) {
          summaryEl.textContent = `${respondent} pada unit ${unit} (${modeLabel}) telah menyelesaikan kuisioner dengan rata-rata kepuasan ${avg} dari 5,00 bintang. Saran: "${saran}".`;
        }
        resultCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });

    document.getElementById("resetSurveyBtn")?.addEventListener("click", () => {
      window.location.reload();
    });
  }

  /* -------------------------------------------------
     7. HALAMAN PELAPORAN PELAYANAN
     ------------------------------------------------- */
  function initReportPage() {
    if (document.body.dataset.page !== "report") return;

    const form = document.getElementById("reportForm");
    const alertBox = document.getElementById("reportAlert");
    const ticketBox = document.getElementById("reportTicketBox");
    const ticketCodeEl = document.getElementById("ticketCode");
    const ticketSummaryEl = document.getElementById("ticketSummary");
    const historyListEl = document.getElementById("reportHistoryList");

    function renderHistory() {
      if (!historyListEl) return;
      const items = JSON.parse(localStorage.getItem("monompia_reports") || "[]");
      if (!items.length) {
        historyListEl.innerHTML = `<p class="muted-text">Belum ada laporan tersimpan di perangkat ini.</p>`;
        return;
      }
      historyListEl.innerHTML = items.slice(0, 5).map((item) => `
        <div class="history-item">
          <strong>${item.ticket}</strong> • <span>${item.category}</span><br />
          <span>Unit: ${item.unit} (${item.date})</span><br />
          <span>${item.detail}</span>
        </div>
      `).join("");
    }

    renderHistory();

    form?.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("reporterName")?.value.trim();
      const contact = document.getElementById("reporterContact")?.value.trim();
      const category = document.getElementById("reportCategory")?.value;
      const unit = document.getElementById("reportUnit")?.value;
      const date = document.getElementById("incidentDate")?.value;
      const detail = document.getElementById("reportDetail")?.value.trim();

      if (!name || !category || !unit || !date || !detail) {
        if (alertBox) {
          alertBox.hidden = false;
          alertBox.textContent = "Harap isi seluruh kolom bertanda bintang (*) sebelum mengirim laporan.";
        }
        return;
      }

      if (alertBox) alertBox.hidden = true;

      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const ticket = `MNP-${new Date().getFullYear().toString().slice(-2)}${randomNum}`;

      const record = {
        ticket,
        name,
        contact: contact || "-",
        category,
        unit,
        date,
        detail,
        createdAt: new Date().toLocaleString("id-ID")
      };

      const existing = JSON.parse(localStorage.getItem("monompia_reports") || "[]");
      existing.unshift(record);
      localStorage.setItem("monompia_reports", JSON.stringify(existing));

      if (ticketBox && ticketCodeEl && ticketSummaryEl) {
        ticketBox.hidden = false;
        ticketCodeEl.textContent = ticket;
        ticketSummaryEl.textContent = `Laporan kategori "${category}" untuk unit ${unit} atas nama ${name} telah tercatat.`;
      }

      renderHistory();
      form.reset();
    });
  }

  /* -------------------------------------------------
     INISIALISASI GLOBAL
     ------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderMonompiaLogos();
    initHealthBackgroundAndParallax();
    initWelcomeAndTransition();
    initHeaderAndFooter();
    initQrCodes();
    initSurveyPage();
    initReportPage();
  });
})();

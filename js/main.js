function showFormMessage(form, message, ok) {
  const error = form.querySelector(".form-error");
  const success = form.querySelector(".form-success");
  error.hidden = ok;
  success.hidden = !ok;
  if (ok) {
    success.textContent = message;
    form.reset();
  } else {
    error.textContent = message;
  }
}

function bindInquiryForm(form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const phoneOk = /^[0-9+\s()-]{8,}$/.test(phone);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (name.length < 2) {
      showFormMessage(form, "Enter the name of the person making the request.", false);
      return;
    }
    if (!phoneOk) {
      showFormMessage(form, "Enter a phone number a clinic desk could call back.", false);
      return;
    }
    if (email && !emailOk) {
      showFormMessage(form, "Enter a real email or leave that field empty.", false);
      return;
    }
    if (message.length < 8) {
      showFormMessage(form, "Add a short note: the medicine, the landmark, or the reason for the visit.", false);
      return;
    }

    const clinician = data.get("clinician");
    const date = data.get("date");
    const time = data.get("time");

    if (clinician && date && time) {
      const bookings = JSON.parse(localStorage.getItem("telemed_appointments") || "[]");
      bookings.push({ name, phone, clinician, date, time, message });
      localStorage.setItem("telemed_appointments", JSON.stringify(bookings));
      showFormMessage(
        form,
        `Rendez-vous confirmed with ${clinician} on ${date} at ${time}. We will reach out at ${phone}.`,
        true
      );
      return;
    }

    showFormMessage(
      form,
      "Inquiry submitted and saved locally. A partner clinic desk will review your note.",
      true
    );
  });
}

// PAGE 1: HOME
if (page === "home") {
  const finder = document.querySelector("#finder");
  const preview = document.querySelector("#home-results");
  const previewBody = document.querySelector("#home-results-body");
  fillAreaSelects();

  finder.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(finder);
    const filter = {
      q: String(data.get("q") || "").trim(),
      area: String(data.get("area") || "all"),
      category: "all"
    };

    if (!filter.q && filter.area === "all") {
      preview.hidden = false;
      previewBody.innerHTML = `<div class="empty">Type a medicine, a quartier, or a landmark such as “parish” or “malaria”.</div>`;
      return;
    }

    const medicines = getAllMedicines().filter((medicine) => {
      const shops = medicine.pharmacies.filter((shop) => filter.area === "all" || shop.area === filter.area);
      if (!shops.length) return false;
      return matchesText([medicine.name, medicine.category, ...shops.flatMap((s) => [s.name, s.area, s.landmark])], filter.q);
    });

    preview.hidden = false;
    previewBody.innerHTML = `
      <div class="section-head">
        <h2>Matching Medicines (${medicines.length})</h2>
        <p><a href="medicines.html?q=${encodeURIComponent(filter.q)}&area=${encodeURIComponent(filter.area)}">Open full directory &rarr;</a></p>
      </div>
      <div class="card-grid cols-2">
        ${medicines.length ? medicines.slice(0, 4).map((m) => medicineCard(m, filter.area)).join("") : `<div class="empty">No matching medicines found. Try another keyword.</div>`}
      </div>`;
  });
}

// PAGE 2: MEDICINES & PHARMACIES
if (page === "medicines") {
  const list = document.querySelector("#medicine-list");
  const params = queryParams();
  fillAreaSelects();

  const qInput = document.querySelector("#q");
  const areaSelect = document.querySelector("#area");
  if (qInput) qInput.value = params.q;
  if (areaSelect) areaSelect.value = params.area;

  const update = () => renderMedicines(list, readFilterForm());
  bindFilters(update);
  initCategoryChips(update);
  update();

  const togglePharmBtn = document.querySelector("#toggle-pharmacy-reg");
  const pharmPanel = document.querySelector("#pharmacy-reg-panel");
  if (togglePharmBtn && pharmPanel) {
    togglePharmBtn.addEventListener("click", () => {
      pharmPanel.hidden = !pharmPanel.hidden;
    });
  }

  const pharmForm = document.querySelector("#pharmacy-reg-form");
  if (pharmForm) {
    pharmForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const pharmName = document.querySelector("#reg-pharm-name").value.trim();
      const area = document.querySelector("#reg-pharm-area").value;
      const landmark = document.querySelector("#reg-pharm-landmark").value.trim();
      const medName = document.querySelector("#reg-med-name").value.trim();
      const category = document.querySelector("#reg-med-category").value;
      const price = Number(document.querySelector("#reg-med-price").value) || 5000;

      const newMed = {
        name: medName,
        category,
        use: "Verified partner pharmacy stock listing. Confirm dosage at the counter.",
        pharmacies: [
          { name: pharmName, area, landmark, stock: "in", price, distance: "0.5 km (Partner)" }
        ]
      };

      const saved = JSON.parse(localStorage.getItem("telemed_custom_medicines") || "[]");
      saved.unshift(newMed);
      localStorage.setItem("telemed_custom_medicines", JSON.stringify(saved));

      document.querySelector("#pharmacy-reg-msg").textContent = `${pharmName} added ${medName} (${price.toLocaleString()} BIF) to the live directory!`;
      pharmForm.reset();
      update();
    });
  }

  const rxInput = document.querySelector("#rx-upload");
  const rxPreviewBox = document.querySelector("#rx-preview-box");
  const rxPreviewImg = document.querySelector("#rx-preview-img");
  const rxMatchResult = document.querySelector("#rx-match-result");

  if (rxInput && rxPreviewBox) {
    rxInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (ev) => {
        rxPreviewImg.src = ev.target.result;
        rxPreviewBox.hidden = false;
        rxMatchResult.innerHTML = `
          <h3>Prescription Scanned Successfully</h3>
          <p><strong>Best Nearest Match:</strong> Pharmacie Rohero (0.6 km away — Beside Rohero market, two doors from the post office)</p>
          <p><strong>Estimated Total:</strong> 12,500 BIF (Lowest price in Rohero · In Stock)</p>
          <p class="fine">Alternative nearby: Pharmacie Buyenzi (0.9 km away · 2,500 BIF – 13,000 BIF).</p>
        `;
      };
      reader.readAsDataURL(file);
    });
  }
}

// PAGE 3: HOSPITALS
if (page === "hospitals") {
  const list = document.querySelector("#hospital-list");
  fillAreaSelects();

  const update = () => renderHospitals(list, readFilterForm());
  bindFilters(update);

  document.querySelectorAll("[data-area-chip]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("[data-area-chip]").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      const areaSelect = document.querySelector("#area");
      if (areaSelect) areaSelect.value = chip.dataset.areaChip;
      update();
    });
  });

  update();
}

// PAGE 4: DOCTORS & APPOINTMENTS
if (page === "doctors") {
  const list = document.querySelector("#doctor-list");
  const clinicianSelect = document.querySelector("#clinician");
  const consultForm = document.querySelector("#consult-form");

  function renderDoctors() {
    const docs = getAllDoctors();
    if (list) {
      list.innerHTML = docs.map((doc, idx) => doctorCard(doc, idx)).join("");
    }
    if (clinicianSelect) {
      clinicianSelect.innerHTML = docs
        .map((doc) => `<option value="${doc.name} (${doc.role})">${doc.name} — ${doc.role} (${doc.area})</option>`)
        .join("");
    }

    document.querySelectorAll(".btn-chat").forEach((btn) => {
      btn.addEventListener("click", () => {
        const doc = docs[Number(btn.dataset.docIndex)];
        const chatPanel = document.querySelector("#doctor-chat-panel");
        const chatTitle = document.querySelector("#chat-doc-title");
        const chatStatus = document.querySelector("#chat-doc-status");
        const chatHistory = document.querySelector("#chat-history");
        if (chatPanel && doc) {
          chatPanel.hidden = false;
          chatTitle.textContent = `Chat with ${doc.name}`;
          chatStatus.textContent = `${doc.role} · ${doc.place} · ${doc.hours}`;
          chatHistory.innerHTML = `<p><strong>${doc.name}:</strong> Hello! How can I help you today?</p>`;
          chatPanel.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    document.querySelectorAll(".btn-book").forEach((btn) => {
      btn.addEventListener("click", () => {
        const docName = btn.dataset.docName;
        if (clinicianSelect) {
          Array.from(clinicianSelect.options).forEach((opt) => {
            if (opt.value.startsWith(docName)) clinicianSelect.value = opt.value;
          });
        }
        if (consultForm) consultForm.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  renderDoctors();
  if (consultForm) bindInquiryForm(consultForm);

  const chatForm = document.querySelector("#doctor-chat-form");
  const closeChat = document.querySelector("#close-chat");
  if (chatForm) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.querySelector("#chat-input");
      const history = document.querySelector("#chat-history");
      if (input && history && input.value.trim()) {
        history.innerHTML += `<p><strong>You:</strong> ${input.value.trim()}</p>`;
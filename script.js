// =========================================================
// APNA GOOGLE APPS SCRIPT WEB APP URL YAHAN PASTE KAREIN
// =========================================================
const GOOGLE_SHEET_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxaMefwSZwn64nCAdaluAVrOH5nLglUIHp_qEp11S2K_aNP0jX3AbmJaVYIJ5LN1eg/exec";

// 1. FAQ ACCORDION TOGGLE
document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const icon = button.querySelector('.faq-icon');
    const isActive = item.classList.contains('active');

    document.querySelectorAll('.faq-item').forEach((el) => {
      el.classList.remove('active');
      el.querySelector('.faq-icon').textContent = '+';
    });

    if (!isActive) {
      item.classList.add('active');
      icon.textContent = '−';
    }
  });
});

// 2. LIVE THEME SWITCHER
const themeButtons = document.querySelectorAll('.theme-btn');
themeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const selectedTheme = btn.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', selectedTheme);

    themeButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// 3. AUTO-FADING PENCIL LINE CURSOR TRAIL
const canvas = document.getElementById('pencil-trail-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let points = [];
  const maxAge = 450;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  window.addEventListener('mousemove', (e) => {
    points.push({ x: e.clientX, y: e.clientY, time: Date.now() });
  });

  function getTrailRGB() {
    const rgb = getComputedStyle(document.documentElement)
      .getPropertyValue('--trail-color')
      .trim();
    return rgb || '200, 255, 0';
  }

  function drawPencilTrail() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const now = Date.now();
    points = points.filter((pt) => now - pt.time < maxAge);

    if (points.length > 1) {
      const rgb = getTrailRGB();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 1; i < points.length; i++) {
        const p1 = points[i - 1];
        const p2 = points[i];
        const age = now - p2.time;
        const lifeRatio = 1 - age / maxAge;

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(${rgb}, ${lifeRatio * 0.85})`;
        ctx.lineWidth = Math.max(0.8, lifeRatio * 2.6);
        ctx.stroke();
      }
    }
    requestAnimationFrame(drawPencilTrail);
  }
  drawPencilTrail();
}

// 4. OUR EXPERTISE: #C8FF00 4-BORDER ANIMATED LINE FLOW (S1 -> arrow -> S2 -> ... -> S6)
const flowCards = document.querySelectorAll('.flow-card');
const flowConnectors = document.querySelectorAll('.flow-connector');

if (flowCards.length > 0) {
  let phase = 0;
  const totalPhases = flowCards.length + flowConnectors.length;

  function animateBorderSequence() {
    flowCards.forEach((c) => c.classList.remove('active-4border'));
    flowConnectors.forEach((a) => a.classList.remove('active-arrow-step'));

    if (phase % 2 === 0) {
      const idx = phase / 2;
      flowCards[idx]?.classList.add('active-4border');
    } else {
      const arrowIdx = Math.floor(phase / 2);
      flowConnectors[arrowIdx]?.classList.add('active-arrow-step');
    }

    phase = (phase + 1) % totalPhases;
  }

  animateBorderSequence();
  setInterval(animateBorderSequence, 700);
}

// 5. SEARCH ENGINE OPTIMISATION TYPING ANIMATION
const typingEl = document.getElementById('seoTypingText');
if (typingEl) {
  const searchPhrase = "best digital marketing company in jaipur";
  let charIdx = 0;
  let isDeleting = false;

  function typeSearchQuery() {
    if (!isDeleting) {
      typingEl.textContent = searchPhrase.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === searchPhrase.length) {
        isDeleting = true;
        setTimeout(typeSearchQuery, 1800);
        return;
      }
      setTimeout(typeSearchQuery, 70);
    } else {
      typingEl.textContent = searchPhrase.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        setTimeout(typeSearchQuery, 400);
        return;
      }
      setTimeout(typeSearchQuery, 35);
    }
  }
  typeSearchQuery();
}

// 6. SOCIAL MEDIA IMAGE: AUTO-SCROLL + USER MANUAL SCROLL SUPPORT
const igScrollBox = document.getElementById('igManualAutoScrollBox');
if (igScrollBox) {
  let isUserInteracting = false;
  let resumeTimer = null;

  function pauseAutoScrollTemporarily() {
    isUserInteracting = true;
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      isUserInteracting = false;
    }, 2000); // User scroll karne ke 2 second baad auto-scroll phir shuru hoga
  }

  igScrollBox.addEventListener('mouseenter', () => {
    isUserInteracting = true;
  });

  igScrollBox.addEventListener('mouseleave', () => {
    isUserInteracting = false;
  });

  igScrollBox.addEventListener('wheel', pauseAutoScrollTemporarily, { passive: true });
  igScrollBox.addEventListener('touchstart', pauseAutoScrollTemporarily, { passive: true });
  igScrollBox.addEventListener('touchmove', pauseAutoScrollTemporarily, { passive: true });

  function stepIgAutoScroll() {
    if (!isUserInteracting) {
      igScrollBox.scrollTop += 0.8;
      const halfHeight = igScrollBox.scrollHeight / 2;
      if (halfHeight > 0 && igScrollBox.scrollTop >= halfHeight) {
        igScrollBox.scrollTop = 0;
      }
    }
    requestAnimationFrame(stepIgAutoScroll);
  }
  requestAnimationFrame(stepIgAutoScroll);
}

// 7. GOOGLE REVIEWS CAROUSEL ARROWS
const reviewCards = Array.from(document.querySelectorAll('#googleReviewCards .g-review-card'));
const revPrevBtn = document.getElementById('revPrevBtn');
const revNextBtn = document.getElementById('revNextBtn');

if (reviewCards.length > 0 && revPrevBtn && revNextBtn) {
  const container = document.getElementById('googleReviewCards');
  revNextBtn.addEventListener('click', () => {
    const first = container.firstElementChild;
    if (first) container.appendChild(first);
  });
  revPrevBtn.addEventListener('click', () => {
    const last = container.lastElementChild;
    if (last) container.insertBefore(last, container.firstElementChild);
  });
}

// 8. POPUP MODAL LOGIC
const auditModal = document.getElementById('auditModal');
const closeModalBtn = document.getElementById('closeAuditModalBtn');
const auditTriggers = document.querySelectorAll('.open-audit-trigger');

auditTriggers.forEach((btn) => {
  btn.addEventListener('click', () => {
    auditModal?.classList.add('open');
  });
});

closeModalBtn?.addEventListener('click', () => {
  auditModal?.classList.remove('open');
});

auditModal?.addEventListener('click', (e) => {
  if (e.target === auditModal) auditModal.classList.remove('open');
});

// 9. SEND DATA TO GOOGLE SHEET (Different Tabs for Popup vs Contact Us Form)
async function submitToGoogleSheet(payload, statusEl, submitBtn, formEl, closeModalAfter = false) {
  if (!GOOGLE_SHEET_WEB_APP_URL || GOOGLE_SHEET_WEB_APP_URL.includes("YOUR_GOOGLE_APPS_SCRIPT")) {
    alert(
      `Enquiry Captured (Demo Mode)!\n` +
      `Sheet Tab: ${payload.sheetName}\n` +
      `Name: ${payload.name}\n` +
      `Mobile: ${payload.mobile}\n` +
      `Website: ${payload.website}\n` +
      `Details: ${payload.description}\n\n` +
      `(Google Apps Script URL paste karne par yeh automatically "${payload.sheetName}" tab mein save hoga.)`
    );
    formEl.reset();
    if (closeModalAfter) auditModal?.classList.remove('open');
    return;
  }

  const origText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting...";
  if (statusEl) {
    statusEl.style.color = "#0052FF";
    statusEl.textContent = "Saving your enquiry...";
  }

  try {
    await fetch(GOOGLE_SHEET_WEB_APP_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (statusEl) {
      statusEl.style.color = "#15803D";
      statusEl.textContent = "Thank you! Your enquiry has been submitted.";
    }
    formEl.reset();

    if (closeModalAfter) {
      setTimeout(() => {
        if (statusEl) statusEl.textContent = "";
        auditModal?.classList.remove('open');
      }, 1400);
    }
  } catch (err) {
    if (statusEl) {
      statusEl.style.color = "#DC2626";
      statusEl.textContent = "Submission failed. Please try again.";
    }
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = origText;
  }
}

// A) Hero / Service Popup Form -> Saves to 'Popup_Audit_Leads' Sheet Tab
const popupAuditForm = document.getElementById('popupAuditForm');
popupAuditForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const payload = {
    sheetName: "Popup_Audit_Leads",
    name: document.getElementById('modalName').value.trim(),
    mobile: document.getElementById('modalMobile').value.trim(),
    website: document.getElementById('modalWebsite').value.trim(),
    description: document.getElementById('modalDesc').value.trim()
  };
  submitToGoogleSheet(
    payload,
    document.getElementById('popupStatusMsg'),
    document.getElementById('popupSubmitBtn'),
    popupAuditForm,
    true
  );
});

// B) Bottom Contact Form & contactus.html Form -> Saves to 'Contact_Us_Leads' Sheet Tab
const contactSectionForm = document.getElementById('contactSectionForm');
contactSectionForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const payload = {
    sheetName: "Contact_Us_Leads",
    name: document.getElementById('name').value.trim(),
    mobile: document.getElementById('phone').value.trim(),
    website: document.getElementById('website').value.trim(),
    description: document.getElementById('service').value.trim()
  };
  submitToGoogleSheet(
    payload,
    document.getElementById('contactStatusMsg'),
    document.getElementById('contactSubmitBtn'),
    contactSectionForm,
    false
  );
});


// 0. MOBILE NAVBAR MENU TOGGLE
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileNavMenu = document.getElementById('mobileNavMenu');

if (mobileMenuToggle && mobileNavMenu) {
  mobileMenuToggle.addEventListener('click', () => {
    mobileNavMenu.classList.toggle('mobile-open');
    mobileMenuToggle.textContent = mobileNavMenu.classList.contains('mobile-open') ? '✕' : '☰';
  });

  mobileNavMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNavMenu.classList.remove('mobile-open');
      mobileMenuToggle.textContent = '☰';
    });
  });
}
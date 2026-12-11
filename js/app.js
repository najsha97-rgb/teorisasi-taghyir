// === Global Early Modal Trigger Helpers ===
window.openPeradabanModal = window.openPeradabanModal || function () {
  const m = document.getElementById('modalPeradabanSpotlight');
  if (m) {
    m.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
};
window.togglePeradabanModal = window.togglePeradabanModal || function (show) {
  const m = document.getElementById('modalPeradabanSpotlight');
  if (m) {
    m.style.display = show ? 'flex' : 'none';
    document.body.style.overflow = show ? 'hidden' : '';
  }
};

/**
 * TANẒĪR AL-TAGHYĪR PWA - CORE LOGIC
 * Pelembut-pelembut Hati - Syeikh Muhammad Ahmad Ar-Rasyid
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Data Initialization
  const data = (typeof window !== 'undefined' && (window.TANZIR_DATA || window.tanzirData))
    || (typeof TANZIR_DATA !== 'undefined' ? TANZIR_DATA : (typeof tanzirData !== 'undefined' ? tanzirData : null));
  const allHikmahQuotes = (typeof window !== 'undefined' && window.TANZIR_QUOTES)
    || (typeof TANZIR_QUOTES !== 'undefined' ? TANZIR_QUOTES : []);
  if (!data) {
    console.error('Data Tanẓīr al-Taghyīr tidak dijumpai!');
    return;
  }

  // Update dynamic counters
  const promoTitleEl = document.querySelector('.hikmah-promo-title');
  const promoSubEl = document.querySelector('.hikmah-promo-sub');
  if (promoTitleEl && allHikmahQuotes.length > 0) {
    promoTitleEl.textContent = `${allHikmahQuotes.length} Mutiara Kata`;
  }
  if (promoSubEl) {
    promoSubEl.textContent = "(Hadis Nabi SAW + Tokoh & Pejuang)";
  }

  // Update hero subtopics count dynamically from canonical data
  const heroSubtopicsStat = document.getElementById('heroSubtopicsStat');
  if (heroSubtopicsStat && data.chapters) {
    const totalSubs = data.chapters.reduce((acc, ch) => acc + (ch.subtopics ? ch.subtopics.length : 0), 0);
    heroSubtopicsStat.textContent = `${totalSubs} Topik Lengkap`;
  }


  // App State
  const state = {
    currentChapter: 0,
    currentSubtopic: 0,
    layer: 'layer1', // 'layer1' = Lengkap, 'layer2' = Ringkasan, 'layer3' = Mutiara Hikmah
    summaryScope: localStorage.getItem('tanzir_summary_scope') || 'subtopic', // 'subtopic' (ringkasan subtajuk sahaja) atau 'chapter' (ringkasan keseluruhan bab)
    theme: localStorage.getItem('tanzir_theme') || 'dark',
    fontSize: parseFloat(localStorage.getItem('tanzir_fontsize') || '1.05'),
    bookmarks: JSON.parse(localStorage.getItem('tanzir_bookmarks') || '[]'),
    mobileNavOpen: false,
    activeSearchQuery: null,
    activeMatchIndex: 0,
    searchResults: [],
    currentSearchResultIndex: -1,
    arVoice: localStorage.getItem('tanzir_ar_voice') || '',
    ttsRate: parseFloat(localStorage.getItem('tanzir_tts_rate') || '0.95') || 0.95,
    ttsSessionId: 0,
    speakingScope: null // { type: 'featured' | 'subtopic' | 'card', id }
  };
  let currentArabicUtterance = null;
  const hikmahPlaylist = { active: false, list: [], index: 0, timer: null };

  // DOM Elements
  const chapterNavList = document.getElementById('chapterNavList');
  const chapterSelectModal = document.getElementById('chapterSelectModal');
  const chModalBadge = document.getElementById('chModalBadge');
  const chModalTitle = document.getElementById('chModalTitle');
  const chModalArabic = document.getElementById('chModalArabic');
  const btnModalLengkap = document.getElementById('btnModalLengkap');
  const btnModalRingkasan = document.getElementById('btnModalRingkasan');
  const btnModalExpandSubtopics = document.getElementById('btnModalExpandSubtopics');
  const btnCloseChModal = document.getElementById('btnCloseChModal');
  const btnChModeLengkap = document.getElementById('btnChModeLengkap');
  const btnChModeRingkasan = document.getElementById('btnChModeRingkasan');
  const chBadgePill = document.getElementById('chBadgePill');

  let modalActiveChapterIdx = 0;

  function openChapterModal(chIdx) {
    const ch = data.chapters[chIdx];
    if (!ch) return;
    modalActiveChapterIdx = chIdx;
    if (chModalBadge) chModalBadge.textContent = ch.number;
    if (chModalTitle) chModalTitle.textContent = ch.title;
    if (chModalArabic) {
      if (ch.title_ar && ch.title_ar.trim() !== '') {
        chModalArabic.textContent = ch.title_ar;
        chModalArabic.style.display = 'block';
      } else {
        chModalArabic.textContent = '';
        chModalArabic.style.display = 'none';
      }
    }
    if (chapterSelectModal) {
      chapterSelectModal.style.display = 'flex';
      void chapterSelectModal.offsetWidth;
      chapterSelectModal.classList.add('show');
    }
  }

  function closeChapterModal() {
    if (!chapterSelectModal) return;
    chapterSelectModal.classList.remove('show');
    setTimeout(() => {
      if (!chapterSelectModal.classList.contains('show')) {
        chapterSelectModal.style.display = 'none';
      }
    }, 250);
  }

  if (btnCloseChModal) btnCloseChModal.addEventListener('click', closeChapterModal);
  if (chapterSelectModal) {
    chapterSelectModal.addEventListener('click', (e) => {
      if (e.target === chapterSelectModal) closeChapterModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && chapterSelectModal && chapterSelectModal.classList.contains('show')) {
      closeChapterModal();
    }
  });

  if (btnModalLengkap) {
    btnModalLengkap.addEventListener('click', () => {
      closeChapterModal();
      navigateTo(modalActiveChapterIdx, 0, 'layer1');
      if (window.innerWidth <= 1024) toggleMobileNav(false);
    });
  }

  if (btnModalRingkasan) {
    btnModalRingkasan.addEventListener('click', () => {
      closeChapterModal();
      state.summaryScope = 'chapter';
      localStorage.setItem('tanzir_summary_scope', 'chapter');
      navigateTo(modalActiveChapterIdx, 0, 'layer2');
      if (window.innerWidth <= 1024) toggleMobileNav(false);
    });
  }

  if (btnModalExpandSubtopics) {
    btnModalExpandSubtopics.addEventListener('click', () => {
      closeChapterModal();
      document.querySelectorAll('.chapter-nav-item').forEach(item => item.classList.remove('open'));
      const activeChElem = document.getElementById(`nav-ch-${modalActiveChapterIdx}`);
      if (activeChElem) activeChElem.classList.add('open');
    });
  }

  if (chBadgePill) {
    chBadgePill.addEventListener('click', () => {
      openChapterModal(state.currentChapter);
    });
  }

  if (btnChModeLengkap) {
    btnChModeLengkap.addEventListener('click', () => setLayer('layer1'));
  }
  if (btnChModeRingkasan) {
    btnChModeRingkasan.addEventListener('click', () => setLayer('layer2'));
  }
  const readerArea = document.getElementById('readerArea');
  const heroCard = document.getElementById('heroCard');
  const readerContainer = document.getElementById('readerContainer');
  const contentBody = document.getElementById('contentBody');

  const layerBtnLengkap = document.getElementById('btnLayerLengkap');
  const layerBtnRingkasan = document.getElementById('btnLayerRingkasan');
  const layerBtnHikmah = document.getElementById('btnLayerHikmah');
  const layerBtnKuiz = document.getElementById('btnLayerKuiz');
  const sidebarHikmahBtn = document.getElementById('sidebarHikmahBtn');
  const sidebarPeradabanBtn = document.getElementById('sidebarPeradabanBtn');
  const btnHeaderPeradaban = document.getElementById('btnHeaderPeradaban');
  const modalPeradabanSpotlight = document.getElementById('modalPeradabanSpotlight');
  const btnClosePeradabanModal = document.getElementById('btnClosePeradabanModal');
  const btnPeradabanModalCloseFooter = document.getElementById('btnPeradabanModalCloseFooter');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const fontDecBtn = document.getElementById('fontDecBtn');
  const fontIncBtn = document.getElementById('fontIncBtn');
  const fontResetBtn = document.getElementById('fontResetBtn');
  const bookmarkBtn = document.getElementById('bookmarkBtn');
  const copyBtn = document.getElementById('copyBtn');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const appSidebar = document.getElementById('appSidebar');

  const prevSubBtn = document.getElementById('prevSubBtn');
  const nextSubBtn = document.getElementById('nextSubBtn');

  const searchInput = document.getElementById('searchInput');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchResultsList = document.getElementById('searchResultsList');
  const closeSearchBtn = document.getElementById('closeSearchBtn');
  const searchCountBadge = document.getElementById('searchCountBadge');

  const toast = document.getElementById('toastNotice');
  const toastMsg = document.getElementById('toastMsg');

  // 2. Initialize Theme & Font Size
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeIcon();
  applyFontSize();

  // 3. Register Service Worker for PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => {
        console.log('Service Worker Registered:', reg.scope);
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                console.log('Versi baharu Tanẓīr al-Taghyīr dikesan, memuat semula...');
                window.location.reload();
              }
            });
          }
        });
      })
      .catch(err => console.log('Service Worker Failed:', err));
  }

  // 4. Render Sidebar Tree
  function renderSidebar() {
    chapterNavList.innerHTML = '';

    data.chapters.forEach((ch, chIdx) => {
      const li = document.createElement('li');
      li.className = `chapter-nav-item ${chIdx === state.currentChapter ? 'active-chapter' : ''}`;
      li.id = `nav-ch-${chIdx}`;

      // Chapter Header Button
      const headerBtn = document.createElement('button');
      headerBtn.className = 'chapter-header-btn';

      let badgeHtml = ch.number.replace('BAB ', '').replace('Bab ', 'B');
      let displayTitle = ch.title;
      if (ch.number.includes('EPIGRAF')) {
        badgeHtml = '🎨';
        displayTitle = 'Epigraf: ' + ch.title;
      } else if (ch.number.includes('EPILOG')) {
        badgeHtml = '🧭';
        displayTitle = 'Epilog: ' + ch.title;
      } else if (ch.number === 'MUKADIMAH') {
        badgeHtml = 'M';
      } else if (ch.number.includes('KHATIMAH') || chIdx === 8) {
        badgeHtml = '📜';
        displayTitle = 'Khatimah';
      } else if (ch.number.includes('PERADABAN') || chIdx === 10) {
        badgeHtml = '🏛️';
        displayTitle = 'Sumbangan Tanẓīr al-Taghyīr dalam Pembinaan Ummah Fadhilah & Kuasa Nasional';
      }

      headerBtn.innerHTML = `
        <span class="chapter-num-badge">${badgeHtml}</span>
        <span class="chapter-title-text" title="${ch.number}: ${ch.title}">${displayTitle}</span>
        <span class="chevron-icon">›</span>
      `;

      // Quick Chapter Mode Selector inside accordion
      const modeLi = document.createElement('li');
      modeLi.className = 'sidebar-mode-selector-li';
      modeLi.innerHTML = `
        <div class="sidebar-mode-pill-bar">
          <button class="sidebar-pill-btn ${chIdx === state.currentChapter && state.layer === 'layer1' ? 'active' : ''}" data-ch="${chIdx}" data-mode="layer1" title="Buka Versi Penuh Bab Ini">
            <span>📖</span> <span>Versi Penuh</span>
          </button>
          <button class="sidebar-pill-btn ${chIdx === state.currentChapter && state.layer === 'layer2' ? 'active' : ''}" data-ch="${chIdx}" data-mode="layer2" title="Buka Ringkasan Bab Ini">
            <span>⚡</span> <span>Ringkasan</span>
          </button>
        </div>
      `;

      modeLi.querySelectorAll('.sidebar-pill-btn').forEach(pill => {
        pill.addEventListener('click', (e) => {
          e.stopPropagation();
          const targetMode = pill.getAttribute('data-mode');
          if (targetMode === 'layer2') {
            state.summaryScope = 'chapter';
            localStorage.setItem('tanzir_summary_scope', 'chapter');
          }
          navigateTo(chIdx, 0, targetMode);
          if (window.innerWidth <= 1024) {
            toggleMobileNav(false);
          }
        });
      });

      // Subtopics Container
      const subUl = document.createElement('ul');
      subUl.className = 'subtopic-list';
      subUl.appendChild(modeLi);

      ch.subtopics.forEach((sub, sIdx) => {
        const subLi = document.createElement('li');
        const subBtn = document.createElement('button');
        subBtn.className = `subtopic-nav-btn ${chIdx === state.currentChapter && sIdx === state.currentSubtopic ? 'active-sub' : ''}`;

        // Bersihkan sebarang bullet atau simbol awalan agar baris kedua selari dengan baris pertama
        let cleanTitleForMenu = (sub.menu_title || sub.title || '')
          .replace(/^[•\*\-\s]+/, '')
          .replace(/^\(\*?(.*?)\*?\)$/, '$1')
          .replace(/^\*(.*?)\*$/, '$1')
          .trim();

        subBtn.innerHTML = `
          <span class="subtopic-num">${sIdx + 1}.</span>
          <span class="subtopic-title-text">${cleanTitleForMenu}</span>
        `;
        subBtn.title = sub.menu_title || sub.title;

        subBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          state.summaryScope = 'subtopic';
          localStorage.setItem('tanzir_summary_scope', 'subtopic');
          navigateTo(chIdx, sIdx);
          if (window.innerWidth <= 1024) {
            toggleMobileNav(false);
          }
        });

        subLi.appendChild(subBtn);
        subUl.appendChild(subLi);
      });

      headerBtn.addEventListener('click', (e) => {
        if (ch.number.includes('EPILOG') || ch.number.includes('EPIGRAF')) {
          navigateTo(chIdx, 0);
          if (window.innerWidth <= 1024) toggleMobileNav(false);
          return;
        }
        // Jika klik chevron sahaja: toggle open/close accordion
        if (e.target.closest('.chevron-icon')) {
          e.stopPropagation();
          const isOpen = li.classList.contains('open');
          document.querySelectorAll('.chapter-nav-item').forEach(item => item.classList.remove('open'));
          if (!isOpen) {
            li.classList.add('open');
          }
          return;
        }

        // Apabila pengguna tekan tajuk bab: Beri option Versi Penuh vs Ringkasan!
        openChapterModal(chIdx);
      });

      li.appendChild(headerBtn);
      li.appendChild(subUl);
      chapterNavList.appendChild(li);
    });

    // Auto-open current chapter
    const currentNavItem = document.getElementById(`nav-ch-${state.currentChapter}`);
    if (currentNavItem) {
      currentNavItem.classList.add('open');
    }
  }
  // Global Event Delegation for Interactive Jump Links (e.g. Prolog <-> Keterangan)
  document.addEventListener('click', (e) => {
    const jumpBtn = e.target.closest('[data-jump-ch]');
    if (jumpBtn) {
      e.preventDefault();
      const chIdx = parseInt(jumpBtn.getAttribute('data-jump-ch'), 10);
      const subIdx = parseInt(jumpBtn.getAttribute('data-jump-sub'), 10);
      navigateTo(chIdx, subIdx);
    }
  });

  function smartScrollToY(targetY) {
    const clamped = Math.max(0, Math.round(targetY));
    const dist = Math.abs(clamped - window.scrollY);
    window.scrollTo({ top: clamped, behavior: dist > 2200 ? 'instant' : 'smooth' });
  }

  function scrollToReaderContainer() {
    requestAnimationFrame(() => {
      const header = document.querySelector('.app-header');
      const headerH = header ? header.getBoundingClientRect().height : 68;
      const anchor = readerContainer || document.getElementById('subtopicMainTitle');
      if (anchor) {
        const anchorTop = anchor.getBoundingClientRect().top + window.scrollY;
        smartScrollToY(anchorTop - headerH - 12);
      } else {
        smartScrollToY(0);
      }
    });
  }

  function goHomeToFrontpage() {
    if (typeof stopArabicSpeech === 'function') stopArabicSpeech();
    if (state.mobileNavOpen) {
      toggleMobileNav(false);
    }
    navigateTo(0, 0, 'layer1', { scrollToTop: true, showHero: true });
  }

  // 5. Navigate to Chapter and Subtopic
  window.navigateTo = function (chIdx, sIdx = 0, targetLayer = null, navOpts = {}) { return navigateTo(chIdx, sIdx, targetLayer, navOpts); };
  function navigateTo(chIdx, sIdx = 0, targetLayer = null, navOpts = {}) {
    state.currentChapter = chIdx;
    state.currentSubtopic = sIdx;

    if (targetLayer && (targetLayer === 'layer1' || targetLayer === 'layer2')) {
      state.layer = targetLayer;
      localStorage.setItem('tanzir_layer', targetLayer);
      layerBtnLengkap.classList.toggle('active', targetLayer === 'layer1');
      layerBtnRingkasan.classList.toggle('active', targetLayer === 'layer2');
      if (layerBtnHikmah) layerBtnHikmah.classList.remove('active');
      if (layerBtnKuiz) layerBtnKuiz.classList.remove('active');
      layerBtnLengkap.setAttribute('aria-selected', targetLayer === 'layer1');
      layerBtnRingkasan.setAttribute('aria-selected', targetLayer === 'layer2');
      if (layerBtnHikmah) layerBtnHikmah.setAttribute('aria-selected', 'false');
      if (layerBtnKuiz) layerBtnKuiz.setAttribute('aria-selected', 'false');
    }
    state.currentChapter = chIdx;
    state.currentSubtopic = sIdx;

    if (state.layer === 'layer3' || state.layer === 'layer4') {
      state.layer = 'layer1';
      localStorage.setItem('tanzir_layer', 'layer1');
      layerBtnLengkap.classList.add('active');
      layerBtnRingkasan.classList.remove('active');
      if (layerBtnHikmah) layerBtnHikmah.classList.remove('active');
      if (layerBtnKuiz) layerBtnKuiz.classList.remove('active');
      layerBtnLengkap.setAttribute('aria-selected', 'true');
      layerBtnRingkasan.setAttribute('aria-selected', 'false');
      if (layerBtnHikmah) layerBtnHikmah.setAttribute('aria-selected', 'false');
      if (layerBtnKuiz) layerBtnKuiz.setAttribute('aria-selected', 'false');
    }

      // Update active classes in sidebar
      document.querySelectorAll('.chapter-nav-item').forEach((item, idx) => {
        item.classList.toggle('active-chapter', idx === chIdx);
        if (idx === chIdx) item.classList.add('open');
      });

      document.querySelectorAll('.subtopic-nav-btn').forEach(btn => {
        btn.classList.remove('active-sub');
      });

      const activeChElem = document.getElementById(`nav-ch-${chIdx}`);
      if (activeChElem) {
        const activeSubBtn = activeChElem.querySelectorAll('.subtopic-nav-btn')[sIdx];
        if (activeSubBtn) activeSubBtn.classList.add('active-sub');
      }

      renderContent();
      if (navOpts && navOpts.showHero && heroCard) {
        heroCard.style.display = 'block';
      }
      if (navOpts && navOpts.scrollToTop) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (!navOpts || !navOpts.skipScroll) {
        scrollToReaderContainer();
      }
    }

    // 6. Render Reader Content
    function renderContent() {
      const ch = data.chapters[state.currentChapter];
      if (!ch) return;
      const sub = ch.subtopics[state.currentSubtopic];
      if (!sub) return;

      const rEnd = document.getElementById('readerEndQuiz');
      if (state.layer === 'layer3') {
        if (heroCard) heroCard.style.display = 'none';
        if (readerContainer) readerContainer.style.display = 'block';

        document.getElementById('chBadgePill').textContent = '💎 KOLEKSI EMAS DAKWAH';
        document.getElementById('chArabicTitle').textContent = 'درر الحكمة والدعوة';
        document.getElementById('subtopicMainTitle').textContent = 'Mutiara Hikmah & Kata-Kata Tokoh';

        const modeBadge = document.getElementById('activeModeBadge');
        modeBadge.textContent = `${allHikmahQuotes.length} Mutiara Kata (Hadis Nabi SAW + Tokoh & Pejuang)`;

        updateBookmarkBtnStatus();
        const contentBody = document.getElementById('contentBody');
        contentBody.innerHTML = '';
        if (rEnd) rEnd.innerHTML = '';
        renderHikmahView(contentBody);
        updateBottomNav();
        return;
      }

      if (state.layer === 'layer4') {
        if (heroCard) heroCard.style.display = 'none';
        if (readerContainer) readerContainer.style.display = 'block';

        document.getElementById('chBadgePill').textContent = '📝 KUIZ PENGUKUHAN';
        const arEl = document.getElementById('chArabicTitle');
        if (arEl) {
          arEl.textContent = 'اختبار التنظير والتغيير';
          arEl.style.display = 'inline-block';
        }
        document.getElementById('subtopicMainTitle').textContent = 'Kuiz Interaktif 5 Jenis — Tanẓīr al-Taghyīr';

        const modeBadge = document.getElementById('activeModeBadge');
        const totalAllQ = (window.TANZIR_QUIZ || []).length;
        modeBadge.textContent = `${totalAllQ} Soalan Seimbang (5 Jenis • Skema Jawapan Terkunci)`;

        updateBookmarkBtnStatus();
        const contentBody = document.getElementById('contentBody');
        contentBody.innerHTML = '';
        if (rEnd) rEnd.innerHTML = '';
        renderQuizDashboard(contentBody);
        updateBottomNav();
        return;
      }

      // Show hero on frontpage / opening chapter; hide on subsequent subtopics
      if (heroCard) heroCard.style.display = (state.currentChapter === 0 && state.currentSubtopic === 0) ? 'block' : 'none';
      if (readerContainer) readerContainer.style.display = 'block';

      // Banner metadata
      if (ch.number.includes('PERADABAN') || state.currentChapter === 10) {
        document.getElementById('chBadgePill').textContent = '🏛️ SUMBANGAN STRATEGIK';
      } else if (ch.number.includes('KHATIMAH') || state.currentChapter === 8) {
        document.getElementById('chBadgePill').textContent = '📜 KHATIMAH';
      } else if (ch.number.includes('EPILOG')) {
        document.getElementById('chBadgePill').textContent = '🧭 EPILOG';
      } else if (ch.number.includes('EPIGRAF')) {
        document.getElementById('chBadgePill').textContent = '🎨 EPIGRAF';
      } else {
        document.getElementById('chBadgePill').textContent = ch.number;
      }
      const arTitleEl = document.getElementById('chArabicTitle');
      if (arTitleEl) {
        if (ch.title_ar && ch.title_ar.trim() !== '') {
          arTitleEl.textContent = ch.title_ar;
          arTitleEl.style.display = 'inline-block';
        } else {
          arTitleEl.textContent = '';
          arTitleEl.style.display = 'none';
        }
      }
      if (state.currentChapter === 0) {
        if (state.currentSubtopic === 0) {
          document.getElementById('subtopicMainTitle').textContent = 'Pengenalan & Permulaan Epigraf / Kulit';
        } else if (state.currentSubtopic === 1) {
          document.getElementById('subtopicMainTitle').textContent = 'Teks Puisi Untuk Epigraf';
        } else if (state.currentSubtopic === 2) {
          document.getElementById('subtopicMainTitle').textContent = 'Huraian Makna & Falsafah Simbolisme Epigraf';
        } else {
          document.getElementById('subtopicMainTitle').textContent = sub.title;
        }
      } else {
        document.getElementById('subtopicMainTitle').textContent = sub.title;
      }

      // Sync banner chapter mode tabs
      if (btnChModeLengkap && btnChModeRingkasan) {
        btnChModeLengkap.classList.toggle('active', state.layer === 'layer1');
        btnChModeRingkasan.classList.toggle('active', state.layer === 'layer2');
        btnChModeLengkap.setAttribute('aria-selected', state.layer === 'layer1');
        btnChModeRingkasan.setAttribute('aria-selected', state.layer === 'layer2');

        const ringkasanLabelEl = btnChModeRingkasan.querySelector('.mode-label');
        if (ringkasanLabelEl) {
          ringkasanLabelEl.textContent = 'Ringkasan Subtajuk';
        }
        btnChModeRingkasan.title = `Buka Ringkasan & Fiqh Haraki: Subtajuk ${state.currentSubtopic + 1}`;
        btnChModeLengkap.title = `Buka Versi Penuh: Subtajuk ${state.currentSubtopic + 1}`;
      }

      // Sync sidebar mode pills
      document.querySelectorAll('.sidebar-pill-btn').forEach(pill => {
        const pCh = parseInt(pill.getAttribute('data-ch'), 10);
        const pMode = pill.getAttribute('data-mode');
        pill.classList.toggle('active', pCh === state.currentChapter && pMode === state.layer);
      });

      // Active layer indicator text
      const modeBadge = document.getElementById('activeModeBadge');
      const subFnCount = (sub.footnotes && sub.footnotes.length > 0) ? sub.footnotes.length : 0;
      const subDisplayNumber = state.currentSubtopic + 1;
      let cleanSubTitleForBadge = sub.title;
      if (cleanSubTitleForBadge.includes('Pengenalan & Permulaan:')) {
        cleanSubTitleForBadge = 'Pengenalan & Permulaan Bab';
      }
      const shortBadgeSubTitle = cleanSubTitleForBadge.length > 32 ? cleanSubTitleForBadge.substring(0, 30) + '...' : cleanSubTitleForBadge;

      if (state.layer === 'layer1') {
        if (state.currentChapter === 0) {
          if (state.currentSubtopic === 0) {
            modeBadge.textContent = 'Falsafah Seni Kulit Buku: Fajar Kebebasan';
          } else if (state.currentSubtopic === 1) {
            modeBadge.textContent = 'Versi Dwi-Bahasa: Sebaris Arab di Atas + Terjemahan di Bawah (12 Bait Puisi)';
          } else if (state.currentSubtopic === 2) {
            modeBadge.textContent = 'Versi Lengkap: 7 Simbolisme Utama Perubahan Politik Islam';
          } else {
            modeBadge.textContent = `Versi Lengkap (${sub.paragraphs ? sub.paragraphs.length : 0} Perenggan)`;
          }
        } else {
          const rawParas = (sub.paragraphs && sub.paragraphs.length > 0) ? sub.paragraphs : (sub.content ? sub.content.split(/\n\s*\n/) : []);
          const subParas = rawParas.map(s => (typeof s === 'string' ? s.trim() : '')).filter(s => s && !/^[\*\-]{3,}$/.test(s));
          modeBadge.textContent = `Versi Lengkap (${subParas.length} Perenggan${subFnCount > 0 ? ` & ${subFnCount} Nota Kaki` : ''})`;
        }
      } else {
        if (state.summaryScope === 'chapter') {
          modeBadge.textContent = `Ringkasan Penuh: ${ch.number} - ${ch.title}`;
        } else {
          modeBadge.textContent = `Ringkasan Subtajuk ${subDisplayNumber}: ${shortBadgeSubTitle}`;
        }
      }

      // Update bookmark status
      updateBookmarkBtnStatus();

      // Render Body according to layer
      const contentBody = document.getElementById('contentBody');
      contentBody.innerHTML = '';

      if (state.layer === 'layer1') {
        // Fungsi pembantu: render satu senarai paragraf ke dalam bekas
        function renderParasInto(paraList, container) {
          paraList.forEach(rawPara => {
            // Bersihkan sebarang simbol heading markdown mentah (cth: '## ', '### ') secara automatik
            let para = rawPara.replace(/^#{1,6}\s+/gm, '').replace(/^>\s*#{1,6}\s+/gm, '> ');
            const trimmed = para.trim();
            if (trimmed === '***' || trimmed === '---' || /^[\*\-]{3,}$/.test(trimmed)) {
              return;
            }

            // 1. Direct Custom HTML Block (e.g. Lauhah Khithathiyah Infographic)
            if (trimmed.startsWith('<div') || trimmed.startsWith('<section')) {
              const wrapper = document.createElement('div');
              wrapper.className = 'custom-html-block';
              wrapper.innerHTML = trimmed;
              container.appendChild(wrapper);
              return;
            }

            // 2. Intelligent Multi-line Grouping (Quran / Hadith / Syair Arab + Malay Translation)
            const lines = para.split('\n');
            const groups = [];
            for (let rawLine of lines) {
              const l = rawLine.trim();
              if (!l || l === '>') continue;
              const arC = (l.match(/[\u0600-\u06FF]/g) || []).length;
              const latC = (l.match(/[a-zA-Z]/g) || []).length;
              const isLineArabic = arC > 6 && arC > latC;
              const gtype = isLineArabic ? 'ar' : 'lat';
              if (groups.length === 0 || groups[groups.length - 1].type !== gtype) {
                groups.push({ type: gtype, lines: [l] });
              } else {
                groups[groups.length - 1].lines.push(l);
              }
            }

            if (groups.length > 1) {
              const isBlockquote = para.trim().startsWith('>');
              if (isBlockquote) {
                const p = document.createElement('div');
                p.className = 'quote-highlight-box';
                let innerHtml = '';
                groups.forEach(g => {
                  const cleanLines = g.lines.map(l => l.replace(/^[>\s]+/, '').trim()).filter(Boolean).join('<br>');
                  if (g.type === 'ar') {
                    innerHtml += `<div class="ar-quote-block" dir="rtl" style="display: block !important; width: 100% !important; font-family: 'Amiri', serif !important; color: var(--gold-light, #fde047) !important; font-size: 1.35rem !important; line-height: 2.2 !important; margin-bottom: 0.6rem !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important; direction: rtl !important; font-style: normal !important; unicode-bidi: isolate !important;">${cleanLines.replace(/\*\*(.*?)\*\*/g, '$1')}</div>`;
                  } else {
                    const formatted = cleanLines.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                    innerHtml += `<div class="lat-quote-block" style="display: block; font-style: italic; color: var(--text-main); font-size: 1.05rem; line-height: 1.7;">${formatSmartItalicHtml(formatted)}</div>`;
                  }
                });
                p.innerHTML = innerHtml;
                container.appendChild(p);
                return;
              }

              groups.forEach(g => {
                const pChild = document.createElement(g.type === 'ar' ? 'div' : 'p');
                const cleanLines = g.lines.map(l => l.replace(/^[>\s]+/, '').trim()).filter(Boolean).join('<br>');
                if (g.type === 'ar') {
                  pChild.className = 'arabic-text';
                  pChild.setAttribute('dir', 'rtl');
                  pChild.style.cssText = "direction: rtl !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important; font-family: 'Amiri', serif !important; display: block !important; width: 100% !important; unicode-bidi: isolate !important;";
                  pChild.innerHTML = cleanLines.replace(/\*\*(.*?)\*\*/g, '$1');
                } else {
                  pChild.className = 'quote-highlight-box';
                  const formatted = cleanLines.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                  pChild.innerHTML = formatSmartItalicHtml(formatted);
                }
                container.appendChild(pChild);
              });
              return;
            }

            const p = document.createElement('p');

            // Check if contains Arabic
            const arabicChars = (para.match(/[\u0600-\u06FF]/g) || []).length;
            const latinChars = (para.match(/[a-zA-Z]/g) || []).length;
            const isMainlyArabic = arabicChars > 0 && arabicChars >= latinChars;

            if (isMainlyArabic) {
              if (para.trim().startsWith('>')) {
                p.className = 'quote-highlight-box arabic-quote-box';
                p.setAttribute('dir', 'rtl');
                p.style.cssText = "font-family: 'Amiri', serif !important; color: var(--gold-light, #fde047) !important; font-size: 1.35rem !important; line-height: 2.2 !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important; direction: rtl !important; font-style: normal !important; display: block !important; width: 100% !important; unicode-bidi: isolate !important;";
                const cleanText = para.split('\n').map(l => l.replace(/^[>\s]+/, '').trim()).filter(Boolean).join('<br>');
                p.innerHTML = cleanText.replace(/\*\*(.*?)\*\*/g, '$1');
              } else {
                p.className = 'arabic-text';
                p.setAttribute('dir', 'rtl');
                p.style.cssText = "direction: rtl !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important; font-family: 'Amiri', serif !important; display: block !important; width: 100% !important; unicode-bidi: isolate !important;";
                const cleanText = para.split('\n').map(l => l.replace(/^[>\s]+/, '').trim()).filter(Boolean).join('<br>');
                p.innerHTML = cleanText.replace(/\*\*(.*?)\*\*/g, '$1');
              }
            } else if ((para.startsWith('### ') || (para.startsWith('**') && para.endsWith('**') && !para.includes('\n') && para.length < 130)) && !/^[\*\-]{3,}$/.test(trimmed)) {
              p.className = 'internal-subheading-card';
              const cleanHeader = para.replace(/^###\s*/, '').replace(/^\*\*/, '').replace(/\*\*$/, '').trim();
              p.innerHTML = `<span class="subheading-accent" aria-hidden="true"></span><span class="subheading-title">${cleanHeader}</span>`;
            } else if (para.trim().startsWith('>') || para.startsWith('«')) {
              const cleanQuote = para.split('\n').map(l => l.replace(/^[>\s]+/, '').trim()).filter(Boolean).join('<br>');
              if (!cleanQuote) {
                return; // Abaikan jika kotak quote kosong tanpa teks
              }
              const pQuote = document.createElement('div');
              pQuote.className = 'quote-highlight-box';
              pQuote.innerHTML = formatQuoteText(cleanQuote);
              container.appendChild(pQuote);
              return;
            } else if (para.trim().endsWith(':')) {
              p.className = 'intro-lead-in';
              const cleanText = para.replace(/^[>\s]+/, '').trim();
              p.innerHTML = formatSmartItalicHtml(cleanText);
            } else {
              // Check for numbered list item (e.g. 1. **Dua Peringkat...:** Penjelasan...)
              const numMatch = para.match(/^(\d+)\.\s+\*\*(.*?)\*\*:?\s*(.*)$/);
              if (numMatch) {
                p.className = 'numbered-item-card';
                const titleHtml = formatSmartItalicHtml(numMatch[2]);
                let descHtml = formatSmartItalicHtml(numMatch[3].replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'));
                p.innerHTML = `
                <div class="num-card-badge">${numMatch[1]}</div>
                <div class="num-card-content">
                  <div class="num-card-title">${titleHtml}</div>
                  <div class="num-card-desc">${descHtml}</div>
                </div>
              `;
              } else {
                // Standard paragraph with markdown formatting (bold, italic)
                const bolded = para.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                p.innerHTML = formatSmartItalicHtml(bolded);
              }
            }
            container.appendChild(p);
          });
        } // akhir renderParasInto()

        // ==================== RENDER KANDUNGAN LAYER 1 ====================
        if (state.currentChapter === 0) {
          // ============================================================
          // KHUSUS BAHAGIAN EPIGRAF / KULIT: 3 SUBTOPIK TEPAT
          // ============================================================

          if (state.currentSubtopic === 0) {
            // --- SUBTOPIK 1: Pengenalan & Permulaan Epigraf / Kulit (Gambar Kulit di Sebelah Kanan) ---
            const heroWrap = document.createElement('div');
            heroWrap.className = 'epigraf-hero-layout';
            heroWrap.innerHTML = `
            <div class="epigraf-text-col">
              <div class="epigraf-badge-row">
                <span class="epigraf-badge-gold">🎨 FALSAFAH SENI KULIT BUKU</span>
              </div>
              <h2 class="epigraf-title">Falsafah Seni Kulit Buku: <em>Fajar Kebebasan</em></h2>
              <div class="epigraf-title-ar" dir="rtl">غِلاَفُ الكِتَابِ وَفَلْسَفَةُ اللَّوْحَةِ التَّجْرِيدِيَّة</div>

              <div class="epigraf-info-card">
                <div class="info-row"><span class="info-lbl">Tajuk Karya:</span> <span class="info-val"><strong>Tanẓīr al-Taghyīr</strong> (تَنْظِيرُ التَّغْيِيرِ)</span></div>
                <div class="info-row"><span class="info-lbl">Pengarang Asal:</span> <span class="info-val">Asy-Syeikh Muhammad Ahmad ar-Rasyid (رحمه الله)</span></div>
                <div class="info-row"><span class="info-lbl">Sentuhan Seni:</span> <span class="info-val">Lukisan Kanvas Abstrak Ciptaan Al-Rasyid Sendiri</span></div>
                <div class="info-row"><span class="info-lbl">Wawasan Siyasah:</span> <span class="info-val">Membina Teori Integrasi Perubahan Politik Islam</span></div>
              </div>

              <div class="epigraf-description">
                <p>Kulit buku <em>Tanẓīr al-Taghyīr</em> bukanlah sekadar hiasan grafik biasa, sebaliknya merupakan <strong>sentuhan seni dan lukisan kanvas abstrak ciptaan tangan Asy-Syeikh Muhammad Ahmad ar-Rasyid rahimahullah sendiri</strong> bagi menzahirkan teori integrasi perubahan politik Islam secara visual.</p>
                
                <p>Lukisan ini sarat dengan simbolisme perjuangan: pertembungan antara kegelapan rejim tirani (<em>Al-Qā' al-Dākin</em>) dengan fajar kebebasan nan menghijau (<em>Bahjat al-Ghad al-Akhḍar</em>), yang ditebus dengan darah pengorbanan (<em>Al-Thaman al-Aḥmar</em>) dan digerakkan oleh angkatan pemuda merdeka melalui pendekatan damai berakhlak (<em>Al-Farāsyāt al-Silmiyyah</em>).</p>
                
                <p>Bagi menghuraikan makna di sebalik lukisan ini, Syeikh al-Rasyid telah mengalunkan <strong>12 bait puisi epigraf</strong> berima tinggi dan membongkar <strong>8 falsafah simbolisme</strong> kebangkitan umat.</p>
              </div>

              <div class="epigraf-btn-group">
                <button type="button" class="epigraf-jump-btn btn-primary" id="btnGoToPuisi1">
                  <span>📜 2. Teks Puisi Untuk Epigraf (Dwi-Bahasa)</span>
                  <span class="jump-arrow">→</span>
                </button>
                <button type="button" class="epigraf-jump-btn btn-secondary" id="btnGoToFalsafah1">
                  <span>🔍 3. Huraian Falsafah Simbolisme</span>
                  <span class="jump-arrow">→</span>
                </button>
              </div>
            </div>

            <div class="epigraf-image-col">
              <div class="epigraf-cover-frame">
                <img src="./images/cover_revitalized_vibrant_tanzir.jpg" alt="Kulit Rasmi Tanẓīr al-Taghyīr - Lukisan Abstrak Syeikh al-Rasyid" class="epigraf-cover-img" />
                <div class="epigraf-cover-caption">
                  <span class="caption-badge">KULIT RASMI MANUSKRIP</span>
                  <div class="caption-title">Fajar Kebebasan (شمس الحرية)</div>
                  <p class="caption-desc">Lukisan kanvas abstrak ciptaan tangan Asy-Syeikh Muhammad Ahmad ar-Rasyid (رحمه الله)</p>
                </div>
              </div>
            </div>
          `;
            contentBody.appendChild(heroWrap);

            // Pautan klik pantas ke subtopik 2 dan 3
            const b1 = heroWrap.querySelector('#btnGoToPuisi1');
            if (b1) b1.addEventListener('click', () => navigateTo(0, 1));
            const b2 = heroWrap.querySelector('#btnGoToFalsafah1');
            if (b2) b2.addEventListener('click', () => navigateTo(0, 2));

          } else if (state.currentSubtopic === 1) {
            // --- SUBTOPIK 2: Teks Puisi Untuk Epigraf (Interlinear Dwi-Bahasa Arab & Terjemahan) ---
            const banner = document.createElement('div');
            banner.className = 'bilingual-notice-card';
            banner.innerHTML = `
            <div class="bilingual-notice-icon">✨</div>
            <div class="bilingual-notice-content">
              <h4 class="bilingual-notice-title">Teks Puisi Untuk Epigraf (Dwi-Bahasa Sebaris demi Sebaris)</h4>
              <p class="bilingual-notice-desc">Teks asal Bahasa Arab di baris atas (kanan) • Terjemahan puitis sastera tinggi tepat di bawahnya (kiri) untuk memudahkan perbandingan makna dan pemahaman segera.</p>
            </div>
          `;
            contentBody.appendChild(banner);

            const listWrap = document.createElement('div');
            listWrap.className = 'bilingual-interlinear-wrapper';

            const epigrafVerses = [
              {
                type: 'basmalah',
                ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
                ms: 'Dengan nama Allah, Maha Pemurah, Maha Penyayang.'
              },
              {
                type: 'lead',
                tag: 'Latar Belakang Karya',
                ar: 'الغِلاَفُ مِنْ فَنِّ الرَّاشِد . . عَلَى خَلْفِيَّةٍ تَجْرِيدِيَّة',
                ms: 'Rekaan kulit buku ini merupakan sentuhan seni ciptaan al-Rasyid . . berlatarbelakangkan kanvas abstrak,'
              },
              {
                type: 'lead',
                tag: 'Isyarat Perlambangan',
                ar: 'وَالإِيمَاءُ يَكْمُنُ فِي أَنَّ :',
                ms: 'Dan isyarat perlambangannya tersurat pada hakikat bahawa:'
              },
              {
                num: 1,
                tag: 'Bait 1',
                ar: 'شَمْسَ الحُرِّيَّةِ تَرْتَفِعُ . .',
                ms: 'Mentari kebebasan kian meninggi di ufuk nan luas . .'
              },
              {
                num: 2,
                tag: 'Bait 2',
                ar: 'بَعْدَ أَنْ أَدَّتِ الثَّمَنَ الأَحْمَرَ . .',
                ms: 'Sesudah dilunaskan tebusan merah darah pengorbanan . .'
              },
              {
                num: 3,
                tag: 'Bait 3',
                ar: 'فَبَدَتْ بَهْجَةُ الغَدِ الأَخْضَرِ . .',
                ms: 'Maka merekahlah keindahan hari esok yang menghijau mekar . .'
              },
              {
                num: 4,
                tag: 'Bait 4',
                ar: 'تُنْسِينَا أَيَّامَ القَاعِ الدَّاكِنِ . .',
                ms: 'Memadamkan ingatan derita hari-hari kelam di dasar jurang kezaliman . .'
              },
              {
                num: 5,
                tag: 'Bait 5',
                ar: 'وَحُشُودُ الشَّبَابِ الحُرِّ تَدْفَعُ قَدَرَ السُّوءِ بِقَدَرِ الخَيْرِ . .',
                ms: 'Dan gelombang angkatan pemuda yang merdeka, mara menolak takdir keburukan dengan takdir kebaikan . .'
              },
              {
                num: 6,
                tag: 'Bait 6',
                ar: 'وَمُفْرَدَاتٌ كَثِيرَةٌ أَظْهَرَهَا الزَّمَانُ أَوِ المَكَانُ تَشَابَكَتْ . .',
                ms: 'Serta himpunan faktor yang dizahirkan oleh putaran masa dan ruang saling bertaut padu . .'
              },
              {
                num: 7,
                tag: 'Bait 7',
                ar: 'فَكَانَتِ العَاصِفَةُ . . وَمَا تَزَالُ مُسْتَمِرَّةً',
                ms: 'Maka meletuslah taufan kebangkitan . . yang badainya masih terus bergelora!'
              },
              {
                num: 8,
                tag: 'Bait 8',
                ar: 'وَالحَاكِمُ الفَاشِلُ يَجْلِسُ عَلَى كُرْسِيٍّ انْكَسَرَتْ قَوَائِمُهُ غَيْرَ وَاحِدَةٍ . .',
                ms: 'Sedang sang penguasa yang gagal, masih terduduk kaku di atas takhta yang telah patah kakinya, bukan hanya satu . .'
              },
              {
                num: 9,
                tag: 'Bait 9',
                ar: 'فَهُوَ يَتَشَبَّثُ ، وَكَانَ قَدْ عَتَّمَ نَوَافِذَهُ لَا يُرِيدُ أَنْ يَرَى الوَاقِعَ . .',
                ms: 'Dia terus berpaut cemas dalam ketakutan, padahal dialah dahulu yang sengaja menggelapkan jendela istananya, kerana enggan menatap kenyataan realiti . .'
              },
              {
                num: 10,
                tag: 'Bait 10',
                ar: 'فَفَجَأَهُ ارْتِفَاعُ البَدْرِ وَالفَرَاشَاتُ السِّلْمِيَّةُ . .',
                ms: 'Lalu tiba-tiba dia dikejutkan oleh terbitnya purnama gemilang, dan kepakan lembut rama-rama putih kedamaian . .'
              },
              {
                num: 11,
                tag: 'Bait 11',
                ar: 'وَسَطَعَ النَّجْمُ . .',
                ms: 'Serta benderangnya sinaran bintang kejora di langit malam . .'
              },
              {
                num: 12,
                tag: 'Bait 12',
                ar: 'فَفَغَرَ الخَاسِرُ فَاهُ . . وَلَاتَ سَاعَةَ مَنْدَمٍ',
                ms: 'Maka terngangalah mulut sang pecundang dalam kekufuran dan kelu . . tatkala saat itu sudah bukan lagi masa untuk menyesal!'
              }
            ];

            epigrafVerses.forEach(item => {
              const card = document.createElement('div');
              card.className = `bilingual-verse-card ${item.type ? item.type + '-card' : ''}`;

              let tagHtml = '';
              if (item.tag) {
                tagHtml = `<div class="bilingual-verse-badge-row"><span class="bilingual-verse-badge">${item.tag}</span></div>`;
              }

              card.innerHTML = `
              ${tagHtml}
              <div class="bilingual-arabic-row" dir="rtl">
                <span class="bilingual-lang-tag ar-tag">AR</span>
                <p class="bilingual-text-arabic">${item.ar}</p>
              </div>
              <div class="bilingual-interlinear-divider"></div>
              <div class="bilingual-malay-row">
                <span class="bilingual-lang-tag ms-tag">BM</span>
                <p class="bilingual-text-malay">${item.ms}</p>
              </div>
            `;
              listWrap.appendChild(card);
            });

            contentBody.appendChild(listWrap);

            // Kad Navigasi ke Huraian Falsafah Simbolisme (Subtopik 3)
            const nextNavCard = document.createElement('div');
            nextNavCard.className = 'bilingual-next-jump-card';
            nextNavCard.innerHTML = `
            <div class="next-jump-info">
              <span class="next-jump-label">Seterusnya Dalam Bahagian Ini</span>
              <h4 class="next-jump-title">3. Huraian Makna & Falsafah Simbolisme Epigraf</h4>
              <p class="next-jump-desc">Ketahui 7 perlambangan falsafah mendalam di sebalik Fajar Kebebasan, Rama-rama Putih, dan Runtuhnya Takhta Taghut.</p>
            </div>
            <button type="button" class="next-jump-btn" id="btnJumpToFalsafah">
              <span>Buka Huraian Falsafah</span>
              <span class="jump-arrow">→</span>
            </button>
          `;
            contentBody.appendChild(nextNavCard);

            const btnJump = nextNavCard.querySelector('#btnJumpToFalsafah');
            if (btnJump) {
              btnJump.addEventListener('click', () => {
                navigateTo(0, 2); // Subtopik 3 (index 2)
              });
            }

          } else if (state.currentSubtopic === 2) {
            // --- SUBTOPIK 3: Huraian Makna & Falsafah Simbolisme Epigraf ---
            if (sub.paragraphs && sub.paragraphs.length > 0) {
              renderParasInto(sub.paragraphs, contentBody);
            }

            // Kad Navigasi ke Bab Seterusnya: Mukadimah
            const nextChCard = document.createElement('div');
            nextChCard.className = 'bilingual-next-jump-card';
            nextChCard.innerHTML = `
            <div class="next-jump-info">
              <span class="next-jump-label">Selesai Bahagian Epigraf</span>
              <h4 class="next-jump-title">Teruskan Membaca: MUKADIMAH KITAB</h4>
              <p class="next-jump-desc">Masuki wacana ilmiah induk Asy-Syeikh Muhammad Ahmad ar-Rasyid mengenai Teori Integrasi Perubahan Politik Islam.</p>
            </div>
            <button type="button" class="next-jump-btn" id="btnJumpToMukadimah">
              <span>Buka Mukadimah</span>
              <span class="jump-arrow">→</span>
            </button>
          `;
            contentBody.appendChild(nextChCard);

            const btnMukadimah = nextChCard.querySelector('#btnJumpToMukadimah');
            if (btnMukadimah) {
              btnMukadimah.addEventListener('click', () => {
                navigateTo(1, 0); // Mukadimah (Ch 1, Sub 0)
              });
            }
          }

        } else {
          // --- BAB-BAB LAIN (MUKADIMAH, BAB 1–6, KHATIMAH, EPILOG) ---
          if (sub.paragraphs && sub.paragraphs.length > 0) {
            renderParasInto(sub.paragraphs, contentBody);
          } else if (sub.content) {
            const splitParas = sub.content.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
            renderParasInto(splitParas, contentBody);
          } else {
            contentBody.innerHTML = '<p class="text-muted">Tiada teks lanjutan bagi bahagian ini.</p>';
          }
        }

        // ==================== SUBTOPIC FOOTNOTES SECTION (AL-MUNTALAQ DESIGN) ====================
        if (sub.footnotes && sub.footnotes.length > 0) {
          const fnSection = document.createElement('div');
          fnSection.className = 'chapter-footnotes-section';
          fnSection.id = 'chapterFootnotes';

          fnSection.innerHTML = `
            <div class="footnotes-title-bar">
              <div class="fn-title-group">
                <div class="fn-title-icon-wrap" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                  </svg>
                </div>
                <div class="fn-title-text">
                  <h4>Nota Kaki & Rujukan Ilmiah</h4>
                  <span class="fn-arabic-subtitle">المراجع والهوامش</span>
                </div>
              </div>
              <span class="fn-total-pill">${sub.footnotes.length} Rujukan</span>
            </div>
            <div class="footnotes-list-box">
              ${sub.footnotes.map(fn => {
            const fId = (typeof fn === 'object' && fn !== null) ? fn.id : fn;
            let fText = (typeof fn === 'object' && fn !== null) ? (fn.text || '') : '';
            if (!fText && ch.footnotes) {
              const found = ch.footnotes.find(f => (typeof f === 'object' ? f.id : f) == fId);
              if (found) fText = (typeof found === 'object') ? found.text : found;
            }
            const bolded = fText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            const formattedBody = formatSmartItalicHtml(bolded);
            return `
                <div id="fn-item-${fId}" class="footnote-card">
                  <div class="fn-card-topbar">
                    <button type="button" class="fn-card-badge-btn" data-fn-id="${fId}" aria-label="Kembali ke perenggan [${fId}] untuk sambung bacaan" title="Kembali ke perenggan [${fId}] (Klik untuk sambung bacaan)">
                      <span class="fn-islamic-star" aria-hidden="true">❖</span>
                      <svg class="fn-badge-arrow" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M7.5 5L2.5 10L7.5 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M2.5 10H13.5C15.7091 10 17.5 11.7909 17.5 14V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                      <span class="fn-card-badge-num">[${fId}]</span>
                    </button>
                  </div>
                  <div class="fn-card-body">${formattedBody}</div>
                </div>
              `;
          }).join('')}
            </div>
          `;

          contentBody.appendChild(fnSection);

          // 1. Attach interactive Click Handlers on in-text Footnote Citations (.fn-ref) (Atas-Bawah)
          contentBody.querySelectorAll('.fn-ref').forEach(el => {
            const fnId = el.getAttribute('data-fn-id');
            if (!el.id) {
              el.id = `fnref-${fnId}`;
            }
            el.setAttribute('role', 'button');
            el.setAttribute('tabindex', '0');
            el.title = el.getAttribute('title') || `Lihat Nota Kaki [${fnId}]`;

            el.addEventListener('keydown', (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                el.click();
              }
            });
            el.addEventListener('click', (e) => {
              e.preventDefault();
              const targetFn = document.getElementById(`fn-item-${fnId}`);
              if (targetFn) {
                targetFn.scrollIntoView({ behavior: 'smooth', block: 'center' });
                targetFn.classList.remove('fn-highlight');
                void targetFn.offsetWidth; // trigger reflow for animation
                targetFn.classList.add('fn-highlight');
                setTimeout(() => targetFn.classList.remove('fn-highlight'), 3000);
              }
              const fnData = sub.footnotes ? sub.footnotes.find(f => (typeof f === 'object' ? f.id : f) == fnId) : null;
              let toastText = (fnData && typeof fnData === 'object') ? fnData.text : '';
              if (!toastText && ch.footnotes) {
                const foundCh = ch.footnotes.find(f => (typeof f === 'object' ? f.id : f) == fnId);
                if (foundCh) toastText = (typeof foundCh === 'object') ? foundCh.text : foundCh;
              }
              if (toastText) {
                showToast(`[${fnId}] ${toastText.replace(/\*/g, '')}`);
              }
            });
          });

          // 2. Attach Click Handlers to the Left Badge Button (.fn-card-badge-btn) to jump back to text (Bawah-Atas)
          contentBody.querySelectorAll('.fn-card-badge-btn, .fn-back-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
              e.preventDefault();
              const fnId = btn.getAttribute('data-fn-id');
              const targetRef = document.getElementById(`fnref-${fnId}`) || contentBody.querySelector(`.fn-ref[data-fn-id="${fnId}"]`);
              if (targetRef) {
                targetRef.scrollIntoView({ behavior: 'smooth', block: 'center' });

                // Denyutan warna emas/hijau pada nombor rujukan dalam perenggan
                targetRef.classList.remove('fn-ref-return-highlight');
                void targetRef.offsetWidth; // trigger reflow
                targetRef.classList.add('fn-ref-return-highlight');
                setTimeout(() => targetRef.classList.remove('fn-ref-return-highlight'), 3200);

                // Kilauan lembut pada perenggan agar mudah menyambung bacaan
                const parentBlock = targetRef.closest('.reader-paragraph, .reader-quran-box, .quote-highlight-box, .arabic-text, p');
                if (parentBlock) {
                  parentBlock.classList.remove('para-return-glow');
                  void parentBlock.offsetWidth;
                  parentBlock.classList.add('para-return-glow');
                  setTimeout(() => parentBlock.classList.remove('para-return-glow'), 2500);
                }

                showToast(`Kembali ke perenggan [${fnId}] • Sila sambung bacaan 📖`);
              } else {
                showToast(`Perenggan rujukan [${fnId}] tidak ditemui pada paparan ini.`);
              }
            });
          });
        }
      } else {
        // LAYER 2: Structured Exclusive Summary
        const summaryBox = document.createElement('div');
        summaryBox.className = 'summary-container';

        const isSubScope = (state.summaryScope !== 'chapter');
        let summaryRaw = '';

        if (isSubScope) {
          summaryRaw = (sub && ((sub.summary && sub.summary.trim() !== '') ? sub.summary : sub.ringkasan))
            || (ch && ch.summary && ch.summary.trim() !== '' ? ch.summary : '');
        } else {
          summaryRaw = (ch && ch.summary && ch.summary.trim() !== '')
            ? ch.summary
            : (sub && ((sub.summary && sub.summary.trim() !== '') ? sub.summary : sub.ringkasan) || '');
        }

        // Scope Switcher Toolbar handled inside summaryBox.innerHTML

        if (summaryRaw && summaryRaw.trim() !== '') {
          // Padamkan sebarang baki Halaman Asal atau rujukan muka surat secara mutlak
          let html = summaryRaw
            .replace(/[ \t]*\|[ \t]*Halaman\s+Asal[ \t\d–—\-]+/gi, '')
            .replace(/[ \t]*\(Halaman\s+Asal[ \t\d–—\-]+\)/gi, '')
            .replace(/Halaman\s+Asal[ \t\d–—\-]+/gi, '')
            .replace(/[ \t]*\(MS\s+[\d\s–—\-]+\)/gi, '');

          // Helper: Format hanya perkataan Arab dengan Amiri Gold tanpa membuang jarak perkataan Latin
          const formatArabicInlineAmiri = (str, fontSize = '1.25em') => {
            const arRegex = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u064B-\u0652]+(?:\s+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u064B-\u0652]+)*/g;
            return str.replace(arRegex, function (ar) {
              if (!/[\u0600-\u06FF]/.test(ar)) return ar;
              return `<span class="arabic-text-amiri-gold" dir="rtl" style="font-family: 'Amiri', serif !important; color: var(--gold-light, #fde047) !important; font-style: normal !important; font-weight: 700 !important; font-size: ${fontSize} !important; display: inline-block;">${ar.trim()}</span>`;
            });
          };

          // Format subheaders bertanda ### *(Tajuk Transliterasi - Teks Arab)*
          // Asingkan teks Arab supaya fon Amiri Gold, TEGAK (tidak condong/italic)
          html = html.replace(/^###\s*\*?\((.*?)\)\*?\s*$/gm, function (match, inner) {
            let cleanInner = inner.replace(/[ \t]*\|[ \t]*Halaman\s+Asal[ \t\d–—\-]+/gi, '');
            let formattedInner = formatArabicInlineAmiri(cleanInner, '1.25em');
            return `<div class="summary-subheading-banner"><span class="subheading-banner-icon">🎯</span> <span class="subheading-banner-text">${formattedInner}</span></div>`;
          });

          html = html.replace(/^###\s*(.*?)$/gm, function (match, inner) {
            let cleanInner = inner.replace(/[ \t]*\|[ \t]*Halaman\s+Asal[ \t\d–—\-]+/gi, '');
            let formattedInner = formatArabicInlineAmiri(cleanInner, '1.25em');
            return '<h4 style="color: var(--gold-light, #fde047); margin-top: 1.2rem; margin-bottom: 0.4rem; font-size: 1.05rem; font-weight: 700;">' + formattedInner + '</h4>';
          });

          // Format bold
          html = html.replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--gold-light);">$1</strong>');

          // Format italic sambil melindungi teks Arab agar TIDAK menjadi condong dan TIDAK memakan bullet '*' di pangkal baris
          html = html.replace(/(?<!\*)\*(?!\s)([^\*\r\n]+?)(?<!\s)\*(?!\*)/g, function (match, p1) {
            if (/[\u0600-\u06FF]/.test(p1)) {
              return formatArabicInlineAmiri(p1, '1.15em');
            }
            return '<em>' + p1 + '</em>';
          });

          // Convert bullet list lines, numbered lists, and Kunci Amal callout
          const lines = html.split('\n');
          let inList = false;
          let inOrderedList = false;
          let formattedLines = [];

          for (let i = 0; i < lines.length; i++) {
            let tr = lines[i].trim();
            // Abaikan sebarang tanda pemisah --- agar ringkasan bersih dan 'clear'
            if (!tr || tr === '---' || tr === '–' || tr === '—' || tr.startsWith('---') || /^[-_–—\s]{3,}$/.test(tr)) {
              continue;
            }

            // Handle Kunci Amal Callout Box
            if (tr.includes('🔑') || tr.toLowerCase().includes('kunci amal')) {
              if (inList) {
                formattedLines.push('</ul>');
                inList = false;
              }
              if (inOrderedList) {
                formattedLines.push('</ol>');
                inOrderedList = false;
              }
              // Buang semua lambang kunci dari teks badan agar hanya 1 lambang kunci dipamerkan pada ikon kotak
              let cleanKunci = tr.replace(/🔑/gu, '').replace(/^<em[^>]*>\s*<\/em>/gi, '').replace(/^[•\*\-\s•]+/, '').trim();
              formattedLines.push(`
              <div class="summary-kunci-amal-box">
                <span class="kunci-amal-icon">🔑</span>
                <div class="kunci-amal-body">${cleanKunci}</div>
              </div>
            `);
              continue;
            }

            // Handle Blockquote (Petikan Kata Hikmah: Arab RTL & Ungkapan Rumi LTR)
            if (tr.startsWith('&gt;') || tr.startsWith('>')) {
              if (inList) {
                formattedLines.push('</ul>');
                inList = false;
              }
              if (inOrderedList) {
                formattedLines.push('</ol>');
                inOrderedList = false;
              }

              // Himpun semua baris petikan yang berurutan dalam satu blok
              const quoteLines = [];
              while (i < lines.length && (lines[i].trim().startsWith('&gt;') || lines[i].trim().startsWith('>'))) {
                let cur = lines[i].trim();
                let clean = cur.replace(/^(&gt;|>)\s*/, '').trim();
                clean = clean.replace(/^<strong[^>]*>(.*)<\/strong>$/i, '$1');
                if (clean) quoteLines.push(clean);
                i++;
              }
              i--; // undur satu langkah untuk diselaraskan dengan i++ gelung luar

              if (quoteLines.length === 0) continue;

              // Semak jumlah aksara Arab vs Latin dalam keseluruhan petikan
              let totAr = 0;
              let totLat = 0;
              quoteLines.forEach(line => {
                totAr += (line.match(/[\u0600-\u06FF]/g) || []).length;
                totLat += (line.match(/[a-zA-Z]/g) || []).length;
              });

              const isPureArabic = totAr > 10 && totLat < 5;

              if (isPureArabic) {
                formattedLines.push(`
                <div class="summary-arabic-quote-box" dir="rtl" style="direction: rtl !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important;">
                  <span class="arabic-text-amiri-gold" dir="rtl" style="direction: rtl !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important; display: block !important; width: 100% !important;">${quoteLines.join('<br>')}</span>
                </div>
              `);
              } else {
                // UNGKAPAN RUMI: Kotak Kuning / Gold dengan margin dari kiri ke kanan (LTR)
                const boxParts = [];
                quoteLines.forEach(ql => {
                  const arC = (ql.match(/[\u0600-\u06FF]/g) || []).length;
                  const latC = (ql.match(/[a-zA-Z]/g) || []).length;

                  if (arC > 8 && arC > latC) {
                    // Baris bait Arab dalam petikan dwi-bahasa
                    boxParts.push(`<div class="summary-quote-ar" dir="rtl" style="direction: rtl !important; text-align: right !important; font-family: 'Amiri', serif !important; color: var(--gold-light, #fde047) !important; font-size: 1.35rem !important; line-height: 2.2 !important; margin: 0.5rem 0 !important; font-style: normal !important; unicode-bidi: isolate !important;">${ql}</div>`);
                  } else if (ql.startsWith('—') || ql.startsWith('--') || ql.startsWith('&mdash;')) {
                    // Baris sandaran pengarang (Attribution)
                    boxParts.push(`<div class="summary-quote-author" style="margin-top: 0.6rem; font-style: normal !important; font-weight: 700; color: var(--gold-light, #fde047); font-size: 0.95rem; text-align: left !important; direction: ltr !important;">${ql}</div>`);
                  } else {
                    // Baris ungkapan rumi (LTR - margin kiri ke kanan)
                    boxParts.push(`<div class="summary-quote-rumi-line" style="margin-bottom: 0.45rem; text-align: left !important; text-align-last: left !important; direction: ltr !important; line-height: 1.75; font-style: italic;">${ql}</div>`);
                  }
                });

                formattedLines.push(`
                <div class="summary-rumi-quote-box" dir="ltr" style="direction: ltr !important; text-align: left !important; text-align-last: left !important; -webkit-text-align-last: left !important; margin: 1.2rem 0 !important; padding: 1.1rem 1.45rem !important; border-left: 4px solid var(--gold-primary, #d4af37) !important; border-right: 1px solid rgba(212, 175, 55, 0.35) !important; border-top: 1px solid rgba(212, 175, 55, 0.35) !important; border-bottom: 1px solid rgba(212, 175, 55, 0.35) !important; background: rgba(212, 175, 55, 0.08) !important; border-radius: 10px !important; font-family: 'Plus Jakarta Sans', sans-serif !important; color: var(--text-main, #f8fafc) !important; font-size: 1.02rem !important; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.25) !important;">
                  ${boxParts.join('')}
                </div>
              `);
              }
              continue;
            }

            // Handle Numbered List (e.g. 1. 2. 3.)
            const numMatch = tr.match(/^(\d+)[\.\)]\s*(.*)$/);
            if (numMatch) {
              if (inList) {
                formattedLines.push('</ul>');
                inList = false;
              }
              if (!inOrderedList) {
                formattedLines.push('<ol class="summary-ordered-list">');
                inOrderedList = true;
              }
              formattedLines.push(`<li>${numMatch[2]}</li>`);
              continue;
            }

            // Handle Bullet List
            if (tr.startsWith('* ') || tr.startsWith('- ') || tr.startsWith('• ') || tr.startsWith('\u2022 ')) {
              if (inOrderedList) {
                formattedLines.push('</ol>');
                inOrderedList = false;
              }
              if (!inList) {
                formattedLines.push('<ul class="summary-list" style="margin: 0.8rem 0; padding-left: 1.5rem; line-height: 1.8;">');
                inList = true;
              }
              let itemText = tr.replace(/^[\*\-•\u2022]\s*/, '');
              formattedLines.push(`<li style="margin-bottom: 0.6rem;">${itemText}</li>`);
              continue;
            }

            // Standalone / Paragraph
            if (inList) {
              formattedLines.push('</ul>');
              inList = false;
            }
            if (inOrderedList) {
              formattedLines.push('</ol>');
              inOrderedList = false;
            }

            if (tr) {
              const arChars = (tr.match(/[\u0600-\u06FF]/g) || []).length;
              if (arChars > 8 && arChars >= (tr.match(/[a-zA-Z]/g) || []).length) {
                formattedLines.push(`
                <div class="summary-arabic-quote-box" dir="rtl" style="direction: rtl !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important;">
                  <span class="arabic-text-amiri-gold" dir="rtl" style="direction: rtl !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important; display: block !important; width: 100% !important;">${tr}</span>
                </div>
              `);
              } else {
                formattedLines.push(`<p style="margin-bottom: 0.75rem; line-height: 1.75;">${tr}</p>`);
              }
            }
          }
          if (inList) formattedLines.push('</ul>');
          if (inOrderedList) formattedLines.push('</ol>');

          let finalHtml = formattedLines.join('\n');

          const subDisplayNumber = state.currentSubtopic + 1;
          let displaySubTitle = sub.title;
          if (displaySubTitle.includes('Pengenalan & Permulaan:')) {
            displaySubTitle = 'Pengenalan & Permulaan Bab';
          }
          const cleanChName = ch.title.replace(/^BAB\s+\d+:\s*/i, '').replace(/^MUKADIMAH:\s*/i, '').trim();

          summaryBox.innerHTML = `
          <div class="summary-scope-toggle-bar" style="margin-bottom: 1.2rem;">
            <button class="summary-scope-btn ${isSubScope ? 'active' : ''}" id="btnScopeSubtopic" type="button" title="Papar ringkasan khusus subtajuk ini sahaja">
              <span class="scope-icon">📌</span>
              <span class="scope-label">Ringkasan Subtajuk Ini</span>
            </button>
            <button class="summary-scope-btn ${!isSubScope ? 'active' : ''}" id="btnScopeChapter" type="button" title="Papar ringkasan penuh dan menyeluruh satu bab">
              <span class="scope-icon">📚</span>
              <span class="scope-label">Ringkasan Penuh Bab</span>
            </button>
          </div>
          <div class="summary-card" style="background: rgba(5, 46, 22, 0.35); border: 1px solid rgba(16, 185, 129, 0.3); border-left: 4px solid var(--gold-primary); border-radius: 14px; padding: 1.5rem; margin-bottom: 1.5rem; box-shadow: 0 4px 20px rgba(0,0,0,0.25);">
            <div style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 1.15rem; border-bottom: 1px solid rgba(16, 185, 129, 0.25); padding-bottom: 0.95rem;">
              <span style="font-size: 1.8rem; line-height: 1.1;">⚡</span>
              <div style="flex: 1;">
                <div style="display: inline-flex; align-items: center; gap: 6px; margin-bottom: 5px;">
                  <span style="background: rgba(212, 175, 55, 0.18); color: var(--gold-light, #f5c542); font-size: 0.76rem; font-weight: 700; padding: 2px 8px; border-radius: 6px; letter-spacing: 0.5px; border: 1px solid rgba(212, 175, 55, 0.35);">
                    ${ch.number ? ch.number.toUpperCase() : 'BAB'} • SUBTAJUK ${subDisplayNumber}
                  </span>
                </div>
                <h3 style="margin: 0; color: var(--gold-light, #f5c542); font-size: 1.2rem; font-family: 'Outfit', sans-serif; font-weight: 700; line-height: 1.4;">
                  INTISARI &amp; FIQH HARAKI: SUBTAJUK ${subDisplayNumber} — ${displaySubTitle.toUpperCase()}
                </h3>
                <small style="color: var(--gold-light, #fde047); font-weight: 500; font-size: 0.86rem; display: block; margin-top: 5px;">
                  ${ch.number}: ${cleanChName} — Fiqh Tarbiah &amp; Pemangkin Pelembut Jiwa
                </small>
              </div>
            </div>
            <div style="color: var(--text-main); font-size: 0.98rem;">
              ${finalHtml}
            </div>
            ${isSubScope ? `
            <div class="summary-footer-nav">
              <button class="summary-nav-btn" id="btnPrevSubSummary" ${state.currentSubtopic > 0 ? '' : 'disabled'} title="Pergi ke ringkasan subtajuk sebelumnya">
                <span>«</span> Subtajuk Sebelumnya
              </button>
              <button class="summary-jump-btn" id="btnJumpToFullText" title="Buka huraian penuh subtajuk ini dalam kitab">
                <span>📖</span> Baca Teks Penuh Subtajuk Ini
              </button>
              <button class="summary-nav-btn" id="btnNextSubSummary" ${state.currentSubtopic < ch.subtopics.length - 1 ? '' : 'disabled'} title="Pergi ke ringkasan subtajuk seterusnya">
                Subtajuk Seterusnya <span>»</span>
              </button>
            </div>
            ` : ''}
          </div>
        `;
        } else {
          summaryBox.innerHTML = `
          <div style="text-align: center; padding: 2.5rem 1rem;">
            <p style="color: var(--gold-light); font-weight: 600; font-size: 1.1rem;">⚡ Ringkasan Eksklusif Sedang Dikemas Kini</p>
            <p style="color: var(--text-muted); font-size: 0.92rem; margin-top: 0.5rem;">Sahabat boleh meneliti versi penuh (Layer 1) sementara intisari dimantapkan sepenuhnya.</p>
          </div>
        `;
        }
        contentBody.appendChild(summaryBox);

        // Event listeners for scope toggle buttons
        const btnScopeSub = summaryBox.querySelector('#btnScopeSubtopic');
        const btnScopeCh = summaryBox.querySelector('#btnScopeChapter');
        if (btnScopeSub) {
          btnScopeSub.addEventListener('click', (e) => {
            e.preventDefault();
            state.summaryScope = 'subtopic';
            localStorage.setItem('tanzir_summary_scope', 'subtopic');
            renderContent();
            scrollToReaderContainer();
          });
        }
        if (btnScopeCh) {
          btnScopeCh.addEventListener('click', (e) => {
            e.preventDefault();
            state.summaryScope = 'chapter';
            localStorage.setItem('tanzir_summary_scope', 'chapter');
            renderContent();
            scrollToReaderContainer();
          });
        }

        // Event listeners for Subtopic Footer Navigation & Quick Jump
        const btnJump = summaryBox.querySelector('#btnJumpToFullText');
        if (btnJump) {
          btnJump.addEventListener('click', (e) => {
            e.preventDefault();
            state.layer = 'layer1';
            localStorage.setItem('tanzir_layer', 'layer1');
            if (layerBtnLengkap) layerBtnLengkap.classList.add('active');
            if (layerBtnRingkasan) layerBtnRingkasan.classList.remove('active');
            renderContent();
            scrollToReaderContainer();
          });
        }
        const btnPrevSub = summaryBox.querySelector('#btnPrevSubSummary');
        if (btnPrevSub && state.currentSubtopic > 0) {
          btnPrevSub.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(state.currentChapter, state.currentSubtopic - 1);
          });
        }
        const btnNextSub = summaryBox.querySelector('#btnNextSubSummary');
        if (btnNextSub && state.currentSubtopic < ch.subtopics.length - 1) {
          btnNextSub.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(state.currentChapter, state.currentSubtopic + 1);
          });
        }
      }

      // Paparan Jalur Mutiara Hikmah Bab / Bahagian Ini (jika ada mutiara hikmah berkaitan)
      const currentSubQuotes = allHikmahQuotes.filter(q =>
        (q.subtopicId && q.subtopicId === sub.id) ||
        (q.chapterIndex === state.currentChapter && q.subtopicIndex === state.currentSubtopic)
      );
      if (currentSubQuotes.length > 0 && (state.layer === 'layer1' || state.layer === 'layer2')) {
        const chHikmahWrap = document.createElement('div');
        chHikmahWrap.className = 'chapter-hikmah-box';
        chHikmahWrap.innerHTML = `
        <div class="chapter-hikmah-title">
          <span>💎</span>
          <span>Mutiara Hikmah Topik Ini (${currentSubQuotes.length} Mutiara Emas)</span>
          <div style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap;">
            ${currentSubQuotes[0].arabic ? '<button type="button" class="hikmah-card-btn" id="btnSpeakSubHikmah" title="Dengar bacaan teks Arab mutiara topik ini">🔊 Dengar Arab</button>' : ''}
            <button type="button" class="hikmah-card-btn" id="btnViewChapterHikmah" style="color: var(--gold-light); border-color: rgba(212, 175, 55, 0.4);">
              Buka Semua Mutiara →
            </button>
          </div>
        </div>
        <div style="font-size: 0.95rem; line-height: 1.7; color: var(--text-main);">
          <span class="hikmah-speaker-pill" style="font-size: 0.78rem; margin-bottom: 6px;">👤 ${currentSubQuotes[0].speaker}</span>
          <div style="margin-top: 6px;">${formatHikmahQuote(currentSubQuotes[0].quote)}</div>
        </div>
      `;
        contentBody.appendChild(chHikmahWrap);

        const btnSpeakSub = chHikmahWrap.querySelector('#btnSpeakSubHikmah');
        if (btnSpeakSub && currentSubQuotes[0].arabic) {
          btnSpeakSub.addEventListener('click', () => {
            const sid = String(currentSubQuotes[0].id || 'sub0');
            if (state.speakingScope && state.speakingScope.type === 'subtopic' && state.speakingScope.id === sid) {
              stopArabicSpeech();
              return;
            }
            hikmahPlaylist.active = false;
            speakArabicText(currentSubQuotes[0].arabic, { type: 'subtopic', id: sid });
          });
        }
        const btnViewAll = chHikmahWrap.querySelector('#btnViewChapterHikmah');
        if (btnViewAll) {
          btnViewAll.addEventListener('click', () => {
            setLayer('layer3');
          });
        }
      }

      // Chapter-End Interactive Quiz Hook
      renderChapterEndQuiz(ch);

      // Update Bottom Navigation buttons
      updateBottomNav();

      // Sorotan Carian Dalam Laman & Navigasi Baris (In-Page Search Highlight)
      if (state.activeSearchQuery && (state.layer === 'layer1' || state.layer === 'layer2')) {
        let matchCount = highlightTextInElement(contentBody, state.activeSearchQuery);

        // Jika tiada padanan dalam mod semasa, semak mod satu lagi secara automatik
        if (matchCount === 0) {
          const otherLayer = (state.layer === 'layer1') ? 'layer2' : 'layer1';
          const ch = data.chapters[state.currentChapter];
          const sub = ch ? ch.subtopics[state.currentSubtopic] : null;
          let foundInOther = false;

          if (sub) {
            if (otherLayer === 'layer2') {
              if ((sub.summary || '').toLowerCase().includes(state.activeSearchQuery.toLowerCase())) {
                foundInOther = true;
              }
            } else {
              if (sub.paragraphs && sub.paragraphs.some(p => p.toLowerCase().includes(state.activeSearchQuery.toLowerCase()))) {
                foundInOther = true;
              }
            }
          }

          if (foundInOther) {
            setLayer(otherLayer);
            showToast(`Kata kunci ditemui dalam ${otherLayer === 'layer2' ? 'Ringkasan Eksklusif' : 'Versi Lengkap'}`);
            return;
          }
        }

        if (matchCount > 0) {
          showFloatingSearchToolbar(state.activeSearchQuery, matchCount);
          setTimeout(() => {
            focusSearchMatch(0);
          }, 180);
        } else if (state.searchResults && state.searchResults.length > 0) {
          // Kekalkan bar navigasi carian topik berbaki walaupun tiada padanan langsung dalam subtajuk ini
          showFloatingSearchToolbar(state.activeSearchQuery, 0);
        } else {
          removeFloatingSearchToolbar();
        }
      } else {
        removeFloatingSearchToolbar();
      }
    }

    // ================= IN-PAGE SEARCH HIGHLIGHTING (Penyelidikan Lapangan) =================
    function highlightTextInElement(element, query) {
      if (!query || !element) return 0;
      removeHighlightsInElement(element);

      const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const flexible = escaped.replace(/['\u2018\u2019\u02bb\u02bc`]/g, "['\\u2018\\u2019\\u02bb\\u02bc`]");
      const regex = new RegExp(`(${flexible})`, 'gi');
      const textNodes = [];
      const walk = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: function (node) {
            if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
            const parent = node.parentElement;
            if (parent && (
              parent.tagName === 'SCRIPT' ||
              parent.tagName === 'STYLE' ||
              parent.classList.contains('content-search-match') ||
              parent.classList.contains('chapter-hikmah-box') ||
              parent.closest('.chapter-hikmah-box')
            )) {
              return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_ACCEPT;
          }
        }
      );

      let node;
      while ((node = walk.nextNode())) {
        if (regex.test(node.nodeValue)) {
          textNodes.push(node);
        }
        regex.lastIndex = 0;
      }

      let matchCount = 0;
      textNodes.forEach(tNode => {
        const parent = tNode.parentNode;
        if (!parent) return;
        const text = tNode.nodeValue;
        const parts = text.split(regex);

        const fragment = document.createDocumentFragment();
        for (let i = 0; i < parts.length; i++) {
          if (regex.test(parts[i])) {
            const mark = document.createElement('mark');
            mark.className = 'content-search-match';
            mark.setAttribute('data-match-idx', matchCount);
            mark.textContent = parts[i];
            fragment.appendChild(mark);
            matchCount++;
          } else if (parts[i]) {
            fragment.appendChild(document.createTextNode(parts[i]));
          }
          regex.lastIndex = 0;
        }
        parent.replaceChild(fragment, tNode);
      });

      return matchCount;
    }

    function removeHighlightsInElement(element) {
      if (!element) return;
      const marks = element.querySelectorAll('mark.content-search-match');
      marks.forEach(mark => {
        const parent = mark.parentNode;
        if (parent) {
          parent.replaceChild(document.createTextNode(mark.textContent), mark);
          parent.normalize();
        }
      });
    }

    function focusSearchMatch(idx) {
      const marks = contentBody.querySelectorAll('mark.content-search-match');
      if (!marks || marks.length === 0) return;

      marks.forEach(m => m.classList.remove('active-match'));

      const safeIdx = (idx + marks.length) % marks.length;
      state.activeMatchIndex = safeIdx;

      const targetMark = marks[safeIdx];
      if (targetMark) {
        targetMark.classList.add('active-match');

        // Auto-buka details / accordion jika match berada di dalamnya
        const parentDetails = targetMark.closest('details');
        if (parentDetails) {
          parentDetails.open = true;
        }

        targetMark.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      const countEl = document.getElementById('sfbCount');
      if (countEl) {
        countEl.textContent = `${safeIdx + 1}/${marks.length}`;
      }
    }

    function showFloatingSearchToolbar(query, totalMatches) {
      removeFloatingSearchToolbar();

      // Pastikan senarai hasil sentiasa diisi jika ada activeSearchQuery
      if ((!state.searchResults || state.searchResults.length === 0) && query) {
        performSearch(query);
      }
      const totalTopics = state.searchResults ? state.searchResults.length : 0;
      let curTopicIdx = state.currentSearchResultIndex;
      if (curTopicIdx < 0 && state.searchResults && state.searchResults.length > 0) {
        curTopicIdx = state.searchResults.findIndex(r => r.chIdx === state.currentChapter && r.sIdx === state.currentSubtopic);
        if (curTopicIdx >= 0) state.currentSearchResultIndex = curTopicIdx;
      }

      const hasMultiTopics = totalTopics > 0;
      const topicLabel = hasMultiTopics ? `📋 Hasil (${Math.max(1, curTopicIdx + 1)}/${totalTopics})` : `📋 Hasil Carian`;

      const bar = document.createElement('div');
      bar.className = 'search-floating-bar';
      bar.id = 'searchFloatingBar';
      bar.innerHTML = `
      <div class="sfb-badge">
        <span class="sfb-icon">🔍</span>
        <span class="sfb-text">"<span class="sfb-query" title="${query}">${query}</span>"</span>
        <span class="sfb-count" id="sfbCount" title="Kedudukan baris dalam subtajuk ini">${totalMatches > 0 ? `1/${totalMatches}` : `0/0`}</span>
      </div>
      <div class="sfb-actions">
        <button class="sfb-btn" id="sfbPrevBtn" title="Baris Sebelumnya Dalam Subtajuk Ini" aria-label="Baris Sebelumnya" ${totalMatches <= 1 ? 'disabled' : ''}>▲</button>
        <button class="sfb-btn" id="sfbNextBtn" title="Baris Seterusnya Dalam Subtajuk Ini" aria-label="Baris Seterusnya" ${totalMatches <= 1 ? 'disabled' : ''}>▼</button>
        
        ${hasMultiTopics ? `
          <div class="sfb-divider"></div>
          <button class="sfb-topic-btn" id="sfbTopicListBtn" title="Buka Semula Senarai Semua ${totalTopics} Hasil Carian">${topicLabel}</button>
          <button class="sfb-btn" id="sfbPrevTopicBtn" title="Subtajuk Hasil Carian Sebelumnya" aria-label="Subtajuk Sebelumnya" ${curTopicIdx <= 0 ? 'disabled' : ''}>⏮</button>
          <button class="sfb-btn" id="sfbNextTopicBtn" title="Subtajuk Hasil Carian Seterusnya" aria-label="Subtajuk Seterusnya" ${curTopicIdx >= totalTopics - 1 ? 'disabled' : ''}>⏭</button>
        ` : ''}

        <div class="sfb-divider"></div>
        <button class="sfb-btn sfb-close-btn" id="sfbCloseBtn" title="Padam Sorotan & Tutup" aria-label="Padam Sorotan">✕</button>
      </div>
    `;

      document.body.appendChild(bar);

      const prevBtn = bar.querySelector('#sfbPrevBtn');
      const nextBtn = bar.querySelector('#sfbNextBtn');
      const topicListBtn = bar.querySelector('#sfbTopicListBtn');
      const prevTopicBtn = bar.querySelector('#sfbPrevTopicBtn');
      const nextTopicBtn = bar.querySelector('#sfbNextTopicBtn');
      const closeBtn = bar.querySelector('#sfbCloseBtn');

      if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          focusSearchMatch(state.activeMatchIndex - 1);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          focusSearchMatch(state.activeMatchIndex + 1);
        });
      }

      if (topicListBtn) {
        topicListBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (state.searchResults && state.searchResults.length > 0) {
            renderSearchResults(state.searchResults, state.activeSearchQuery);
          } else if (state.activeSearchQuery) {
            performSearch(state.activeSearchQuery);
          }
          searchOverlay.classList.add('open');
        });
      }

      if (prevTopicBtn) {
        prevTopicBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (state.searchResults && curTopicIdx > 0) {
            const prevRes = state.searchResults[curTopicIdx - 1];
            state.currentSearchResultIndex = curTopicIdx - 1;
            navigateTo(prevRes.chIdx, prevRes.sIdx, prevRes.targetLayer || 'layer1');
          }
        });
      }

      if (nextTopicBtn) {
        nextTopicBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (state.searchResults && curTopicIdx < totalTopics - 1) {
            const nextRes = state.searchResults[curTopicIdx + 1];
            state.currentSearchResultIndex = curTopicIdx + 1;
            navigateTo(nextRes.chIdx, nextRes.sIdx, nextRes.targetLayer || 'layer1');
          }
        });
      }

      if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          state.activeSearchQuery = null;
          state.searchResults = [];
          state.currentSearchResultIndex = -1;
          searchInput.value = '';
          removeFloatingSearchToolbar();
          removeHighlightsInElement(contentBody);
        });
      }
    }

    function removeFloatingSearchToolbar() {
      const existing = document.getElementById('searchFloatingBar');
      if (existing) {
        existing.remove();
      }
    }

    function formatQuoteText(text) {
      if (!text) return '';
      // Protect HTML tags (especially <span class="fn-ref"...> so attributes like title are untouched)
      const tokens = [];
      let formatted = text.replace(/<[^>]+>/g, (match) => {
        tokens.push(match);
        return `___HTML_TOKEN_${tokens.length - 1}___`;
      });

      // 1. Convert markdown bold **...** to <strong>...</strong>
      formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

      // 2. Highlight potential names (dengan ejaan standard kemas kini)
      const names = [
        'Imam Hasan al-Banna', 'Hasan al-Banna', 'Sayid Qutb',
        'Umar bin al-Khattab', 'Abu al-Dardak', "Abu ad-Darda'",
        'Ibn al-Qayyim', 'Ibnu Taimiyah',
        "Yahya bin Mu'az", 'Abdullah bin Wahab', 'al-Ma’mun',
        'Rasulullah SAW', 'Nabi SAW',
        'Iqbal', 'Muhammad Iqbal', 'Hasan al-Hudhaibi'
      ];
      names.forEach(name => {
        const regex = new RegExp(`(${name})`, 'gi');
        formatted = formatted.replace(regex, '<span class="tokoh-name">$1</span>');
      });

      // 3. Format quote brackets « ... »
      // ONLY apply dir="rtl" if content actually contains Arabic!
      formatted = formatted.replace(/«\s*([\s\S]*?)\s*»/g, (match, p1) => {
        const arCount = (p1.match(/[\u0600-\u06FF]/g) || []).length;
        const latCount = (p1.match(/[a-zA-Z]/g) || []).length;
        if (arCount > 0 && arCount >= latCount) {
          const rawLines = p1.split(/(?:<br\s*\/?>|\n)/)
            .map(l => l.replace(/^[ \t]*(?:>|&gt;)[ \t]*/, '').trim())
            .filter(Boolean);
          if (rawLines.length > 1) {
            const linesHtml = rawLines
              .map(line => `<div class="ar-verse-line" dir="rtl" style="display: block !important; width: 100% !important; direction: rtl !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important; unicode-bidi: isolate !important; line-height: 2.2 !important; margin: 0 0 0.45rem 0 !important;">${line}</div>`)
              .join('');
            return `<div class="ar-quote ar-poem-quote" dir="rtl" style="display: block !important; width: 100% !important; direction: rtl !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important; unicode-bidi: isolate !important; font-style: normal !important; transform: none !important; font-family: 'Amiri', serif !important; color: var(--gold-light, #fde047) !important;">${linesHtml}</div>`;
          } else {
            return `<div class="ar-quote" dir="rtl" style="display: block !important; width: 100% !important; direction: rtl !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important; unicode-bidi: isolate !important; font-style: normal !important; transform: none !important; font-family: 'Amiri', serif !important; color: var(--gold-light, #fde047) !important;">« ${rawLines[0] || p1} »</div>`;
          }
        }
        return `« ${p1} »`;
      });

      // 4. Convert markdown italic *...* to <em>...</em> (mencegah asterisks terdedah & memastikan tanda soal ? kekal di akhir ayat)
      formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');

      // Restore protected HTML tags
      return formatted.replace(/___HTML_TOKEN_(\d+)___/g, (_, i) => tokens[parseInt(i, 10)]);
    }

    // 7. Bottom Navigation (Prev / Next)
    function updateBottomNav() {
      if (state.layer === 'layer3' || state.layer === 'layer4') {
          prevSubBtn.disabled = false;
          nextSubBtn.disabled = false;
          prevSubBtn.innerHTML = '← Baca Versi Lengkap';
          prevSubBtn.title = 'Buka Versi Lengkap Topik Semasa';
          nextSubBtn.innerHTML = 'Baca Ringkasan Topik →';
          nextSubBtn.title = 'Buka Ringkasan Topik Semasa';
          return;
        }

        const ch = data.chapters[state.currentChapter];

        // Check Previous
        if (state.currentSubtopic > 0) {
          prevSubBtn.disabled = false;
          prevSubBtn.innerHTML = `← ${ch.subtopics[state.currentSubtopic - 1].title}`;
        } else if (state.currentChapter > 0) {
          const prevCh = data.chapters[state.currentChapter - 1];
          prevSubBtn.disabled = false;
          prevSubBtn.innerHTML = `← ${prevCh.title}`;
        } else {
          prevSubBtn.disabled = true;
          prevSubBtn.innerHTML = `← Permulaan Kitab`;
        }

        // Check Next
        if (state.currentSubtopic < ch.subtopics.length - 1) {
          nextSubBtn.disabled = false;
          nextSubBtn.innerHTML = `${ch.subtopics[state.currentSubtopic + 1].title} →`;
        } else if (state.currentChapter < data.chapters.length - 1) {
          const nextCh = data.chapters[state.currentChapter + 1];
          nextSubBtn.disabled = false;
          nextSubBtn.innerHTML = `${nextCh.title} →`;
        } else {
          nextSubBtn.disabled = true;
          nextSubBtn.innerHTML = `Tamat Kitab →`;
        }
      }

      prevSubBtn.addEventListener('click', () => {
        if (state.layer === 'layer3' || state.layer === 'layer4') {
          setLayer('layer1');
          return;
        }
        if (state.currentSubtopic > 0) {
          navigateTo(state.currentChapter, state.currentSubtopic - 1);
        } else if (state.currentChapter > 0) {
          const prevChIdx = state.currentChapter - 1;
          const lastSubIdx = data.chapters[prevChIdx].subtopics.length - 1;
          navigateTo(prevChIdx, lastSubIdx);
        }
      });

      nextSubBtn.addEventListener('click', () => {
        if (state.layer === 'layer3' || state.layer === 'layer4') {
          setLayer('layer2');
          return;
        }
        const ch = data.chapters[state.currentChapter];
        if (state.currentSubtopic < ch.subtopics.length - 1) {
          navigateTo(state.currentChapter, state.currentSubtopic + 1);
        } else if (state.currentChapter < data.chapters.length - 1) {
          navigateTo(state.currentChapter + 1, 0);
        }
      });

      // 8. Layer Switching (Lengkap vs Ringkasan vs Mutiara Hikmah)
      function setLayer(layerName) {
        if (layerName !== state.layer) stopArabicSpeech();
        state.layer = layerName;
        localStorage.setItem('tanzir_layer', layerName);

        layerBtnLengkap.classList.toggle('active', layerName === 'layer1');
        layerBtnRingkasan.classList.toggle('active', layerName === 'layer2');
        if (layerBtnHikmah) {
          layerBtnHikmah.classList.toggle('active', layerName === 'layer3');
          layerBtnHikmah.setAttribute('aria-selected', layerName === 'layer3');
        }
        if (layerBtnKuiz) {
          layerBtnKuiz.classList.toggle('active', layerName === 'layer4');
          layerBtnKuiz.setAttribute('aria-selected', layerName === 'layer4');
        }
        layerBtnLengkap.setAttribute('aria-selected', layerName === 'layer1');
        layerBtnRingkasan.setAttribute('aria-selected', layerName === 'layer2');

        // Sync banner chapter mode tabs
        if (btnChModeLengkap && btnChModeRingkasan) {
          btnChModeLengkap.classList.toggle('active', layerName === 'layer1');
          btnChModeRingkasan.classList.toggle('active', layerName === 'layer2');
          btnChModeLengkap.setAttribute('aria-selected', layerName === 'layer1');
          btnChModeRingkasan.setAttribute('aria-selected', layerName === 'layer2');
        }

        // Sync sidebar mode pills
        document.querySelectorAll('.sidebar-pill-btn').forEach(pill => {
          const pCh = parseInt(pill.getAttribute('data-ch'), 10);
          const pMode = pill.getAttribute('data-mode');
          pill.classList.toggle('active', pCh === state.currentChapter && pMode === layerName);
        });

        renderContent();
        let toastText = 'Mod Paparan: Versi Penuh';
        if (layerName === 'layer2') toastText = 'Mod Paparan: Ringkasan Eksklusif';
        if (layerName === 'layer3') toastText = 'Mod Mutiara Hikmah Dakwah dibuka 💎';
        if (layerName === 'layer4') toastText = 'Mod Kuiz 5 Jenis dibuka 📝';
        showToast(toastText);
      }

      layerBtnLengkap.addEventListener('click', () => setLayer('layer1'));
      layerBtnRingkasan.addEventListener('click', () => setLayer('layer2'));
      if (layerBtnHikmah) {
        layerBtnHikmah.addEventListener('click', () => setLayer('layer3'));
      }
      if (layerBtnKuiz) {
        layerBtnKuiz.addEventListener('click', () => setLayer('layer4'));
      }
      if (sidebarHikmahBtn) {
        sidebarHikmahBtn.addEventListener('click', () => {
          setLayer('layer3');
          if (state.mobileNavOpen) {
            toggleMobileNav(false);
          }
        });
      }

      // 9. Theme Switching
      function updateThemeIcon() {
        themeToggleBtn.innerHTML = state.theme === 'dark' ? '☀️' : '🌙';
      }

      themeToggleBtn.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', state.theme);
        localStorage.setItem('tanzir_theme', state.theme);
        updateThemeIcon();
        showToast(`Tema ${state.theme === 'dark' ? 'Gelap' : 'Cerah'} Diaktifkan`);
      });

      // 10. Font Size Adjustments
      function applyFontSize() {
        document.documentElement.style.setProperty('--font-base', `${state.fontSize}rem`);
        localStorage.setItem('tanzir_fontsize', state.fontSize.toString());
      }

      fontIncBtn.addEventListener('click', () => {
        if (state.fontSize < 1.4) {
          state.fontSize += 0.08;
          applyFontSize();
        }
      });

      fontDecBtn.addEventListener('click', () => {
        if (state.fontSize > 0.85) {
          state.fontSize -= 0.08;
          applyFontSize();
        }
      });

      fontResetBtn.addEventListener('click', () => {
        state.fontSize = 1.05;
        applyFontSize();
        showToast('Saiz Fon Ditetapkan Semula');
      });

      // 11. Bookmarks Management
      function getBookmarkKey() {
        return `${state.currentChapter}_${state.currentSubtopic}`;
      }

      function updateBookmarkBtnStatus() {
        const key = getBookmarkKey();
        const isBookmarked = state.bookmarks.includes(key);
        bookmarkBtn.innerHTML = isBookmarked ? '★ Disimpan' : '☆ Tanda Buku';
        bookmarkBtn.style.color = isBookmarked ? 'var(--gold-light)' : 'var(--text-muted)';
      }

      bookmarkBtn.addEventListener('click', () => {
        const key = getBookmarkKey();
        const idx = state.bookmarks.indexOf(key);
        if (idx > -1) {
          state.bookmarks.splice(idx, 1);
          showToast('Tanda buku dipadam');
        } else {
          state.bookmarks.push(key);
          showToast('Bahagian berjaya ditanda!');
        }
        localStorage.setItem('tanzir_bookmarks', JSON.stringify(state.bookmarks));
        updateBookmarkBtnStatus();
      });

      // 12. Copy Link / Content (Dimatikan untuk teks bacaan bagi melindungi hak karya)
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          if (state.layer === 'layer3') {
            const item = allHikmahQuotes[currentFeaturedHikmahIndex] || allHikmahQuotes[0];
            if (item) copyHikmahToClipboard(item);
          }
        });
      }

      // =========================================================================
      // KESELAMATAN KANDUNGAN: SEKAT KLIK-KANAN, SALIN & PINTASAN KEYBOARD
      // =========================================================================
      document.addEventListener('contextmenu', (e) => {
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
        e.preventDefault();
        showToast('Kandungan dilindungi. Sila baca secara terus dalam aplikasi 📖');
      });

      document.addEventListener('copy', (e) => {
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
        e.preventDefault();
        showToast('Fungsi salin dimatikan bagi memelihara integriti naskhah ilmiah 🛡️');
      });

      document.addEventListener('cut', (e) => {
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
        e.preventDefault();
      });

      document.addEventListener('keydown', (e) => {
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
        // Sekat Ctrl+C, Ctrl+A, Ctrl+U, Ctrl+S, dsb. (dan Meta/Cmd pada Mac)
        if ((e.ctrlKey || e.metaKey) && ['c', 'C', 'a', 'A', 'u', 'U', 's', 'S'].includes(e.key)) {
          e.preventDefault();
          if (['c', 'C', 'a', 'A'].includes(e.key)) {
            showToast('Fungsi salin dimatikan bagi memelihara integriti naskhah ilmiah 🛡️');
          }
        }
      });

      // 13. Search Engine
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        if (query.length < 2) {
          searchOverlay.classList.remove('open');
          return;
        }
        performSearch(query);
      });

      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const query = e.target.value.trim().toLowerCase();
          if (query.length >= 2) {
            performSearch(query);
            const firstItem = searchResultsList.querySelector('.search-result-item');
            if (firstItem) {
              firstItem.click();
            }
          }
        }
      });

      function normalizeSearchText(str) {
        return (str || '')
          .toLowerCase()
          .replace(/[\u2018\u2019\u02bb\u02bc`]/g, "'");
      }

      function getApostropheRegex(query) {
        const escaped = (query || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const flexible = escaped.replace(/['\u2018\u2019\u02bb\u02bc`]/g, "['\\u2018\\u2019\\u02bb\\u02bc`]");
        return new RegExp(`(${flexible})`, 'gi');
      }

      function performSearch(query) {
        const results = [];
        const normQuery = normalizeSearchText(query);
        if (!normQuery) return;

        data.chapters.forEach((ch, chIdx) => {
          ch.subtopics.forEach((sub, sIdx) => {
            let foundInParas = false;

            // 1. KEUTAMAAN UTAMA (DEFAULT): Versi Penuh (Layer 1)
            if (sub.paragraphs) {
              for (let p of sub.paragraphs) {
                const normP = normalizeSearchText(p);
                if (normP.includes(normQuery)) {
                  const startIdx = Math.max(0, normP.indexOf(normQuery) - 40);
                  const snippet = p.substring(startIdx, startIdx + 140);
                  results.push({
                    chIdx,
                    sIdx,
                    targetLayer: 'layer1',
                    layerLabel: 'Versi Penuh',
                    title: `${ch.number}: ${sub.title}`,
                    snippet: highlightText(snippet, query),
                    chTitle: ch.title
                  });
                  foundInParas = true;
                  break;
                }
              }
            }

            // Semak tajuk subtajuk jika belum jumpa dalam perenggan
            if (!foundInParas && normalizeSearchText(sub.title).includes(normQuery)) {
              results.push({
                chIdx,
                sIdx,
                targetLayer: 'layer1',
                layerLabel: 'Versi Penuh',
                title: `${ch.number}: ${sub.title}`,
                snippet: `Tajuk sepadan: ${sub.title}`,
                chTitle: ch.title
              });
              foundInParas = true;
            }

            // 2. KEUTAMAAN KEDUA: Ringkasan Eksklusif (Layer 2)
            // Hanya jika kata kunci TIDAK ditemui dalam Versi Penuh
            if (!foundInParas && sub.summary && normalizeSearchText(sub.summary).includes(normQuery)) {
              const normSum = normalizeSearchText(sub.summary);
              const startIdx = Math.max(0, normSum.indexOf(normQuery) - 40);
              const snippet = sub.summary.substring(startIdx, startIdx + 140);
              results.push({
                chIdx,
                sIdx,
                targetLayer: 'layer2',
                layerLabel: 'Ringkasan',
                title: `${ch.number}: ${sub.title}`,
                snippet: highlightText(snippet, query),
                chTitle: ch.title
              });
            }
          });
        });

        state.searchResults = results;
        state.activeSearchQuery = query;
        renderSearchResults(results, query);
      }

      function highlightText(text, query) {
        if (!text || !query) return text || '';
        const regex = getApostropheRegex(query);
        return text.replace(regex, '<mark>$1</mark>');
      }

      function renderSearchResults(results, query) {
        searchResultsList.innerHTML = '';
        searchCountBadge.textContent = `${results.length} padanan untuk "${query}"`;

        if (results.length === 0) {
          searchResultsList.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
          Tiada hasil dijumpai untuk carian ini.
        </div>
      `;
        } else {
          results.forEach((res, rIdx) => {
            const isCurrentReading = (res.chIdx === state.currentChapter && res.sIdx === state.currentSubtopic);
            const isLayer1 = (res.targetLayer !== 'layer2');
            const badgeClass = isLayer1 ? 'badge-layer1' : 'badge-layer2';
            const badgeText = isLayer1 ? '📖 Versi Penuh' : '📑 Ringkasan';

            const item = document.createElement('div');
            item.className = 'search-result-item' + (isCurrentReading ? ' active-reading' : '');
            item.style.padding = '12px';
            item.style.borderBottom = '1px solid var(--border-card)';
            item.style.cursor = 'pointer';
            item.innerHTML = `
          <div class="search-result-title" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px;">
            <span>${res.title}</span>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span class="search-layer-badge ${badgeClass}">${badgeText}</span>
              ${isCurrentReading ? '<span class="search-result-current-badge">Sedang Dibaca 📖</span>' : ''}
            </div>
          </div>
          <div class="search-result-snippet" style="margin-top: 6px;">...${res.snippet}...</div>
        `;
            item.addEventListener('click', () => {
              searchOverlay.classList.remove('open');
              state.activeSearchQuery = query;
              state.activeMatchIndex = 0;
              state.searchResults = results;
              state.currentSearchResultIndex = rIdx;
              searchInput.value = query;

              // Default ke targetLayer (Versi Penuh didahulukan)
              const chosenLayer = res.targetLayer || 'layer1';
              navigateTo(res.chIdx, res.sIdx, chosenLayer);
            });
            searchResultsList.appendChild(item);
          });
        }

        searchOverlay.classList.add('open');
      }

      closeSearchBtn.addEventListener('click', () => {
        searchOverlay.classList.remove('open');
      });

      // 14. Mobile Drawer Toggle
      function toggleMobileNav(force) {
        state.mobileNavOpen = typeof force === 'boolean' ? force : !state.mobileNavOpen;
        appSidebar.classList.toggle('open-mobile', state.mobileNavOpen);
      }

      mobileMenuBtn.addEventListener('click', () => toggleMobileNav());

      // 15. Toast Utility
      let toastTimer = null;
      function showToast(msg) {
        toastMsg.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toast.classList.remove('show');
        }, 2800);
      }

      // =========================================================================
      // ENJIN BACAAN ARAB FUSHA + MUTIARA HIKMAH DAKWAH (LAYER 3 LOGIC)
      // =========================================================================
      function getVoiceScore(v) {
        const name = (v.name || '').toLowerCase();
        const lang = (v.lang || '').toLowerCase().replace('_', '-');
        const isOnline = /online|natural/.test(name);
        if (/hamed/.test(name) && isOnline) return 1;
        if (/zariyah|salma|shakir|bassel|hamdan|omar|layla/.test(name) && isOnline) return 2;
        if (isOnline) return 3;
        if (/maged|tarik|laila/.test(name)) return 4;
        if (/google/.test(name)) return 5;
        if (/hamed/.test(name)) return 6;
        if (/naayf|zariyah|salma|shakir/.test(name)) return 7;
        if (lang === 'ar-sa') return 8;
        return 9;
      }

      function getArabicVoices() {
        if (!('speechSynthesis' in window)) return [];
        return (window.speechSynthesis.getVoices() || [])
          .filter(v => {
            const lang = (v.lang || '').toLowerCase().replace('_', '-');
            const name = (v.name || '').toLowerCase();
            return lang.startsWith('ar') || /arabic|hamed|zariyah|shakir|naayf|tariq|salma/.test(name);
          })
          .sort((a, b) => getVoiceScore(a) - getVoiceScore(b));
      }

      function pickArabicVoice() {
        const list = getArabicVoices();
        if (!list.length) return null;
        if (state.arVoice) {
          const match = list.find(v => v.name === state.arVoice);
          if (match) return match;
        }
        return list[0];
      }

      function stripTtsHarakat(text) {
        return String(text || '').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
      }

      function isBasmalahText(text) {
        const plain = stripTtsHarakat(text).replace(/[^\u0621-\u064A\s]/g, '').trim();
        return plain === 'بسم الله الرحمن الرحيم' || plain === 'بسم الله الرحمان الرحيم';
      }

      function cleanTtsArabic(raw, isOnlineNeural = false) {
        let s = String(raw || '')
          .replace(/[\u0640\u06D6-\u06ED\u06DD﴿﴾۝«»*•\[\]()]/g, ' ')
          .replace(/\u0671/g, '\u0627')
          .replace(/إِلَ?\u0670ه/g, 'إِلَاه')
          .replace(/\u0649\u0670/g, '\u0649')
          .replace(/([\u064B-\u0650])\u0651/g, '\u0651$1')
          .replace(/\u0627\u0644\u0631\u0651\u064E\u062D\u0652\u0645\u064E?\u0670\u0646([\u064E\u064F\u0650]?)/g, isOnlineNeural ? 'الرَّحْمَن$1' : 'الرَّحْمَان$1')
          .replace(/\u064E?\u0670/g, '\u064E')
          .replace(/\u0627\u064B/g, '\u064B\u0627')
          .replace(/\.{2,}|—|–/g, '، ')
          .replace(/([،؛:؟!.])([^\s])/g, '$1 $2')
          .replace(/\s+/g, ' ')
          .trim();

        if (isBasmalahText(s)) {
          s = isOnlineNeural
            ? 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمْ.'
            : 'بِسْمِ اللَّهِ الرَّحْمَانِ الرَّحِيمْ.';
        }

        if (!isOnlineNeural) {
          s = s
            .replace(/\u0629\u064B(?=\s+[\u0621-\u064A])/g, '\u062A\u064B\u0627')
            .replace(/\u0629([\u064E\u064F\u0650\u064C\u064D])(?=\s+[\u0621-\u064A])/g, '\u062A$1');
        }
        return s;
      }

      function splitSpeechChunks(text, isOnlineNeural = false) {
        const cleaned = cleanTtsArabic(text, isOnlineNeural);
        if (!cleaned) return [];
        const parts = cleaned.split(/(?<=[.!?؟،؛:])\s+/);
        const out = [];
        for (const p of parts) {
          if (p.length <= 210) {
            out.push(p);
          } else {
            let buf = '';
            for (const w of p.split(' ')) {
              if ((buf + ' ' + w).length > 200) {
                if (buf) out.push(buf.trim());
                buf = w;
              } else {
                buf = buf ? `${buf} ${w}` : w;
              }
            }
            if (buf) out.push(buf.trim());
          }
        }
        return out;
      }

      function clearHikmahPlaylistTimer() {
        if (hikmahPlaylist.timer) {
          clearTimeout(hikmahPlaylist.timer);
          hikmahPlaylist.timer = null;
        }
      }

      function syncHikmahAudioUI() {
        const sc = state.speakingScope;
        const featBtn = document.getElementById('btnSpeakFeaturedHikmah');
        if (featBtn) {
          const on = Boolean(sc && sc.type === 'featured');
          featBtn.classList.toggle('speaking', on);
          featBtn.innerHTML = on ? '<span>⏹</span><span>Henti Arab</span>' : '<span>🔊</span><span>Dengar Arab</span>';
        }
        const subBtn = document.getElementById('btnSpeakSubHikmah');
        if (subBtn) {
          const on = Boolean(sc && sc.type === 'subtopic');
          subBtn.classList.toggle('speaking', on);
          subBtn.textContent = on ? '⏹ Henti' : '🔊 Dengar Arab';
        }
        document.querySelectorAll('.hikmah-card[data-quote-id]').forEach(card => {
          const qid = card.getAttribute('data-quote-id');
          const on = Boolean(sc && sc.type === 'card' && String(sc.id) === String(qid));
          card.classList.toggle('is-speaking', on);
          const btn = card.querySelector('.btn-listen-card');
          if (btn) {
            btn.classList.toggle('speaking', on);
            btn.innerHTML = on ? '<span>⏹</span><span>Henti</span>' : '<span>🔊</span><span>Dengar</span>';
          }
        });

        const total = document.querySelectorAll('.hikmah-card[data-quote-id][data-has-ar="1"]').length;
        const playAllBtn = document.getElementById('btnPlayAllHikmah');
        const prevBtn = document.getElementById('btnPrevHikmahAudio');
        const nextBtn = document.getElementById('btnNextHikmahAudio');
        const statusEl = document.getElementById('hikmahAudioStatus');
        if (playAllBtn) {
          const active = hikmahPlaylist.active || Boolean(sc && sc.type === 'card');
          playAllBtn.classList.toggle('speaking', active);
          playAllBtn.textContent = active ? '⏹ Henti Bacaan' : `▶ Dengar Semua (${total})`;
        }
        if (prevBtn) prevBtn.disabled = !total;
        if (nextBtn) nextBtn.disabled = !total;
        if (statusEl) {
          if (hikmahPlaylist.active && hikmahPlaylist.list.length) {
            const cur = hikmahPlaylist.list[hikmahPlaylist.index];
            statusEl.textContent = `Sedang membaca #${hikmahPlaylist.index + 1}/${hikmahPlaylist.list.length} (Mutiara #${cur.id})`;
          } else if (sc && sc.type === 'card') {
            statusEl.textContent = `Sedang membaca Mutiara #${sc.id}`;
          } else {
            statusEl.textContent = `${total} mutiara Arab bertasykil sedia didengar`;
          }
        }
      }

      function stopArabicSpeech() {
        clearHikmahPlaylistTimer();
        hikmahPlaylist.active = false;
        state.ttsSessionId++;
        state.speakingScope = null;
        currentArabicUtterance = null;
        if ('speechSynthesis' in window) {
          try { window.speechSynthesis.cancel(); } catch (_) { }
        }
        syncHikmahAudioUI();
      }

      function speakArabicText(arText, scope, onDone = null) {
        if (!('speechSynthesis' in window)) {
          showToast('Pelayar ini tidak menyokong bacaan suara Arab.');
          return;
        }
        const voice = pickArabicVoice();
        if (!voice) {
          showToast('Suara Arab (ar-SA) belum ditemui. Buka di Microsoft Edge atau aktifkan pek bahasa Arab Windows.');
          return;
        }
        const synth = window.speechSynthesis;
        const wasBusy = synth.speaking || synth.pending;
        clearHikmahPlaylistTimer();
        state.ttsSessionId++;
        try { synth.cancel(); } catch (_) { }
        try { if (synth.paused) synth.resume(); } catch (_) { }

        const isOnlineNeural = /online|natural/i.test(voice.name || '');
        const chunks = splitSpeechChunks(arText, isOnlineNeural);
        if (!chunks.length) {
          state.speakingScope = null;
          syncHikmahAudioUI();
          return;
        }
        const myId = state.ttsSessionId;
        state.speakingScope = scope;
        syncHikmahAudioUI();

        let ci = 0;
        const next = () => {
          if (myId !== state.ttsSessionId || ci >= chunks.length) {
            currentArabicUtterance = null;
            if (myId === state.ttsSessionId) {
              state.speakingScope = null;
              syncHikmahAudioUI();
              if (typeof onDone === 'function') onDone();
            }
            return;
          }
          const chunkText = chunks[ci++];
          const u = new SpeechSynthesisUtterance(chunkText);
          currentArabicUtterance = u;
          u.voice = voice;
          u.lang = voice.lang || 'ar-SA';
          u.rate = isBasmalahText(chunkText) ? Math.min(state.ttsRate, 0.88) : state.ttsRate;
          u.onend = next;
          u.onerror = e => {
            if (currentArabicUtterance === u) currentArabicUtterance = null;
            if (myId !== state.ttsSessionId) return;
            if (e && (e.error === 'canceled' || e.error === 'interrupted')) return;
            stopArabicSpeech();
          };
          try { if (synth.paused) synth.resume(); } catch (_) { }
          synth.speak(u);
        };
        if (wasBusy) {
          setTimeout(next, 60);
        } else {
          next();
        }
      }

      function getPlayableHikmahItems() {
        const out = [];
        document.querySelectorAll('.hikmah-card[data-quote-id][data-has-ar="1"]').forEach(card => {
          out.push({
            id: card.getAttribute('data-quote-id'),
            text: card.getAttribute('data-ar-text') || ''
          });
        });
        return out;
      }

      function playHikmahPlaylistAt(pos) {
        if (!hikmahPlaylist.list.length) return;
        const bounded = Math.max(0, Math.min(pos, hikmahPlaylist.list.length - 1));
        hikmahPlaylist.index = bounded;
        const item = hikmahPlaylist.list[bounded];
        const card = document.querySelector(`.hikmah-card[data-quote-id="${CSS.escape(String(item.id))}"]`);
        if (card) {
          try { card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) { }
        }
        speakArabicText(item.text, { type: 'card', id: String(item.id) }, () => {
          if (!hikmahPlaylist.active) return;
          const nxt = hikmahPlaylist.index + 1;
          if (nxt >= hikmahPlaylist.list.length) {
            hikmahPlaylist.active = false;
            syncHikmahAudioUI();
            showToast('Selesai membacakan semua mutiara hikmah pilihan.');
            return;
          }
          clearHikmahPlaylistTimer();
          hikmahPlaylist.timer = setTimeout(() => {
            if (hikmahPlaylist.active) playHikmahPlaylistAt(nxt);
          }, 650);
        });
      }

      function renderHikmahVoiceBar(barEl) {
        const bar = barEl || document.getElementById('hikmahVoiceBar');
        if (!bar) return;
        if (!('speechSynthesis' in window)) {
          bar.style.display = 'none';
          return;
        }
        bar.style.display = 'flex';
        const voices = getArabicVoices();
        const chosen = pickArabicVoice();
        const total = getPlayableHikmahItems().length;
        const rateOpts = [0.85, 0.95, 1.1].map(r =>
          `<option value="${r}" ${state.ttsRate === r ? 'selected' : ''}>${r === 0.85 ? 'Perlahan' : r === 0.95 ? 'Biasa' : 'Pantas'} (${r}x)</option>`
        ).join('');
        const voiceHtml = voices.length
          ? `<span>🎙️ <strong>Suara Arab:</strong></span>
         <select id="selTanzirArVoice" aria-label="Pilih suara Arab">${voices.map(v => {
            const lbl = v.name.replace(/Microsoft |Online \(Natural\) - /g, '');
            const sel = chosen && v.name === chosen.name ? 'selected' : '';
            return `<option value="${v.name.replace(/"/g, '&quot;')}" ${sel}>${lbl} (${v.lang})</option>`;
          }).join('')}</select>
         <select id="selTanzirArRate" aria-label="Kelajuan bacaan">${rateOpts}</select>`
          : '<span>ℹ️ Tip: Buka di Microsoft Edge atau aktifkan suara Arab (ar-SA) untuk bacaan Fusha.</span>';

        bar.innerHTML = `
      <div class="hikmah-voice-controls">
        <button type="button" class="hikmah-card-btn" id="btnPrevHikmahAudio" title="Mutiara sebelumnya">⏮</button>
        <button type="button" class="hikmah-card-btn" id="btnPlayAllHikmah" style="color:var(--gold-light);border-color:rgba(212,175,55,0.45);">▶ Dengar Semua (${total})</button>
        <button type="button" class="hikmah-card-btn" id="btnNextHikmahAudio" title="Mutiara seterusnya">⏭</button>
      </div>
      <span class="hikmah-audio-status" id="hikmahAudioStatus"></span>
      ${voiceHtml}
    `;

        document.getElementById('selTanzirArVoice')?.addEventListener('change', e => {
          state.arVoice = e.target.value;
          localStorage.setItem('tanzir_ar_voice', state.arVoice);
        });
        document.getElementById('selTanzirArRate')?.addEventListener('change', e => {
          state.ttsRate = Number(e.target.value) || 0.95;
          localStorage.setItem('tanzir_tts_rate', String(state.ttsRate));
        });
        document.getElementById('btnPlayAllHikmah')?.addEventListener('click', () => {
          if (hikmahPlaylist.active || (state.speakingScope && state.speakingScope.type === 'card')) {
            stopArabicSpeech();
            return;
          }
          const list = getPlayableHikmahItems();
          if (!list.length) {
            showToast('Tiada teks Arab untuk dibacakan.');
            return;
          }
          hikmahPlaylist.list = list;
          hikmahPlaylist.active = true;
          playHikmahPlaylistAt(0);
        });
        document.getElementById('btnPrevHikmahAudio')?.addEventListener('click', () => {
          const list = getPlayableHikmahItems();
          if (!list.length) return;
          hikmahPlaylist.list = list;
          const pos = hikmahPlaylist.active ? Math.max(0, hikmahPlaylist.index - 1) : 0;
          hikmahPlaylist.active = true;
          playHikmahPlaylistAt(pos);
        });
        document.getElementById('btnNextHikmahAudio')?.addEventListener('click', () => {
          const list = getPlayableHikmahItems();
          if (!list.length) return;
          hikmahPlaylist.list = list;
          const pos = hikmahPlaylist.active ? Math.min(list.length - 1, hikmahPlaylist.index + 1) : 0;
          hikmahPlaylist.active = true;
          playHikmahPlaylistAt(pos);
        });
        syncHikmahAudioUI();
      }

      let currentFeaturedHikmahIndex = Math.floor(Math.random() * (allHikmahQuotes.length || 1));
      let activeHikmahCategory = 'all';
      let hikmahSearchQuery = '';

      function renderHikmahView(container) {
        if (!allHikmahQuotes || allHikmahQuotes.length === 0) {
          container.innerHTML = '<p class="text-muted" style="text-align:center; padding: 2rem;">Koleksi mutiara hikmah sedang dikemas kini.</p>';
          return;
        }

        const wrap = document.createElement('div');
        wrap.className = 'hikmah-container';

        // 1. Featured Hero Random Quote Card
        const heroCardEl = document.createElement('div');
        heroCardEl.className = 'hikmah-hero-card';
        heroCardEl.id = 'hikmahFeaturedCard';
        wrap.appendChild(heroCardEl);

        // 2. Toolbar (Search & Filter Chips)
        const toolbarEl = document.createElement('div');
        toolbarEl.className = 'hikmah-toolbar';
        toolbarEl.innerHTML = `
      <div class="hikmah-search-wrap">
        <span class="hikmah-search-icon">🔍</span>
        <input type="text" class="hikmah-search-input" id="hikmahSearchInput" placeholder="Cari kata hikmah, nama tokoh, dalil, atau topik..." value="${hikmahSearchQuery}">
      </div>
      <div class="hikmah-filter-chips" id="hikmahFilterChips">
        <button class="hikmah-chip-btn ${activeHikmahCategory === 'all' ? 'active' : ''}" data-cat="all">Semua (${allHikmahQuotes.length})</button>
        <button class="hikmah-chip-btn ${activeHikmahCategory === 'hadis' ? 'active' : ''}" data-cat="hadis">Hadis Nabi SAW</button>
        <button class="hikmah-chip-btn ${activeHikmahCategory === 'sahabat' ? 'active' : ''}" data-cat="sahabat">Sahabat & Khulafa'</button>
        <button class="hikmah-chip-btn ${activeHikmahCategory === 'rasyid' ? 'active' : ''}" data-cat="rasyid">Syeikh Ar-Rasyid</button>
        <button class="hikmah-chip-btn ${activeHikmahCategory === 'salaf' ? 'active' : ''}" data-cat="salaf">Ulama & Salaf</button>
        <button class="hikmah-chip-btn ${activeHikmahCategory === 'syair' ? 'active' : ''}" data-cat="syair">Syair Hikmah</button>
      </div>
    `;
        wrap.appendChild(toolbarEl);

        // 2b. Arabic TTS Voice & Playlist Bar
        const voiceBarEl = document.createElement('div');
        voiceBarEl.className = 'hikmah-voice-bar';
        voiceBarEl.id = 'hikmahVoiceBar';
        wrap.appendChild(voiceBarEl);

        // 3. Grid List of Quotes
        const gridEl = document.createElement('div');
        gridEl.className = 'hikmah-grid';
        gridEl.id = 'hikmahGrid';
        wrap.appendChild(gridEl);

        container.appendChild(wrap);

        // Render Featured Quote, Grid, and Voice Bar
        updateFeaturedCard(heroCardEl);
        updateHikmahGrid(gridEl);
        renderHikmahVoiceBar(voiceBarEl);

        // Attach Search listener
        const searchInputEl = toolbarEl.querySelector('#hikmahSearchInput');
        searchInputEl.addEventListener('input', (e) => {
          hikmahSearchQuery = e.target.value.toLowerCase().trim();
          updateHikmahGrid(gridEl);
          renderHikmahVoiceBar(voiceBarEl);
        });

        // Attach Filter Chips listeners
        toolbarEl.querySelectorAll('.hikmah-chip-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            toolbarEl.querySelectorAll('.hikmah-chip-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeHikmahCategory = btn.getAttribute('data-cat');
            updateHikmahGrid(gridEl);
            renderHikmahVoiceBar(voiceBarEl);
          });
        });
      }

      function updateFeaturedCard(cardEl) {
        if (!cardEl) cardEl = document.getElementById('hikmahFeaturedCard');
        if (!cardEl) return;

        const item = allHikmahQuotes[currentFeaturedHikmahIndex] || allHikmahQuotes[0];
        if (!item) return;

        const chIdx = (typeof item.chapterIndex === 'number') ? item.chapterIndex : (Math.max(0, (item.chapter_id || 1) - 1));
        const sIdx = (typeof item.subtopicIndex === 'number') ? item.subtopicIndex : 0;
        const chNum = item.chapterNumber || (data.chapters[chIdx] ? data.chapters[chIdx].number : 'Bab');
        const chTitle = item.chapterTitle || (data.chapters[chIdx] ? data.chapters[chIdx].title : '');
        const subTitle = item.subtopicTitle || (data.chapters[chIdx] && data.chapters[chIdx].subtopics[sIdx] ? data.chapters[chIdx].subtopics[sIdx].title : 'Topik');
        const speaker = item.speaker || item.tokoh || 'Tokoh Hikmah';
        const quoteText = item.quote || (item.arabic ? `« ${item.arabic} »\n\n“${item.translation || ''}”\n\n⚔️ Fiqh Haraki: ${item.dimensi || ''}` : '');

        cardEl.innerHTML = `
      <div class="hikmah-hero-header">
        <div class="hikmah-tag-group">
          <span class="hikmah-hero-badge">💎 MUTIARA HIKMAH PILIHAN</span>
          <span class="hikmah-speaker-pill">👤 ${speaker}</span>
        </div>
        <span style="font-size: 0.8rem; color: var(--gold-light); font-weight: 600;">#${currentFeaturedHikmahIndex + 1} daripada ${allHikmahQuotes.length}</span>
      </div>

      <div class="hikmah-hero-quote">
        ${formatHikmahQuote(quoteText)}
      </div>

      <div class="hikmah-hero-source">
        <span>📚 Sumber:</span>
        <strong>${chNum} — ${chTitle} (${subTitle})</strong>
      </div>

      <div class="hikmah-actions-row">
        ${item.arabic ? '<button type="button" class="hikmah-action-btn hikmah-btn-secondary" id="btnSpeakFeaturedHikmah"><span>🔊</span><span>Dengar Arab</span></button>' : ''}
        <button class="hikmah-action-btn hikmah-btn-primary" id="btnNextRandomHikmah">
          <span>🔄</span>
          <span>Jana Hikmah Lain (Rawak)</span>
        </button>
        <button class="hikmah-action-btn hikmah-btn-secondary" id="btnCopyFeaturedHikmah">
          <span>📋</span>
          <span>Salin Hikmah</span>
        </button>
        <button class="hikmah-action-btn hikmah-btn-emerald" id="btnReadChapterFeatured">
          <span>📖</span>
          <span>Buka Bahagian Lengkap</span>
        </button>
      </div>
    `;

        // Action button listeners
        const btnSpeakFeat = cardEl.querySelector('#btnSpeakFeaturedHikmah');
        if (btnSpeakFeat && item.arabic) {
          btnSpeakFeat.addEventListener('click', (e) => {
            e.stopPropagation();
            if (state.speakingScope && state.speakingScope.type === 'featured') {
              stopArabicSpeech();
              return;
            }
            hikmahPlaylist.active = false;
            speakArabicText(item.arabic, { type: 'featured', id: String(item.id || currentFeaturedHikmahIndex) });
          });
        }

        const btnNext = cardEl.querySelector('#btnNextRandomHikmah');
        if (btnNext) {
          btnNext.addEventListener('click', (e) => {
            e.stopPropagation();
            let nextIdx = Math.floor(Math.random() * allHikmahQuotes.length);
            if (nextIdx === currentFeaturedHikmahIndex && allHikmahQuotes.length > 1) {
              nextIdx = (nextIdx + 1) % allHikmahQuotes.length;
            }
            currentFeaturedHikmahIndex = nextIdx;
            updateFeaturedCard(cardEl);
          });
        }

        const btnCopy = cardEl.querySelector('#btnCopyFeaturedHikmah');
        if (btnCopy) {
          btnCopy.addEventListener('click', (e) => {
            e.stopPropagation();
            copyHikmahToClipboard(item);
          });
        }

        const btnRead = cardEl.querySelector('#btnReadChapterFeatured');
        if (btnRead) {
          btnRead.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateTo(chIdx, sIdx);
            setLayer('layer1');
          });
        }
      }

      function filterHikmahQuotes() {
        return allHikmahQuotes.filter(item => {
          // 1. Search query match
          if (hikmahSearchQuery) {
            const textToSearch = `${item.speaker || item.tokoh || ''} ${item.quote || ''} ${item.arabic || ''} ${item.translation || ''} ${item.chapterNumber || ''} ${item.chapterTitle || ''} ${item.subtopicTitle || ''}`.toLowerCase();
            if (!textToSearch.includes(hikmahSearchQuery)) {
              return false;
            }
          }

          // 2. Category match
          if (activeHikmahCategory === 'hadis') {
            return item.category === 'hadis';
          } else if (activeHikmahCategory === 'sahabat') {
            return item.category === 'sahabat';
          } else if (activeHikmahCategory === 'rasyid') {
            return item.category === 'rasyid';
          } else if (activeHikmahCategory === 'salaf') {
            return item.category === 'salaf';
          } else if (activeHikmahCategory === 'syair') {
            return item.category === 'syair';
          }

          return true; // 'all'
        });
      }

      function updateHikmahGrid(gridEl) {
        if (!gridEl) gridEl = document.getElementById('hikmahGrid');
        if (!gridEl) return;

        const filtered = filterHikmahQuotes();
        gridEl.innerHTML = '';

        if (filtered.length === 0) {
          gridEl.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
          <div style="font-size: 2.2rem; margin-bottom: 0.5rem;">🔍</div>
          <p style="font-weight: 600; color: var(--gold-light);">Tiada kata hikmah ditemui bagi carian ini</p>
          <small>Sila cuba kata kunci lain atau pilih tab 'Semua'.</small>
        </div>
      `;
          return;
        }

        filtered.forEach(item => {
          const card = document.createElement('div');
          card.className = 'hikmah-card';

          const chIdx = (typeof item.chapterIndex === 'number') ? item.chapterIndex : (Math.max(0, (item.chapter_id || 1) - 1));
          const sIdx = (typeof item.subtopicIndex === 'number') ? item.subtopicIndex : 0;
          const chNum = item.chapterNumber || (data.chapters[chIdx] ? data.chapters[chIdx].number : 'Bab');
          const subTitle = item.subtopicTitle || (data.chapters[chIdx] && data.chapters[chIdx].subtopics[sIdx] ? data.chapters[chIdx].subtopics[sIdx].title : 'Topik');
          const subDisplay = (subTitle && subTitle.length > 22) ? subTitle.substring(0, 20) + '..' : (subTitle || '');
          const speaker = item.speaker || item.tokoh || 'Tokoh Hikmah';
          const quoteId = item.id || `q_${item.number || ''}`;
          const arRaw = (item.arabic || '').trim();
          const quoteText = item.quote || (item.arabic ? `« ${item.arabic} »\n\n“${item.translation || ''}”\n\n⚔️ Fiqh Haraki: ${item.dimensi || ''}` : '');
          card.setAttribute('data-quote-id', String(quoteId));
          card.setAttribute('data-has-ar', arRaw ? '1' : '0');
          if (arRaw) card.setAttribute('data-ar-text', arRaw);

          card.innerHTML = `
        <div>
          <div class="hikmah-card-top">
            <span class="hikmah-card-speaker">👤 ${speaker}</span>
            <span class="hikmah-card-index">#${quoteId}</span>
          </div>
          <div class="hikmah-card-body">
            ${formatHikmahQuote(quoteText)}
          </div>
        </div>
        <div class="hikmah-card-footer">
          <span class="hikmah-card-chapter" title="Buka bahagian ini">${chNum}: ${subDisplay}</span>
          <div class="hikmah-card-actions">
            ${arRaw ? '<button type="button" class="hikmah-card-btn btn-listen-card" title="Dengar bacaan teks Arab Fusha"><span>🔊</span><span>Dengar</span></button>' : ''}
            <button type="button" class="hikmah-card-btn btn-copy-card" title="Salin kata hikmah ini">
              <span>📋</span>
              <span>Salin</span>
            </button>
            <button type="button" class="hikmah-card-btn btn-read-card" title="Buka bahagian lengkap">
              <span>📖</span>
              <span>Topik</span>
            </button>
          </div>
        </div>
      `;

          // Listen listener (Arabic TTS)
          const listenBtn = card.querySelector('.btn-listen-card');
          if (listenBtn && arRaw) {
            listenBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              if (state.speakingScope && state.speakingScope.type === 'card' && String(state.speakingScope.id) === String(quoteId)) {
                stopArabicSpeech();
                return;
              }
              hikmahPlaylist.active = false;
              speakArabicText(arRaw, { type: 'card', id: String(quoteId) });
            });
          }

          // Copy listener
          const copyBtn = card.querySelector('.btn-copy-card');
          if (copyBtn) {
            copyBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              copyHikmahToClipboard(item);
            });
          }

          // Read Chapter listener
          const readBtn = card.querySelector('.btn-read-card');
          if (readBtn) {
            readBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              navigateTo(chIdx, sIdx);
              setLayer('layer1');
            });
          }

          const chBtn = card.querySelector('.hikmah-card-chapter');
          if (chBtn) {
            chBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              navigateTo(chIdx, sIdx);
              setLayer('layer1');
            });
          }

          gridEl.appendChild(card);
        });
        syncHikmahAudioUI();
      }

      function formatHikmahQuote(text) {
        if (!text) return '';
        let formatted = text;

        // Bersihkan sebarang aksara sesat '>' atau '&gt;' di permulaan baris
        formatted = formatted.replace(/^[ \t]*(?:>|&gt;)[ \t]*/gm, '');

        // 1. Sorot teks Arab « ... » dengan jajaran RTL & Amiri Gold sempurna
        // Gunakan [\s\S]*? agar dapat memadankan bait syair berbilang baris
        formatted = formatted.replace(/«\s*([\s\S]*?)\s*»/g, (match, p1) => {
          const rawLines = p1.split('\n')
            .map(l => l.replace(/^[ \t]*(?:>|&gt;)[ \t]*/, '').trim())
            .filter(Boolean);

          const arCount = (p1.match(/[\u0600-\u06FF]/g) || []).length;
          const latCount = (p1.match(/[a-zA-Z]/g) || []).length;

          if (arCount > 0 && arCount >= latCount) {
            if (rawLines.length > 1) {
              const linesHtml = rawLines
                .map(line => `<div class="ar-verse-line" dir="rtl" style="display: block !important; width: 100% !important; direction: rtl !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important; unicode-bidi: isolate !important; line-height: 2.2 !important; margin: 0 0 0.45rem 0 !important;">${line}</div>`)
                .join('');
              return `<div class="ar-quote ar-poem-quote" dir="rtl" style="display: block !important; width: 100% !important; direction: rtl !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important; unicode-bidi: isolate !important;">${linesHtml}</div>`;
            } else {
              return `<div class="ar-quote" dir="rtl" style="display: block !important; width: 100% !important; direction: rtl !important; text-align: right !important; text-align-last: right !important; -webkit-text-align-last: right !important; unicode-bidi: isolate !important;">${rawLines[0] || p1}</div>`;
            }
          }
          return `« ${p1} »`;
        });

        // 2. Terjemahan petikan Melayu: “...” atau "“...”"
        formatted = formatted.replace(/(?:^|\n)\s*["“]\s*“?([\s\S]*?)”\s*["”]?\s*(?=\n|$)/g, (m, p1) => {
          return `<div class="hikmah-trans-text">“${p1.trim()}”</div>`;
        });
        // Fallback untuk sebarang baki “...”
        formatted = formatted.replace(/“\s*([\s\S]*?)\s*”/g, '<div class="hikmah-trans-text">“$1”</div>');

        // 3. Panggilan Fiqh Tarbawi Haraki
        formatted = formatted.replace(/⚔️\s*(?:Fiqh Tarbawi Haraki|Fiqh Haraki):\s*([\s\S]*)$/i, (m, p1) => {
          return `<div class="hikmah-fiqh-box"><span class="hikmah-fiqh-badge">⚔️ Fiqh Tarbawi Haraki</span><div class="hikmah-fiqh-text">${p1.trim()}</div></div>`;
        });

        // 4. Penyelarasan baris baharu
        formatted = formatted.replace(/\n\n/g, '<div style="margin-top: 0.65rem;"></div>');
        return formatted;
      }

      function copyHikmahToClipboard(item) {
        const chIdx = (typeof item.chapterIndex === 'number') ? item.chapterIndex : (Math.max(0, (item.chapter_id || 1) - 1));
        const sIdx = (typeof item.subtopicIndex === 'number') ? item.subtopicIndex : 0;
        const speaker = item.speaker || item.tokoh || 'Tokoh Hikmah';
        const chNum = item.chapterNumber || (data.chapters[chIdx] ? data.chapters[chIdx].number : 'Bab');
        const chTitle = item.chapterTitle || (data.chapters[chIdx] ? data.chapters[chIdx].title : '');
        const subTitle = item.subtopicTitle || (data.chapters[chIdx] && data.chapters[chIdx].subtopics[sIdx] ? data.chapters[chIdx].subtopics[sIdx].title : 'Topik');
        const quoteText = item.quote || (item.arabic ? `« ${item.arabic} »\n\n“${item.translation || ''}”\n\n⚔️ Fiqh Haraki: ${item.dimensi || ''}` : '');

        const textToCopy = `💎 ${allHikmahQuotes.length} MUTIARA KATA\n(Hadis Nabi SAW + Tokoh & Pejuang)\n` +
          `👤 ${speaker}\n` +
          `━━━━━━━━━━━━━━━━━━━\n\n` +
          `${quoteText}\n\n` +
          `📚 Sumber: ${chNum} — ${chTitle}\n` +
          `📑 Topik: ${subTitle}\n` +
          `🌟 Kitab Tanẓīr al-Taghyīr — Syeikh Muhammad Ahmad al-Rasyid\n` +
          `🌐 https://najsha97-rgb.github.io/teorisasi-taghyir/`;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(textToCopy).then(() => {
            showToast('Kata hikmah berjaya disalin! Sedia untuk dikongsi 💎');
          }).catch(() => {
            fallbackCopyText(textToCopy);
          });
        } else {
          fallbackCopyText(textToCopy);
        }
      }

      function fallbackCopyText(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
          document.execCommand('copy');
          showToast('Kata hikmah berjaya disalin! Sedia untuk dikongsi 💎');
        } catch (err) {
          showToast('Gagal menyalin teks');
        }
        document.body.removeChild(textArea);
      }

      // Helper to format text with proper Italic for Latin book titles, keeping Arabic upright
      function formatSmartItalicHtml(str) {
        if (!str) return '';
        str = str.replace(/:\s*>\s*/g, ': ').replace(/\n>\s*/g, '\n');
        let out = str.replace(/\*(.*?)\*/g, (match, p1) => {
          if (/[\u0600-\u06FF]/.test(p1)) {
            const arWordRegex = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u064B-\u0652]+(?:\s+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u064B-\u0652]+)*/g;
            return p1.replace(arWordRegex, function (ar) {
              if (!/[\u0600-\u06FF]/.test(ar)) return ar;
              return `<span class="arabic-text-amiri-gold" dir="rtl" style="font-family: 'Amiri', serif !important; color: var(--gold-light, #fde047) !important; font-style: normal !important; font-weight: 700 !important; font-size: 1.15em !important; display: inline-block;">${ar.trim()}</span>`;
            });
          }
          return `<em>${p1}</em>`;
        });
        out = out.replace(/﴿([\u0600-\u06FF\s\.\,\؛\:\!«»\(\)\[\]\-\d]+)﴾/g, '<span class="arabic-inline quran-verse arabic-text-amiri-gold" dir="rtl" style="font-family: \'Amiri\', serif !important; color: var(--gold-light, #fde047) !important; font-style: normal !important;">﴿$1﴾</span>');
        out = out.replace(/«([\u0600-\u06FF\s\.\,\؛\:\!\(\)\[\]\-\d]+)»/g, '<span class="arabic-inline hadith-text arabic-text-amiri-gold" dir="rtl" style="font-family: \'Amiri\', serif !important; color: var(--gold-light, #fde047) !important; font-style: normal !important;">«$1»</span>');
        out = out.replace(/\(([\u0600-\u06FF\s\.\,\،\؛\:\!]{2,})\)/g, function (match, p1) {
          const cleanAr = p1.trim();
          if (cleanAr.length > 30) {
            return `<span class="arabic-title-center-block" dir="rtl">(${cleanAr})</span>`;
          }
          return `<span class="arabic-inline-bracketed" style="display: inline !important; unicode-bidi: isolate !important; color: var(--gold-light, #fde047) !important; font-family: 'Amiri', serif !important; font-size: 1.15em !important; font-style: normal !important; white-space: nowrap !important;">(<span dir="rtl" style="unicode-bidi: isolate;">${cleanAr}</span>)</span>`;
        });
        // Balut sebarang teks Arab bebas di luar tag HTML dengan font Amiri Gold
        const tokens = out.split(/(<[^>]+>)/g);
        const arRegex = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u064B-\u0652]+(?:\s+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u064B-\u0652]+)*/g;
        out = tokens.map(token => {
          if (token.startsWith('<') && token.endsWith('>')) return token;
          return token.replace(arRegex, function (ar) {
            if (!/[\u0600-\u06FF]/.test(ar)) return ar;
            return `<span class="arabic-inline arabic-text-amiri-gold" dir="rtl" style="font-family: 'Amiri', serif !important; color: var(--gold-light, #fde047) !important; font-style: normal !important; font-size: 1.18em !important; unicode-bidi: isolate;">${ar.trim()}</span>`;
          });
        }).join('');
        return out;
      }

      if ('speechSynthesis' in window) {
        window.speechSynthesis.addEventListener('voiceschanged', () => {
          if (state.layer === 'layer3') renderHikmahVoiceBar();
        });
      }

      const footerHomeBtn = document.getElementById('footerHomeBtn');
      if (footerHomeBtn) {
        footerHomeBtn.addEventListener('click', (e) => {
          e.preventDefault();
          goHomeToFrontpage();
        });
      }
      const brandHomeBtn = document.getElementById('brandHomeBtn');
      if (brandHomeBtn) {
        brandHomeBtn.style.cursor = 'pointer';
        brandHomeBtn.addEventListener('click', (e) => {
          if (mobileMenuBtn && (e.target === mobileMenuBtn || mobileMenuBtn.contains(e.target))) return;
          goHomeToFrontpage();
        });
      }

      // =========================================================================
      // ENJIN KUIZ INTERAKTIF 5 JENIS (SEIMBANG + SKEMA JAWAPAN TERKUNCI)
      // =========================================================================
      const QUIZ_STORAGE_KEY = 'tanzir_quiz_state_v1';
      let quizState = {
        activeGroupId: 'g1',
        answers: {},
        responses: {},
        schemaOpen: {},
        endBoxOpen: {}
      };
      try {
        const savedQuiz = JSON.parse(localStorage.getItem(QUIZ_STORAGE_KEY) || 'null');
        if (savedQuiz && typeof savedQuiz === 'object') {
          quizState.activeGroupId = savedQuiz.activeGroupId || 'g1';
          quizState.answers = savedQuiz.answers || {};
          quizState.responses = savedQuiz.responses || {};
          quizState.schemaOpen = savedQuiz.schemaOpen || {};
          quizState.endBoxOpen = savedQuiz.endBoxOpen || {};
        }
      } catch (e) { }

      function saveQuizState() {
        try { localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(quizState)); } catch (e) { }
      }

      function escapeQuizHtml(str) {
        return String(str || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      }

      function getQuizGroups() { return Array.isArray(window.TANZIR_QUIZ_GROUPS) ? window.TANZIR_QUIZ_GROUPS : []; }
      function getAllQuizItems() { return Array.isArray(window.TANZIR_QUIZ) ? window.TANZIR_QUIZ : []; }

      function getGroupItemsWithIndex(groupId) {
        const all = getAllQuizItems();
        const out = [];
        for (let i = 0; i < all.length; i++) {
          if (all[i].groupId === groupId) out.push({ item: all[i], idx: i });
        }
        return out;
      }

      function getGroupStats(groupId) {
        const list = getGroupItemsWithIndex(groupId);
        let answered = 0, correct = 0;
        list.forEach(({ idx }) => {
          if (Object.prototype.hasOwnProperty.call(quizState.answers, idx)) {
            answered++;
            if (quizState.answers[idx]) correct++;
          }
        });
        return { total: list.length, answered, correct };
      }

      function getOverallStats() {
        const all = getAllQuizItems();
        let answered = 0, correct = 0;
        for (let i = 0; i < all.length; i++) {
          if (Object.prototype.hasOwnProperty.call(quizState.answers, i)) {
            answered++;
            if (quizState.answers[i]) correct++;
          }
        }
        const pct = all.length ? Math.round((correct / all.length) * 100) : 0;
        return { total: all.length, answered, correct, pct };
      }

      function openQuizLockModal(answered, total) {
        const modal = document.getElementById('quizLockModal');
        const prog = document.getElementById('quizLockProgress');
        if (prog) prog.textContent = `${answered} / ${total} soalan dijawab`;
        if (modal) {
          modal.style.display = 'flex';
          modal.classList.add('show');
        }
      }

      function closeQuizLockModal() {
        const modal = document.getElementById('quizLockModal');
        if (modal) {
          modal.classList.remove('show');
          modal.style.display = 'none';
        }
      }

      const quizLockCloseBtn = document.getElementById('quizLockCloseBtn');
      const quizLockModalEl = document.getElementById('quizLockModal');
      if (quizLockCloseBtn) quizLockCloseBtn.addEventListener('click', closeQuizLockModal);
      if (quizLockModalEl) quizLockModalEl.addEventListener('click', (e) => {
        if (e.target === quizLockModalEl) closeQuizLockModal();
      });

      const TRANSLIT_CONSONANTS = [
        ['ا / أ / إ', '— (awal) / ’', 'Aḥmad, Islām, al-Qur’ān, taghyīr'],
        ['ب', 'b', 'bāb, bahjat al-ghad, bay‘ah'],
        ['ت', 't', 'tanẓīr, taghyīr, tarbiyah'],
        ['ث', 'th', 'al-thaman al-aḥmar, thawābit, ḥadīth'],
        ['ج', 'j', 'jihād, jamā‘ah, al-jīl'],
        ['ح', 'ḥ', 'al-aḥmar, ḥarakī, Muḥammad'],
        ['خ', 'kh', 'al-akhḍar, khilāfah, akhlāq'],
        ['د', 'd', 'al-dākin, da‘wah, dīn'],
        ['ذ', 'dh', 'al-dhikr, dhimmah, al-nadhīr'],
        ['ر', 'r', 'al-Rashid, risālah, rūḥ'],
        ['ز', 'z', 'zamān, zakāh, al-mīzān'],
        ['س', 's', 'siyāsah, salām, sakīnah'],
        ['ش', 'sy', 'syarī‘ah, syūrā, syu‘ūr'],
        ['ص', 'ṣ', 'ṣabr, maṣlaḥah, ikhlāṣ'],
        ['ض', 'ḍ', 'al-akhḍar, farḍ, ḍarūrah'],
        ['ط', 'ṭ', 'ṭāghūt, ṭarīq, takhṭīṭ'],
        ['ظ', 'ẓ', 'tanẓīr, ẓāhir, niẓām'],
        ['ع', '‘', 'al-da‘wah, ‘aql, syar‘ī'],
        ['غ', 'gh', 'al-taghyīr, al-ghad, ghāyah'],
        ['ف', 'f', 'fiqh, farḍ, fann'],
        ['ق', 'q', 'al-qā‘ al-dākin, qiyādah, al-qiyam'],
        ['ك', 'k', 'al-dākin, kitāb, ḥikmah'],
        ['ل', 'l', 'li-llāh, al-‘adl, al-lughah'],
        ['م', 'm', 'al-thaman, muḥāfaẓah, ummah'],
        ['ن', 'n', 'tanẓīr, al-naṣr, nafs'],
        ['هـ', 'h', 'himmah, hidāyah, hijrah'],
        ['و', 'w', 'waḥy, watan, wafā’'],
        ['ي', 'y', 'al-taghyīr, ḥarakiyyah, yaqīn'],
        ['ة', 'h / t', 'bahjah (waqaf) · bahjat al-ghad (iḍāfah)'],
        ['ء', '’', 'al-qā’, syuhadā’, ‘ulamā’'],
      ];

      function renderTranslitModal() {
        const body = document.getElementById('translitModalBody');
        if (!body) return;
        const half = Math.ceil(TRANSLIT_CONSONANTS.length / 2);
        const renderRows = (rows) => rows.map(([ar, rumi, ex]) => `
          <tr>
            <td class="translit-ar-glyph" dir="rtl" lang="ar">${escapeQuizHtml(ar)}</td>
            <td><span class="translit-rumi-code">${escapeQuizHtml(rumi)}</span></td>
            <td><em>${escapeQuizHtml(ex)}</em></td>
          </tr>
        `).join('');
        body.innerHTML = `
          <div class="translit-intro">
            <h2>Piawaian Transliterasi Arab–Rumi <em>Tanẓīr al-Taghyīr</em></h2>
            <div class="translit-intro-p">Aplikasi ini menggunakan sistem transliterasi ilmiah <strong>Akademik Nusantara / JAKIM–DBP</strong> (berasaskan jadual Library of Congress dengan penyesuaian konsonan Melayu seperti <strong>sy</strong> bagi <em>ش</em>), agar bacaan istilah teori perubahan haraki dan nama tokoh kekal tepat serta seragam.</div>
          </div>
          <div>
            <h3 class="translit-section-title">1. Jadual Padanan Konsonan Arab – Rumi (30 Huruf &amp; Tanda)</h3>
            <div class="translit-two-col">
              <div class="translit-table-wrap"><table class="translit-table"><thead><tr><th>Huruf</th><th>Rumi</th><th>Contoh dalam Aplikasi</th></tr></thead><tbody>${renderRows(TRANSLIT_CONSONANTS.slice(0, half))}</tbody></table></div>
              <div class="translit-table-wrap"><table class="translit-table"><thead><tr><th>Huruf</th><th>Rumi</th><th>Contoh dalam Aplikasi</th></tr></thead><tbody>${renderRows(TRANSLIT_CONSONANTS.slice(half))}</tbody></table></div>
            </div>
          </div>
          <div>
            <h3 class="translit-section-title">2. Vokal Pendek, Vokal Panjang (Mad), Diftong &amp; Syaddah</h3>
            <div class="translit-table-wrap">
              <table class="translit-table">
                <thead><tr><th>Kategori</th><th>Tanda / Gabungan</th><th>Padanan Rumi</th><th>Contoh Penggunaan</th></tr></thead>
                <tbody>
                  <tr><td>Vokal Pendek</td><td><span class="translit-ar-glyph" dir="rtl" lang="ar">فَتْحَة · كَسْرَة · ضَمَّة</span></td><td><span class="translit-rumi-code">a · i · u</span></td><td><em>fiqh, ‘ilm, al-ghad</em></td></tr>
                  <tr><td>Vokal Panjang (Mad)</td><td><span class="translit-ar-glyph" dir="rtl" lang="ar">ا / ى · ي · و</span></td><td><span class="translit-rumi-code">ā · ī · ū</span></td><td><em>al-Qā‘, tanẓīr, taghyīr</em></td></tr>
                  <tr><td>Diftong</td><td><span class="translit-ar-glyph" dir="rtl" lang="ar">ـَوْ · ـَيْ</span></td><td><span class="translit-rumi-code">aw · ay</span></td><td><em>dawlah, bay‘ah, qawm</em></td></tr>
                  <tr><td>Syaddah / Tasydīd</td><td>Huruf berganda</td><td><span class="translit-rumi-code">yy, bb, -iyy / -iyyah</span></td><td><em>Muḥammad, ummah, ḥarakiyyah</em></td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h3 class="translit-section-title">3. Kaedah Penulisan &amp; Penyelarasan Bahasa Melayu</h3>
            <ul class="translit-rules-list">
              <li><strong>Kata Sandang (<em>Alif-Lām</em> / الـ):</strong> Ditulis secara seragam dengan <strong>al-</strong> tanpa asimilasi syamsiah demi menjaga akar kata Arab (cth: <em>al-Taghyīr</em>, <em>al-Thaman</em>, <em>al-Qā‘</em>).</li>
              <li><strong>Pembezaan <em>‘Ayn</em> (‘) dan <em>Hamzah</em> (’):</strong> Konsonan <strong>ع</strong> diwakili koma terbalik membuka (<strong>‘</strong>, cth: <em>al-qā‘</em>, <em>da‘wah</em>), manakala hamzah tengah/akhir <strong>ء</strong> diwakili apostrof menutup (<strong>’</strong>, cth: <em>syuhadā’</em>, <em>‘ulamā’</em>).</li>
              <li><strong>Kata Pinjaman DBP vs Istilah Teknikal:</strong> Kata serapan baku DBP dikekalkan selesa dibaca dalam prosa Melayu (<em>al-Quran, hadis, solat, jihad, dakwah, tarbiah</em>), manakala judul, nama tokoh dan istilah khusus Arab menggunakan transliterasi penuh.</li>
            </ul>
          </div>
        `;
      }

      window.openTranslitModal = function () {
        renderTranslitModal();
        const modal = document.getElementById('translitModal');
        if (modal) {
          modal.style.display = 'flex';
          modal.classList.add('show');
          document.body.style.overflow = 'hidden';
        }
      };

      window.closeTranslitModal = function () {
        const modal = document.getElementById('translitModal');
        if (modal) {
          modal.classList.remove('show');
          modal.style.display = 'none';
          document.body.style.overflow = '';
        }
      };

      const translitModalEl = document.getElementById('translitModal');
      if (translitModalEl) {
        translitModalEl.addEventListener('click', (e) => {
          if (e.target === translitModalEl) window.closeTranslitModal();
        });
      }

      function typeLabel(t) {
        if (t === 'single') return '1. MCQ Jawapan Tunggal';
        if (t === 'multi') return '2. MCQ Multi Jawapan';
        if (t === 'match') return '3. Padanan A - B';
        if (t === 'tf') return '4. Betul / Salah';
        if (t === 'fill') return '5. Isi Tempat Kosong';
        return 'Soalan';
      }

      function formatOfficialAnswer(q) {
        if (q.type === 'single') return q.opts[q.ans] || '';
        if (q.type === 'multi') return (q.ans || []).map(i => q.opts[i]).filter(Boolean).join('; ');
        if (q.type === 'tf') return q.ans ? 'BETUL' : 'SALAH';
        if (q.type === 'match') return (q.pairs || []).map(p => `${p.a} -> ${p.b}`).join(' | ');
        if (q.type === 'fill') return (q.blanks || []).map((b, i) => `[${i + 1}] ${b.opts[b.ans]}`).join('; ');
        return '';
      }

      function buildSchemaBoxHtml(groupId) {
        const list = getGroupItemsWithIndex(groupId);
        let rows = '';
        list.forEach(({ item }, n) => {
          rows += `<div class="quiz-schema-row"><strong>S${n + 1} (${escapeQuizHtml(item.topic || typeLabel(item.type))}):</strong> ${escapeQuizHtml(formatOfficialAnswer(item))}<div style="opacity:0.88;margin-top:2px;">Huraian: ${escapeQuizHtml(item.exp || '')}</div></div>`;
        });
        return `<div class="quiz-schema-box" id="quizSchemaBox"><div class="quiz-schema-title">🔓 Skema Jawapan Rasmi Bahagian Ini (${list.length} Soalan)</div>${rows}</div>`;
      }

      function renderQuizCardsInto(containerEl, groupId, rerenderFn) {
        const list = getGroupItemsWithIndex(groupId);
        const matchTemp = {};

        list.forEach(({ item: q, idx }, n) => {
          const card = document.createElement('div');
          card.className = 'quiz-card';
          card.setAttribute('data-qidx', String(idx));

          const isDone = Object.prototype.hasOwnProperty.call(quizState.answers, idx);
          const isOk = !!quizState.answers[idx];
          const userResp = quizState.responses[idx];

          let bodyHtml = `<div class="quiz-card-head"><span class="quiz-num-badge">Soalan ${n + 1}</span><span class="quiz-type-badge">${typeLabel(q.type)}</span></div>`;
          if (q.topic) bodyHtml += `<div class="quiz-topic-label">${escapeQuizHtml(q.topic)}</div>`;
          if (q.type !== 'fill') bodyHtml += `<div class="quiz-q-text">${escapeQuizHtml(q.q)}</div>`;

          if (q.type === 'single') {
            bodyHtml += '<div class="quiz-opts">';
            q.opts.forEach((opt, oi) => {
              let cls = 'quiz-opt-btn';
              if (isDone) {
                if (oi === q.ans) cls += ' correct';
                else if (userResp === oi) cls += ' wrong';
              }
              bodyHtml += `<button type="button" class="${cls}" data-action="single" data-opt="${oi}" ${isDone ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}. ${escapeQuizHtml(opt)}</button>`;
            });
            bodyHtml += '</div>';
          } else if (q.type === 'tf') {
            bodyHtml += `<div class="quiz-tf-row">`;
            [{ val: true, label: 'BETUL' }, { val: false, label: 'SALAH' }].forEach(opt => {
              let cls = 'quiz-tf-btn';
              if (isDone) {
                if (opt.val === q.ans) cls += ' correct';
                else if (userResp === opt.val) cls += ' wrong';
              }
              bodyHtml += `<button type="button" class="${cls}" data-action="tf" data-val="${opt.val}" ${isDone ? 'disabled' : ''}>${opt.label}</button>`;
            });
            bodyHtml += `</div>`;
          } else if (q.type === 'multi') {
            const picked = Array.isArray(userResp) ? userResp : [];
            bodyHtml += '<div class="quiz-opts">';
            q.opts.forEach((opt, oi) => {
              let cls = 'quiz-multi-item';
              const chk = picked.includes(oi) ? 'checked' : '';
              if (isDone) {
                if (q.ans.includes(oi)) cls += ' correct';
                else if (picked.includes(oi)) cls += ' wrong';
              }
              bodyHtml += `<label class="${cls}"><input type="checkbox" value="${oi}" ${chk} ${isDone ? 'disabled' : ''}> <span>${escapeQuizHtml(opt)}</span></label>`;
            });
            bodyHtml += '</div>';
            if (!isDone) {
              bodyHtml += `<div style="margin-top:0.65rem;"><button type="button" class="fq-btn primary" data-action="check-multi">✓ Semak Pilihan</button></div>`;
            }
          } else if (q.type === 'fill') {
            const savedVals = Array.isArray(userResp) ? userResp : [];
            const rawTpl = Array.isArray(q.parts) ? q.parts.join(' ') : String(q.template || q.q || '');
            const parts = rawTpl.split(/(\[\d+\]|\{\d+\})/);
            let fillHtml = '';
            if (q.q && Array.isArray(q.parts)) {
              fillHtml += `<div class="quiz-q-text" style="margin-bottom:0.45rem;">${escapeQuizHtml(q.q)}</div>`;
            }
            parts.forEach(part => {
              const m = /^[\[{](\d+)[\]}]$/.exec(part);
              if (m) {
                const bi = parseInt(m[1], 10);
                const blank = (q.blanks || [])[bi];
                if (blank) {
                  let selCls = 'quiz-fill-select';
                  if (isDone) {
                    selCls += (savedVals[bi] === blank.ans) ? ' correct' : ' wrong';
                  }
                  fillHtml += `<select class="${selCls}" data-blank="${bi}" ${isDone ? 'disabled' : ''}><option value="">-- pilih --</option>`;
                  blank.opts.forEach((o, oi) => {
                    const selectedAttr = (isDone && savedVals[bi] === oi) ? 'selected' : '';
                    fillHtml += `<option value="${oi}" ${selectedAttr}>${escapeQuizHtml(o)}</option>`;
                  });
                  fillHtml += `</select>`;
                }
              } else {
                fillHtml += escapeQuizHtml(part);
              }
            });
            bodyHtml += `<div class="quiz-fill-wrap">${fillHtml}</div>`;
            if (!isDone) {
              bodyHtml += `<button type="button" class="fq-btn primary" data-action="check-fill">✓ Semak Isian</button>`;
            }
          } else if (q.type === 'match') {
            const pairs = q.pairs || [];
            const bIndices = pairs.map((_, bi) => bi);
            const rotatedB = bIndices.map((_, k) => (k + 1) % bIndices.length);
            const solvedMap = (userResp && typeof userResp === 'object') ? userResp : {};
            matchTemp[idx] = { selA: null, pairsMap: Object.assign({}, solvedMap) };

            let colA = `<div class="quiz-match-col-title">Kotak A (Konsep / Premis)</div>`;
            pairs.forEach((p, ai) => {
              const paired = Object.prototype.hasOwnProperty.call(solvedMap, ai);
              colA += `<button type="button" class="quiz-match-chip ${isDone || paired ? 'matched' : ''}" data-match-side="A" data-ai="${ai}" ${isDone || paired ? 'disabled' : ''}>${ai + 1}. ${escapeQuizHtml(p.a)}</button>`;
            });

            let colB = `<div class="quiz-match-col-title">Kotak B (Padanan Tepat)</div>`;
            const usedBs = new Set(Object.values(solvedMap));
            rotatedB.forEach((bi) => {
              const pairedB = isDone || usedBs.has(bi);
              colB += `<button type="button" class="quiz-match-chip ${pairedB ? 'matched' : ''}" draggable="${!pairedB}" data-match-side="B" data-bi="${bi}" ${pairedB ? 'disabled' : ''}>${escapeQuizHtml(pairs[bi].b)}</button>`;
            });
            bodyHtml += `<div class="quiz-match-grid"><div>${colA}</div><div>${colB}</div></div>`;
          }

          const expCls = isDone ? (isOk ? 'quiz-exp show ok' : 'quiz-exp show err') : 'quiz-exp';
          const expPrefix = isDone ? (isOk ? '✅ Tepat! ' : '❌ Kurang tepat. ') : '';
          bodyHtml += `<div class="${expCls}">${isDone ? expPrefix + escapeQuizHtml(q.exp || '') : ''}</div>`;

          card.innerHTML = bodyHtml;

          if (!isDone) {
            if (q.type === 'single') {
              card.querySelectorAll('[data-action="single"]').forEach(btn => {
                btn.addEventListener('click', () => {
                  const keepY = window.scrollY;
                  const oi = parseInt(btn.getAttribute('data-opt'), 10);
                  quizState.responses[idx] = oi;
                  quizState.answers[idx] = (oi === q.ans);
                  saveQuizState();
                  rerenderFn();
                  requestAnimationFrame(() => window.scrollTo(0, keepY));
                });
              });
            } else if (q.type === 'tf') {
              card.querySelectorAll('[data-action="tf"]').forEach(btn => {
                btn.addEventListener('click', () => {
                  const keepY = window.scrollY;
                  const val = (btn.getAttribute('data-val') === 'true');
                  quizState.responses[idx] = val;
                  quizState.answers[idx] = (val === q.ans);
                  saveQuizState();
                  rerenderFn();
                  requestAnimationFrame(() => window.scrollTo(0, keepY));
                });
              });
            } else if (q.type === 'multi') {
              const checkBtn = card.querySelector('[data-action="check-multi"]');
              if (checkBtn) {
                checkBtn.addEventListener('click', () => {
                  const checked = Array.from(card.querySelectorAll('input[type="checkbox"]:checked')).map(i => parseInt(i.value, 10)).sort((a, b) => a - b);
                  if (checked.length === 0) {
                    showToast('Sila tandakan sekurang-kurangnya satu jawapan sebelum menyemak.');
                    return;
                  }
                  const keepY = window.scrollY;
                  const ansSorted = (q.ans || []).slice().sort((a, b) => a - b);
                  const ok = checked.length === ansSorted.length && checked.every((v, k) => v === ansSorted[k]);
                  quizState.responses[idx] = checked;
                  quizState.answers[idx] = ok;
                  saveQuizState();
                  rerenderFn();
                  requestAnimationFrame(() => window.scrollTo(0, keepY));
                });
              }
            } else if (q.type === 'fill') {
              const checkFillBtn = card.querySelector('[data-action="check-fill"]');
              if (checkFillBtn) {
                checkFillBtn.addEventListener('click', () => {
                  const selects = Array.from(card.querySelectorAll('select.quiz-fill-select'));
                  const chosen = selects.map(s => s.value === '' ? -1 : parseInt(s.value, 10));
                  if (chosen.some(v => v < 0)) {
                    showToast('Sila lengkapkan semua tempat kosong sebelum menyemak.');
                    return;
                  }
                  const keepY = window.scrollY;
                  const ok = (q.blanks || []).every((b, bi) => chosen[bi] === b.ans);
                  quizState.responses[idx] = chosen;
                  quizState.answers[idx] = ok;
                  saveQuizState();
                  rerenderFn();
                  requestAnimationFrame(() => window.scrollTo(0, keepY));
                });
              }
            } else if (q.type === 'match') {
              const pairs = q.pairs || [];
              const handlePairAttempt = (ai, bi, btnA, btnB) => {
                if (ai === bi) {
                  matchTemp[idx].pairsMap[ai] = bi;
                  matchTemp[idx].selA = null;
                  if (btnA) { btnA.classList.remove('selected'); btnA.classList.add('matched'); btnA.disabled = true; }
                  if (btnB) { btnB.classList.add('matched'); btnB.disabled = true; btnB.setAttribute('draggable', 'false'); }
                  if (Object.keys(matchTemp[idx].pairsMap).length === pairs.length) {
                    const keepY = window.scrollY;
                    quizState.responses[idx] = Object.assign({}, matchTemp[idx].pairsMap);
                    quizState.answers[idx] = true;
                    saveQuizState();
                    rerenderFn();
                    requestAnimationFrame(() => window.scrollTo(0, keepY));
                  }
                } else {
                  if (btnB) {
                    btnB.classList.add('wrong-flash');
                    setTimeout(() => btnB.classList.remove('wrong-flash'), 450);
                  }
                  showToast('Padanan belum tepat — cuba padankan dengan konsep yang sepadan.');
                }
              };

              card.querySelectorAll('[data-match-side="A"]').forEach(btnA => {
                const ai = parseInt(btnA.getAttribute('data-ai'), 10);
                btnA.addEventListener('click', () => {
                  card.querySelectorAll('[data-match-side="A"]').forEach(el => el.classList.remove('selected'));
                  matchTemp[idx].selA = ai;
                  btnA.classList.add('selected');
                });
                btnA.addEventListener('dragover', (e) => { e.preventDefault(); });
                btnA.addEventListener('drop', (e) => {
                  e.preventDefault();
                  const biStr = e.dataTransfer ? e.dataTransfer.getData('text/plain') : '';
                  const bi = parseInt(biStr, 10);
                  if (!isNaN(bi)) {
                    const btnB = card.querySelector(`[data-match-side="B"][data-bi="${bi}"]`);
                    handlePairAttempt(ai, bi, btnA, btnB);
                  }
                });
              });

              card.querySelectorAll('[data-match-side="B"]').forEach(btnB => {
                const bi = parseInt(btnB.getAttribute('data-bi'), 10);
                btnB.addEventListener('dragstart', (e) => {
                  if (e.dataTransfer) e.dataTransfer.setData('text/plain', String(bi));
                });
                btnB.addEventListener('click', () => {
                  const selA = matchTemp[idx].selA;
                  if (selA === null || selA === undefined) {
                    showToast('Pilih satu item daripada Kotak A dahulu.');
                    return;
                  }
                  const btnA = card.querySelector(`[data-match-side="A"][data-ai="${selA}"]`);
                  handlePairAttempt(selA, bi, btnA, btnB);
                });
              });
            }
          }

          containerEl.appendChild(card);
        });
      }

      function renderQuizDashboard(contentBody) {
        const groups = getQuizGroups();
        if (!groups.length) {
          contentBody.innerHTML = '<div class="quiz-dash-card">Data kuiz belum dimuatkan.</div>';
          return;
        }
        if (!groups.some(g => g.id === quizState.activeGroupId)) {
          quizState.activeGroupId = groups[0].id;
        }

        const overall = getOverallStats();
        const activeGroup = groups.find(g => g.id === quizState.activeGroupId) || groups[0];
        const gStat = getGroupStats(activeGroup.id);
        const unlocked = gStat.total > 0 && gStat.answered >= gStat.total;
        const isSchemaOpen = unlocked && !!quizState.schemaOpen[activeGroup.id];

        const dash = document.createElement('div');
        dash.id = 'quizDashboard';
        dash.className = 'quiz-dash-card';

        let chipsHtml = '';
        groups.forEach(g => {
          const st = getGroupStats(g.id);
          const activeCls = g.id === activeGroup.id ? 'active' : '';
          chipsHtml += `<button type="button" class="quiz-group-chip ${activeCls}" data-group-id="${g.id}"><div class="quiz-group-chip-top"><span>${escapeQuizHtml(g.short)}</span><span>${st.correct}/${st.total}</span></div><div class="quiz-group-chip-title">${escapeQuizHtml(g.title)}</div></button>`;
        });

        dash.innerHTML = `
      <div class="quiz-dash-top">
        <div>
          <div class="quiz-dash-title">📊 Kemajuan Keseluruhan Kuiz Tanẓīr al-Taghyīr</div>
          <div class="quiz-dash-sub">5 Jenis Soalan Seimbang • Dijawab: ${overall.answered} / ${overall.total} soalan</div>
        </div>
        <div class="quiz-dash-score-pill" id="quizOverallScore">${overall.correct} / ${overall.total} (${overall.pct}%)</div>
      </div>
      <div class="quiz-dash-bar-wrap"><div class="quiz-dash-bar-fill" style="width:${overall.pct}%"></div></div>
      <div class="quiz-group-grid">${chipsHtml}</div>
    `;
        contentBody.appendChild(dash);

        const gPct = gStat.total ? Math.round((gStat.correct / gStat.total) * 100) : 0;
        const metaBox = document.createElement('div');
        metaBox.id = 'quizActiveMeta';
        metaBox.className = 'quiz-active-meta';
        metaBox.innerHTML = `
      <div>
        <div class="quiz-active-title">${escapeQuizHtml(activeGroup.title)}</div>
        <div class="quiz-active-stat">Skor Bahagian: <strong>${gStat.correct} / ${gStat.total} (${gPct}%)</strong> • Dijawab: ${gStat.answered} / ${gStat.total}</div>
      </div>
      <div class="quiz-actions-row">
        <button type="button" class="fq-btn ${unlocked ? 'schema-open' : 'schema-locked'}" id="btnToggleQuizSchema" aria-disabled="${!unlocked}">
          ${unlocked ? (isSchemaOpen ? '🔓 Tutup Skema Jawapan' : '🔓 Buka Skema Jawapan') : '🔒 Buka Skema Jawapan'}
        </button>
        <button type="button" class="fq-btn" id="btnResetActiveQuizGroup">↺ Set Semula Bahagian</button>
      </div>
    `;
        contentBody.appendChild(metaBox);

        if (isSchemaOpen) {
          const schemaWrap = document.createElement('div');
          schemaWrap.innerHTML = buildSchemaBoxHtml(activeGroup.id);
          contentBody.appendChild(schemaWrap.firstChild);
        }

        const qContainer = document.createElement('div');
        qContainer.id = 'quizContainer';
        contentBody.appendChild(qContainer);
        renderQuizCardsInto(qContainer, activeGroup.id, () => {
          contentBody.innerHTML = '';
          renderQuizDashboard(contentBody);
        });

        dash.querySelectorAll('.quiz-group-chip').forEach(btn => {
          btn.addEventListener('click', () => {
            const keepY = window.scrollY;
            quizState.activeGroupId = btn.getAttribute('data-group-id');
            saveQuizState();
            contentBody.innerHTML = '';
            renderQuizDashboard(contentBody);
            requestAnimationFrame(() => window.scrollTo(0, keepY));
          });
        });

        const schemaBtn = metaBox.querySelector('#btnToggleQuizSchema');
        if (schemaBtn) {
          schemaBtn.addEventListener('click', () => {
            if (!unlocked) {
              openQuizLockModal(gStat.answered, gStat.total);
              return;
            }
            const keepY = window.scrollY;
            quizState.schemaOpen[activeGroup.id] = !quizState.schemaOpen[activeGroup.id];
            saveQuizState();
            contentBody.innerHTML = '';
            renderQuizDashboard(contentBody);
            requestAnimationFrame(() => window.scrollTo(0, keepY));
          });
        }

        const resetBtn = metaBox.querySelector('#btnResetActiveQuizGroup');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            const keepY = window.scrollY;
            getGroupItemsWithIndex(activeGroup.id).forEach(({ idx }) => {
              delete quizState.answers[idx];
              delete quizState.responses[idx];
            });
            quizState.schemaOpen[activeGroup.id] = false;
            saveQuizState();
            contentBody.innerHTML = '';
            renderQuizDashboard(contentBody);
            showToast('Bahagian kuiz berjaya ditetapkan semula.');
            requestAnimationFrame(() => window.scrollTo(0, keepY));
          });
        }
      }

      function renderChapterEndQuiz(ch) {
        const mount = document.getElementById('readerEndQuiz');
        if (!mount) return;
        if (!ch || (state.layer !== 'layer1' && state.layer !== 'layer2')) {
          mount.innerHTML = '';
          return;
        }
        const groups = getQuizGroups();
        const grp = groups.find(g => Array.isArray(g.chIds) && g.chIds.includes(ch.id));
        if (!grp) {
          mount.innerHTML = '';
          return;
        }

        const gStat = getGroupStats(grp.id);
        const gPct = gStat.total ? Math.round((gStat.correct / gStat.total) * 100) : 0;
        const isLastSub = ch.subtopics && state.currentSubtopic >= ch.subtopics.length - 1;
        const isOpen = Object.prototype.hasOwnProperty.call(quizState.endBoxOpen, grp.id) ? !!quizState.endBoxOpen[grp.id] : isLastSub;
        const unlocked = gStat.total > 0 && gStat.answered >= gStat.total;
        const isSchemaOpen = unlocked && !!quizState.schemaOpen[grp.id];

        mount.innerHTML = '';
        const box = document.createElement('section');
        box.className = 'chapter-end-quiz-box';
        box.innerHTML = `
      <div class="chapter-end-quiz-head">
        <div>
          <div class="chapter-end-quiz-title">📝 Kuiz Pengukuhan Bahagian: ${escapeQuizHtml(grp.title)}</div>
          <div class="chapter-end-quiz-sub">Skor: <strong>${gStat.correct} / ${gStat.total} (${gPct}%)</strong> • Dijawab: ${gStat.answered} / ${gStat.total} • 5 Jenis Soalan</div>
        </div>
        <div class="quiz-actions-row">
          <button type="button" class="fq-btn ${unlocked ? 'schema-open' : 'schema-locked'}" id="btnReaderEndSchema" aria-disabled="${!unlocked}">
            ${unlocked ? (isSchemaOpen ? '🔓 Tutup Skema' : '🔓 Buka Skema Jawapan') : '🔒 Skema Jawapan'}
          </button>
          <button type="button" class="fq-btn primary" id="btnToggleReaderEndQuiz">${isOpen ? '▲ Sembunyikan Kuiz' : `▼ Buka Kuiz (${gStat.total} Soalan)`}</button>
        </div>
      </div>
    `;
        mount.appendChild(box);

        if (isOpen) {
          if (isSchemaOpen) {
            const scWrap = document.createElement('div');
            scWrap.style.marginTop = '0.9rem';
            scWrap.innerHTML = buildSchemaBoxHtml(grp.id);
            box.appendChild(scWrap);
          }
          const listEl = document.createElement('div');
          listEl.style.marginTop = '0.95rem';
          box.appendChild(listEl);
          renderQuizCardsInto(listEl, grp.id, () => renderChapterEndQuiz(ch));
        }

        const schemaBtn = box.querySelector('#btnReaderEndSchema');
        if (schemaBtn) {
          schemaBtn.addEventListener('click', () => {
            if (!unlocked) {
              openQuizLockModal(gStat.answered, gStat.total);
              return;
            }
            const keepY = window.scrollY;
            quizState.schemaOpen[grp.id] = !quizState.schemaOpen[grp.id];
            saveQuizState();
            renderChapterEndQuiz(ch);
            requestAnimationFrame(() => window.scrollTo(0, keepY));
          });
        }

        const toggleBtn = box.querySelector('#btnToggleReaderEndQuiz');
        if (toggleBtn) {
          toggleBtn.addEventListener('click', () => {
            const keepY = window.scrollY;
            quizState.endBoxOpen[grp.id] = !isOpen;
            saveQuizState();
            renderChapterEndQuiz(ch);
            requestAnimationFrame(() => window.scrollTo(0, keepY));
          });
        }
      }

      // Initial Boot - Sentiasa buka Versi Penuh (Layer 1) & Bab Pembuka
      renderSidebar();
      setLayer('layer1');
      navigateTo(0, 0, null, { skipScroll: true });




      // === Open / Close Peradaban Spotlight Modal (Ummah Fadhilah & PBI) ===
      function togglePeradabanModal(show) {
        const modal = document.getElementById('modalPeradabanSpotlight');
        if (!modal) return;
        if (show) {
          modal.classList.add('show');
          modal.style.setProperty('display', 'flex', 'important');
          document.body.style.overflow = 'hidden';
          const bodyEl = modal.querySelector('.peradaban-modal-body, .tarbiah-modal-body');
          if (bodyEl) bodyEl.scrollTop = 0;
        } else {
          modal.classList.remove('show');
          modal.style.setProperty('display', 'none', 'important');
          document.body.style.overflow = '';
        }
        if (show && typeof state !== 'undefined' && state.mobileNavOpen) {
          if (typeof toggleMobileNav === 'function') {
            try { toggleMobileNav(false); } catch (e) { toggleMobileNav(); }
          }
        }
      }

      window.openPeradabanModal = () => togglePeradabanModal(true);
      window.closePeradabanModal = () => togglePeradabanModal(false);
      window.togglePeradabanModal = togglePeradabanModal;

      const peradabanSidebarTrigger = document.getElementById('sidebarPeradabanBtn');
      if (peradabanSidebarTrigger) {
        peradabanSidebarTrigger.addEventListener('click', (e) => {
          e.preventDefault();
          togglePeradabanModal(true);
        });
      }
      const peradabanHeaderTrigger = document.getElementById('btnHeaderPeradaban');
      if (peradabanHeaderTrigger) {
        peradabanHeaderTrigger.addEventListener('click', (e) => {
          e.preventDefault();
          togglePeradabanModal(true);
        });
      }
      const peradabanCloseX = document.getElementById('btnClosePeradabanModal');
      if (peradabanCloseX) {
        peradabanCloseX.addEventListener('click', (e) => {
          e.preventDefault();
          togglePeradabanModal(false);
        });
      }
      const peradabanCloseFooter = document.getElementById('btnPeradabanModalCloseFooter');
      if (peradabanCloseFooter) {
        peradabanCloseFooter.addEventListener('click', (e) => {
          e.preventDefault();
          togglePeradabanModal(false);
        });
      }
      const peradabanModalEl = document.getElementById('modalPeradabanSpotlight');
      if (peradabanModalEl) {
        peradabanModalEl.addEventListener('click', (e) => {
          if (e.target === peradabanModalEl) togglePeradabanModal(false);
        });
      }
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeQuizLockModal();
          if (typeof window.closeTranslitModal === 'function') window.closeTranslitModal();
          const modal = document.getElementById('modalPeradabanSpotlight');
          if (modal && (modal.classList.contains('show') || modal.style.display === 'flex')) {
            togglePeradabanModal(false);
          }
        }
      });

    });

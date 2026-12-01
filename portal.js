window.PORTAL_CONFIG = {
    "collectionTitle":  "Col·lecció «Jesús de Natzaret»",
    "issues":  [
                   {
                       "num":  1,
                       "stateId":  "rev01",
                       "folder":  "revista-01",
                       "shortTitle":  "Núm. 1 · El País de Jesús",
                       "title":  "Núm. 1 — El País de Jesús: Geografia física i regional de Palestina",
                       "coverRel":  "revista-01/img/docx_media_image1.jpg",
                       "coverPos":  "center 45%",
                       "pagesCount":  13,
                       "activitiesCount":  6,
                       "isSpecial":  false,
                       "kicker":  "Geografia física · Orografia · Hidrografia · Clima",
                       "summary":  "Dels cims nevats de l\u0027Hermon fins a la fossa tectònica de la Mar Morta: Galilea, Samaria, Judea i el riu Jordà.",
                       "badges":  [
                                      "Perfil Chart.js",
                                      "Pins Galilea",
                                      "Fletxes Rough.js",
                                      "Mapa Leaflet",
                                      "Sopa de lletres",
                                      "Classificador"
                                  ]
                   },
                   {
                       "num":  2,
                       "stateId":  "rev02",
                       "folder":  "revista-02",
                       "shortTitle":  "Núm. 2 · La societat palestina",
                       "title":  "Núm. 2 — La societat palestina en temps de Jesús",
                       "coverRel":  "revista-02/img/image1.jpg",
                       "coverPos":  "center 36%",
                       "pagesCount":  12,
                       "activitiesCount":  6,
                       "isSpecial":  false,
                       "kicker":  "Història · Societat · Política · Religió",
                       "summary":  "L\u0027ocupació romana, el Sanedrí, la piràmide social, els grups religiosos, la vida quotidiana i el Segon Temple.",
                       "badges":  [
                                      "Escacs del poder",
                                      "Piràmide viva",
                                      "Grups religiosos",
                                      "Rellotge de sol",
                                      "Pins del Temple",
                                      "Mots encreuats"
                                  ]
                   },
                   {
                       "num":  3,
                       "stateId":  "rev03",
                       "folder":  "revista-03",
                       "shortTitle":  "Núm. 3 · Documents històrics",
                       "title":  "Núm. 3 — Documents històrics sobre Jesús",
                       "coverRel":  "revista-03/img/portada.jpg",
                       "coverPos":  "center 68%",
                       "pagesCount":  18,
                       "activitiesCount":  6,
                       "isSpecial":  false,
                       "kicker":  "Exegesi · Manuscrits · Problema Sinòptic · Arqueologia",
                       "summary":  "De la tradició oral i Pau als quatre Evangelis, la Font Q, els historiadors romans i els papirs d\u0027Herculà.",
                       "badges":  [
                                      "Cronòmetre dC",
                                      "Mots encreuats",
                                      "Tauler Tetramorf",
                                      "Dues Fonts",
                                      "Fletxes Rough.js",
                                      "Sincrotró 3D + IA"
                                  ]
                   },
                   {
                       "num":  4,
                       "stateId":  "rev04",
                       "folder":  "revista-04",
                       "shortTitle":  "Núm. 4 · Evangelis de la Infància",
                       "title":  "Núm. 4 — Els Evangelis de la Infància (Número especial)",
                       "coverRel":  "revista-04/img/revista_media_portada.jpg",
                       "coverPos":  "center 34%",
                       "pagesCount":  35,
                       "activitiesCount":  6,
                       "isSpecial":  true,
                       "kicker":  "Número especial · Midraix · Simbologia · Drets humans",
                       "summary":  "Obertures teològiques de Mateu i Lluc, els 13 episodis, apòcrifs, dilemes ètics actuals i l\u0027enigma de l\u0027Estel de Betlem.",
                       "badges":  [
                                      "Línia R. Brown",
                                      "Mt / Lc / Apòcrif",
                                      "Codi midràixic",
                                      "Sopa hebrea/grega",
                                      "Radiografia portal",
                                      "Planisferi CSI"
                                  ]
                   }
               ]
};

/* ============================================================================
   COL·LECCIÓ «JESÚS DE NATZARET» — CONTROLADOR DEL PORTAL D'ENTRADA
   Sincronitza Correu (clau), Nom i Grup, progrés en viu, detecció
   automàtica Classroom / Google Workspace, propagació d'URL i modal docent.
   ============================================================================ */
(function () {
  'use strict';

  const CONFIG = window.PORTAL_CONFIG;
  if (!CONFIG || !Array.isArray(CONFIG.issues)) return;

  const PROFILE_KEY = 'jdn_student_profile';
  const SHEET_URL_KEY = 'jdn_apps_script_exec_url';
  const GCLIENT_KEY = 'jdn_google_client_id';
  const MATERIALS_DRAFT_KEY = 'jdn_portal_materials_draft';

  const MATERIAL_TYPES = {
    ppt:    { icon: 'presentation', label: 'Presentació',       defaultBtn: 'Descarregar presentació' },
    kahoot: { icon: 'gamepad-2',    label: 'Kahoot / Quiz',     defaultBtn: 'Obrir Kahoot' },
    video:  { icon: 'film',         label: 'Vídeo',             defaultBtn: 'Veure vídeo' },
    pdf:    { icon: 'file-text',    label: 'Document PDF',      defaultBtn: 'Descarregar PDF' },
    guia:   { icon: 'book-open',    label: 'Guia / Solucionari', defaultBtn: 'Obrir guia docent' },
    doc:    { icon: 'edit-3',       label: 'Document editable', defaultBtn: 'Obrir document' },
    audio:  { icon: 'headphones',   label: 'Àudio / Pòdcast',   defaultBtn: 'Escoltar àudio' },
    altres: { icon: 'layers',       label: 'Recurs docent',     defaultBtn: 'Obrir recurs' }
  };

  const params = new URLSearchParams(window.location.search);
  const destiUrl = (params.get('desti') || '').trim();
  const modeParam = (params.get('mode') || '').trim().toLowerCase();
  const isEditorParam = params.get('editor') === '1' || modeParam === 'editor' || modeParam === 'autor';
  const isTeacherView = (!destiUrl) || (modeParam === 'docent') || isEditorParam;
  const isLocalHost = window.location.protocol === 'file:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  let isAuthorMode = isTeacherView && (isLocalHost || isEditorParam);

  const urlEmail = (params.get('email') || params.get('login_hint') || params.get('u_email') || '').trim().toLowerCase();
  const urlAlumne = (params.get('alumne') || params.get('nom') || params.get('name') || '').trim();
  const urlGrup = (params.get('grup') || params.get('curs') || params.get('course') || '').trim();
  const urlGclient = (params.get('gclient') || '').trim();
  if (urlGclient) {
    try { localStorage.setItem(GCLIENT_KEY, urlGclient); } catch (_) {}
  }

  let currentProfile = null;
  let materialsCatalog = null;
  let hasUnsavedChanges = false;
  let activeEditorIssueId = (CONFIG.issues[0] && CONFIG.issues[0].stateId) || 'rev01';
  let editingItemId = null;
  let savedFileHandle = null;
  let dialogsWired = false;

  function escapeHtml(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function deriveNameFromEmail(email) {
    const local = String(email || '').split('@')[0] || '';
    if (!/[._-]/.test(local)) return '';
    const tokens = local.split(/[._-]+/).filter((t) => t && !/^\d+$/.test(t));
    if (tokens.length < 2) return '';
    return tokens.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
  }

  function decodeJwtPayload(token) {
    try {
      const part = String(token || '').split('.')[1] || '';
      const b64 = part.replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder('utf-8').decode(bytes));
    } catch (_) {
      return null;
    }
  }

  function readStudentProfile() {
    let prof = { email: '', emailVerified: false, alumne: '', grup: '' };
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (raw) prof = Object.assign(prof, JSON.parse(raw) || {});
    } catch (_) {}

    if (!prof.email || !prof.alumne || !prof.grup) {
      for (let i = 0; i < CONFIG.issues.length; i++) {
        try {
          const stRaw = localStorage.getItem('jdn_edtech_state_' + CONFIG.issues[i].stateId);
          if (!stRaw) continue;
          const st = JSON.parse(stRaw) || {};
          if (!prof.email && st.email) prof.email = st.email;
          if (!prof.emailVerified && st.emailVerified) prof.emailVerified = true;
          if (!prof.alumne && st.alumne) prof.alumne = st.alumne;
          if (!prof.grup && st.grup) prof.grup = st.grup;
        } catch (_) {}
      }
    }

    if (urlEmail) prof.email = urlEmail;
    if (urlAlumne) prof.alumne = urlAlumne;
    else if (!prof.alumne && prof.email) prof.alumne = deriveNameFromEmail(prof.email);
    if (urlGrup) prof.grup = urlGrup;
    return prof;
  }

  function saveStudentProfile(prof) {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify({
        email: (prof.email || '').trim().toLowerCase(),
        emailVerified: Boolean(prof.emailVerified),
        alumne: prof.alumne || '',
        grup: prof.grup || ''
      }));
    } catch (_) {}
  }

  function getActiveGclient() {
    if (urlGclient) return urlGclient;
    try { return localStorage.getItem(GCLIENT_KEY) || ''; } catch (_) { return ''; }
  }

  function updateAutoIdUi() {
    const btn = document.getElementById('portal-btn-autoid');
    const lbl = document.getElementById('portal-autoid-label');
    if (!btn || !lbl) return;
    if (currentProfile && currentProfile.emailVerified && currentProfile.email) {
      btn.classList.add('is-verified');
      lbl.textContent = '✓ Verificat';
      btn.title = `Correu verificat: ${currentProfile.email}`;
    } else if (document.referrer && document.referrer.includes('classroom.google.com') && (!currentProfile || !currentProfile.email)) {
      btn.classList.remove('is-verified');
      lbl.textContent = 'Classroom · 1 clic';
    } else {
      btn.classList.remove('is-verified');
      lbl.textContent = 'Classroom';
    }
  }

  function applyDetectedIdentity(email, name, verified) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail) return;
    currentProfile.email = cleanEmail;
    if (verified) currentProfile.emailVerified = true;
    const inpE = document.getElementById('portal-inp-email');
    const inpA = document.getElementById('portal-inp-alumne');
    if (inpE) {
      inpE.value = cleanEmail;
      document.getElementById('portal-wrap-email')?.classList.remove('input-error');
    }
    if (!currentProfile.alumne) {
      const candidate = String(name || '').trim() || deriveNameFromEmail(cleanEmail);
      if (candidate) {
        currentProfile.alumne = candidate;
        if (inpA) inpA.value = candidate;
      }
    }
    saveStudentProfile(currentProfile);
    updateAutoIdUi();
  }

  function withSessionParams(baseHref) {
    const q = new URLSearchParams();
    if (destiUrl) q.set('desti', destiUrl);
    if (urlGrup) q.set('grup', urlGrup);
    const gc = getActiveGclient();
    if (gc) q.set('gclient', gc);
    if (modeParam === 'docent') q.set('mode', 'docent');
    const qs = q.toString();
    return qs ? `${baseHref}?${qs}` : baseHref;
  }

  function getIssueProgress(iss) {
    const total = iss.activitiesCount || 6;
    let done = 0;
    let graded = false;
    try {
      const raw = localStorage.getItem('jdn_edtech_state_' + iss.stateId);
      if (raw) {
        const st = JSON.parse(raw) || {};
        const comp = st.completed || {};
        done = Object.keys(comp).filter((k) => Boolean(comp[k])).length;
        if (done > total) done = total;
        graded = Boolean(st.globalGraded);
      }
    } catch (_) {}
    return { done, total, graded };
  }

  function setupProfileInputs() {
    currentProfile = readStudentProfile();
    saveStudentProfile(currentProfile);

    const inpE = document.getElementById('portal-inp-email');
    const inpA = document.getElementById('portal-inp-alumne');
    const inpG = document.getElementById('portal-inp-grup');

    if (inpE) {
      inpE.value = currentProfile.email || '';
      inpE.addEventListener('input', () => {
        currentProfile.email = inpE.value.trim().toLowerCase();
        currentProfile.emailVerified = false;
        document.getElementById('portal-wrap-email')?.classList.remove('input-error');
        saveStudentProfile(currentProfile);
        updateAutoIdUi();
      });
    }
    if (inpA) {
      inpA.value = currentProfile.alumne || '';
      inpA.addEventListener('input', () => {
        currentProfile.alumne = inpA.value;
        document.getElementById('portal-wrap-alumne')?.classList.remove('input-error');
        saveStudentProfile(currentProfile);
      });
    }
    if (inpG) {
      inpG.value = currentProfile.grup || '';
      inpG.addEventListener('input', () => {
        currentProfile.grup = inpG.value;
        document.getElementById('portal-wrap-grup')?.classList.remove('input-error');
        saveStudentProfile(currentProfile);
      });
    }
    updateAutoIdUi();
  }

  function setupWorkspaceAndClassroomAutoId() {
    window.addEventListener('message', (e) => {
      if (!e || !e.data || e.data.type !== 'JDN_WORKSPACE_IDENTITY') return;
      if (e.origin && !/^https:\/\/script\.(google|googleusercontent)\.com$/i.test(e.origin)) return;
      if (e.data.email) {
        applyDetectedIdentity(e.data.email, '', true);
      }
    });

    const isAppsScript = /^https:\/\/script\.google\.com\//i.test(destiUrl);
    if (isAppsScript && (!currentProfile || !currentProfile.emailVerified)) {
      const iframe = document.createElement('iframe');
      iframe.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden;';
      iframe.setAttribute('aria-hidden', 'true');
      iframe.src = destiUrl + (destiUrl.includes('?') ? '&' : '?') + 'action=whoami&mode=iframe';
      document.body.appendChild(iframe);
    }

    const gc = getActiveGclient();
    const initGis = () => {
      if (!gc || !window.google || !window.google.accounts || !window.google.accounts.id) return false;
      window.google.accounts.id.initialize({
        client_id: gc,
        auto_select: true,
        callback: (resp) => {
          const payload = decodeJwtPayload(resp && resp.credential);
          if (payload && payload.email) {
            applyDetectedIdentity(payload.email, payload.name || '', Boolean(payload.email_verified !== false));
          }
        }
      });
      if (!currentProfile || !currentProfile.emailVerified) {
        window.google.accounts.id.prompt();
      }
      return true;
    };

    if (gc) {
      if (!initGis()) {
        setTimeout(initGis, 1100);
      }
    }

    const btn = document.getElementById('portal-btn-autoid');
    if (btn) {
      btn.addEventListener('click', () => {
        if (gc && initGis()) {
          window.google.accounts.id.prompt();
          return;
        }
        if (isAppsScript) {
          const w = 460;
          const h = 340;
          const left = Math.max(0, Math.round((window.screen.width - w) / 2));
          const top = Math.max(0, Math.round((window.screen.height - h) / 2));
          const popupUrl = destiUrl + (destiUrl.includes('?') ? '&' : '?') + 'action=whoami&mode=popup';
          window.open(popupUrl, 'jdn_gworkspace_auth', `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes`);
          return;
        }
        if (window.Swal) {
          window.Swal.fire({
            icon: 'info',
            title: 'Identificació Classroom / Google',
            html: 'L\'obtenció automàtica s\'activa quan obres l\'enllaç docent vinculat amb el Google Sheet (<code>?desti=</code>) dins del domini escolar Google Workspace. Mentrestant, escriu el teu correu electrònic al camp.',
            confirmButtonColor: '#0F263A'
          });
        }
        document.getElementById('portal-inp-email')?.focus();
      });
    }
  }

  function refreshLucideIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  async function copyPlainText(txt) {
    try {
      await navigator.clipboard.writeText(txt);
      return true;
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = txt;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }
  }

  function getEmptyCatalog() {
    const map = {};
    CONFIG.issues.forEach((iss) => { map[iss.stateId] = []; });
    return { version: 1, updatedAt: '', itemsByIssue: map };
  }

  function sanitizeMaterialUrl(rawUrl) {
    let u = String(rawUrl || '').trim();
    if (!u) return '';
    if (/^\s*(javascript|data|vbscript):/i.test(u)) return '';
    if (!/^([a-z][a-z0-9+.-]*:|\/|\.\.?\/)/i.test(u)) {
      if (/^[a-z0-9-]+(\.[a-z0-9-]+)+([:/?#].*)?$/i.test(u)) {
        u = 'https://' + u;
      } else {
        return '';
      }
    }
    if (/^(\/|\.\.?\/)/.test(u)) return u;
    try {
      const parsed = new URL(u);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.href;
      }
    } catch (_) {
      return '';
    }
    return '';
  }

  function normalizeMaterialItem(raw, idx) {
    if (!raw || typeof raw !== 'object') return null;
    const type = MATERIAL_TYPES[raw.type] ? raw.type : 'altres';
    const action = ['auto', 'download', 'copy', 'open'].includes(raw.action) ? raw.action : 'auto';
    const title = String(raw.title || '').trim();
    const url = sanitizeMaterialUrl(raw.url || '');
    const desc = String(raw.desc || '').trim();
    if (!title || !url) return null;
    return {
      id: String(raw.id || `mat_${idx + 1}`),
      type,
      action,
      title,
      url,
      desc
    };
  }

  function normalizeCatalog(raw) {
    const out = getEmptyCatalog();
    if (!raw || typeof raw !== 'object') return out;
    out.version = Number(raw.version) || 1;
    out.updatedAt = typeof raw.updatedAt === 'string' ? raw.updatedAt : '';
    const srcMap = raw.itemsByIssue && typeof raw.itemsByIssue === 'object' ? raw.itemsByIssue : {};
    Object.keys(srcMap).forEach((k) => {
      if (!Array.isArray(srcMap[k])) return;
      out.itemsByIssue[k] = srcMap[k]
        .map((item, idx) => normalizeMaterialItem(item, idx))
        .filter(Boolean);
    });
    return out;
  }

  function readFileCatalog() {
    return normalizeCatalog(window.PORTAL_MATERIALS);
  }

  function parseIsoTime(ts) {
    const ms = Date.parse(String(ts || ''));
    return Number.isFinite(ms) ? ms : 0;
  }

  function loadCatalogForCurrentMode() {
    const fileCatalog = readFileCatalog();
    materialsCatalog = fileCatalog;
    hasUnsavedChanges = false;
    if (!isAuthorMode) return;
    try {
      const rawDraft = localStorage.getItem(MATERIALS_DRAFT_KEY);
      if (!rawDraft) return;
      const draft = JSON.parse(rawDraft);
      if (!draft || draft.syncedWithFile !== false) return;
      const fileTs = parseIsoTime(fileCatalog.updatedAt);
      const draftTs = parseIsoTime(draft.updatedAt);
      if (!fileTs || (draftTs && draftTs >= fileTs)) {
        materialsCatalog = normalizeCatalog(draft);
        hasUnsavedChanges = true;
      }
    } catch (_) {}
  }

  function saveMaterialsDraft(synced) {
    if (!materialsCatalog) materialsCatalog = getEmptyCatalog();
    if (!synced) {
      materialsCatalog.updatedAt = new Date().toISOString();
    }
    hasUnsavedChanges = !synced;
    try {
      localStorage.setItem(MATERIALS_DRAFT_KEY, JSON.stringify({
        version: materialsCatalog.version || 1,
        updatedAt: materialsCatalog.updatedAt,
        syncedWithFile: Boolean(synced),
        itemsByIssue: materialsCatalog.itemsByIssue
      }));
    } catch (_) {}
    syncEditorTriggerUi();
  }

  function getIssueMaterials(stateId) {
    if (!materialsCatalog || !materialsCatalog.itemsByIssue) return [];
    const list = materialsCatalog.itemsByIssue[stateId];
    return Array.isArray(list) ? list : [];
  }

  function getIssueByStateId(stateId) {
    return CONFIG.issues.find((x) => x.stateId === stateId) || CONFIG.issues[0];
  }

  function resolveActionButton(item) {
    const meta = MATERIAL_TYPES[item.type] || MATERIAL_TYPES.altres;
    const action = item.action || 'auto';
    const url = String(item.url || '');
    if (action === 'copy' || (action === 'auto' && /\/copy(\?|$)/i.test(url))) {
      return { label: 'Fer una còpia', icon: 'copy' };
    }
    if (action === 'download') {
      return { label: 'Descarregar', icon: 'download' };
    }
    if (action === 'open') {
      return { label: 'Obrir / Reproduir', icon: 'external-link' };
    }
    if (/([?&]export=download|\/export\/|\.(pptx?|pdf|docx?|xlsx?|zip|mp3)(\?|$))/i.test(url)) {
      return {
        label: meta.defaultBtn.startsWith('Descarregar') ? meta.defaultBtn : 'Descarregar',
        icon: 'download'
      };
    }
    return {
      label: meta.defaultBtn,
      icon: (item.type === 'ppt' || item.type === 'pdf') ? 'download' : 'external-link'
    };
  }

  function renderIssues() {
    const grid = document.getElementById('portal-grid');
    if (!grid) return;
    grid.innerHTML = '';

    let totalDone = 0;
    let totalActs = 0;
    let completedIssues = 0;

    CONFIG.issues.forEach((iss) => {
      const prog = getIssueProgress(iss);
      totalDone += prog.done;
      totalActs += prog.total;
      if (prog.done >= prog.total) completedIssues++;

      const pct = prog.total > 0 ? Math.round((prog.done / prog.total) * 100) : 0;
      let statusCls = 'is-pending';
      let statusTxt = `Pendent · 0/${prog.total}`;
      if (prog.done >= prog.total) {
        statusCls = 'is-done';
        statusTxt = `Completada · ${prog.done}/${prog.total}`;
      } else if (prog.done > 0) {
        statusCls = 'is-progress';
        statusTxt = `En curs · ${prog.done}/${prog.total}`;
      }

      const badgesHtml = (iss.badges || []).map((b) => `<span class="portal-tech-chip">${escapeHtml(b)}</span>`).join('');
      const targetUrl = withSessionParams(`${iss.folder}/index.html`);
      const numText = iss.isSpecial ? `Núm. ${iss.num} · Especial` : `Revista Núm. ${iss.num}`;
      const ctaText = prog.done >= prog.total ? 'Revisar dossier i respostes' : (prog.done > 0 ? 'Continuar revista interactiva' : 'Obrir revista interactiva');

      let materialsBtnHtml = '';
      if (isTeacherView) {
        const matCount = getIssueMaterials(iss.stateId).length;
        const matBadgeCls = matCount > 0 ? 'has-items' : 'is-empty';
        const matBadgeTxt = matCount === 1 ? '1 recurs' : (matCount > 1 ? `${matCount} recursos` : 'Docents');
        materialsBtnHtml = `
          <button type="button" class="portal-materials-btn" data-issue-id="${escapeHtml(iss.stateId)}">
            <span class="portal-materials-btn-left">
              <i data-lucide="folder-open" style="width:15px;height:15px;flex-shrink:0;"></i>
              <span>Materials complementaris</span>
            </span>
            <span class="portal-materials-badge ${matBadgeCls}">${escapeHtml(matBadgeTxt)}</span>
          </button>
        `;
      }

      const card = document.createElement('article');
      card.className = 'portal-card' + (iss.isSpecial ? ' is-special' : '');
      card.innerHTML = `
        <div class="portal-cover-wrap">
          <img class="portal-cover-img" src="${escapeHtml(iss.coverRel)}" alt="${escapeHtml(iss.title)}" style="object-position:${escapeHtml(iss.coverPos || 'center 25%')};">
          <div class="portal-cover-scrim"></div>
          <span class="portal-num-pill">${escapeHtml(numText)}</span>
          <span class="portal-status-pill ${statusCls}">${escapeHtml(statusTxt)}</span>
          <span class="portal-cover-caption">${escapeHtml(iss.kicker)}</span>
        </div>
        <div class="portal-card-body">
          <h3 class="portal-card-title">${escapeHtml(iss.title)}</h3>
          <p class="portal-card-desc">${escapeHtml(iss.summary)}</p>
          <div class="portal-badges-wrap">${badgesHtml}</div>
          <div class="portal-mini-progress">
            <div class="portal-mini-meta">
              <span>${iss.pagesCount} pàgines · ${prog.total} reptes interactius</span>
              <span>${pct}%</span>
            </div>
            <div class="portal-mini-track">
              <div class="portal-mini-fill" style="width:${pct}%"></div>
            </div>
            <div class="portal-card-actions">
              <a class="portal-open-btn" href="${escapeHtml(targetUrl)}">
                <span>${ctaText}</span>
                <i data-lucide="arrow-right" style="width:15px;height:15px;"></i>
              </a>
              ${materialsBtnHtml}
            </div>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    if (isTeacherView) {
      grid.querySelectorAll('.portal-materials-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          openMaterialsViewer(btn.dataset.issueId);
        });
      });
    }

    const gLabel = document.getElementById('portal-global-label');
    const gPct = document.getElementById('portal-global-pct');
    const gFill = document.getElementById('portal-global-fill');
    const pct = totalActs > 0 ? Math.round((totalDone / totalActs) * 100) : 0;

    if (gLabel) gLabel.textContent = `${totalDone}/${totalActs} reptes · ${completedIssues}/${CONFIG.issues.length} revistes`;
    if (gPct) gPct.textContent = `${pct}%`;
    if (gFill) gFill.style.width = `${pct}%`;
  }

  function syncEditorTriggerUi() {
    const btn = document.getElementById('btn-portal-materials-editor');
    const lbl = document.getElementById('lbl-portal-materials-editor');
    const bar = document.getElementById('mat-editor-unsaved-bar');
    if (btn) {
      if (isAuthorMode) {
        btn.hidden = false;
        btn.style.display = 'inline-flex';
        btn.classList.toggle('has-unsaved', hasUnsavedChanges);
      } else {
        btn.hidden = true;
        btn.style.display = 'none';
      }
    }
    if (lbl) {
      lbl.textContent = hasUnsavedChanges
        ? 'Gestionar Materials Docents (canvis pendents)'
        : 'Gestionar Materials Docents';
    }
    if (bar) {
      bar.hidden = !hasUnsavedChanges;
    }
  }

  function wireLightDismissDialog(dialogEl) {
    if (!dialogEl) return;
    dialogEl.addEventListener('click', (e) => {
      if (e.target !== dialogEl) return;
      const rect = dialogEl.getBoundingClientRect();
      if (
        rect.width > 0 &&
        (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
      ) {
        dialogEl.close();
      }
    });
  }

  function openMaterialsViewer(stateId) {
    const dialog = document.getElementById('dialog-materials-viewer');
    const iss = getIssueByStateId(stateId);
    if (!dialog || !iss) return;

    const items = getIssueMaterials(iss.stateId);
    const kickerEl = document.getElementById('mat-viewer-kicker');
    const titleEl = document.getElementById('mat-viewer-title');
    const subEl = document.getElementById('mat-viewer-subtitle');
    const countEl = document.getElementById('mat-viewer-count');
    const editBtn = document.getElementById('mat-viewer-edit-btn');
    const bodyEl = document.getElementById('mat-viewer-body');

    if (kickerEl) kickerEl.textContent = iss.isSpecial ? `Revista Núm. ${iss.num} · Número Especial` : `Revista Núm. ${iss.num}`;
    if (titleEl) titleEl.textContent = 'Materials complementaris per al docent';
    if (subEl) subEl.textContent = iss.title;
    if (countEl) countEl.textContent = items.length === 1 ? '1 recurs disponible' : `${items.length} recursos disponibles`;

    if (editBtn) {
      editBtn.hidden = !isAuthorMode;
      editBtn.onclick = () => {
        dialog.close();
        openMaterialsEditor(iss.stateId);
      };
    }

    if (bodyEl) {
      if (items.length === 0) {
        bodyEl.innerHTML = `
          <div class="mat-empty-state">
            <i data-lucide="folder-open" style="width:28px;height:28px;color:#9A631A;"></i>
            <p><strong>Encara no hi ha materials complementaris publicats per a aquesta revista.</strong></p>
            <p>Aquí apareixeran les presentacions, Kahoots, vídeos, guies o PDFs vinculats quan l'autor els afegeixi al catàleg.</p>
            ${isAuthorMode ? `
              <div style="margin-top:14px;">
                <button type="button" id="mat-empty-add-btn" class="portal-dialog-btn-primary">
                  <i data-lucide="plus" style="width:14px;height:14px;"></i>
                  <span>Afegir materials per a aquesta revista</span>
                </button>
              </div>
            ` : ''}
          </div>
        `;
        const emptyAddBtn = document.getElementById('mat-empty-add-btn');
        if (emptyAddBtn) {
          emptyAddBtn.addEventListener('click', () => {
            dialog.close();
            openMaterialsEditor(iss.stateId);
          });
        }
      } else {
        const cardsHtml = items.map((item) => {
          const meta = MATERIAL_TYPES[item.type] || MATERIAL_TYPES.altres;
          const actBtn = resolveActionButton(item);
          return `
            <article class="mat-item-card">
              <div class="mat-type-icon is-${escapeHtml(item.type)}">
                <i data-lucide="${escapeHtml(meta.icon)}" style="width:20px;height:20px;"></i>
              </div>
              <div class="mat-item-main">
                <span class="mat-type-pill is-${escapeHtml(item.type)}">${escapeHtml(meta.label)}</span>
                <h3 class="mat-item-title">${escapeHtml(item.title)}</h3>
                <p class="mat-item-desc">${escapeHtml(item.desc || 'Recurs docent complementari.')}</p>
                <div class="mat-item-actions">
                  <a class="portal-dialog-btn-primary" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                    <i data-lucide="${escapeHtml(actBtn.icon)}" style="width:14px;height:14px;"></i>
                    <span>${escapeHtml(actBtn.label)}</span>
                  </a>
                  <button type="button" class="portal-dialog-btn-secondary mat-copy-url-btn" data-url="${escapeHtml(item.url)}">
                    <i data-lucide="link" style="width:13px;height:13px;"></i>
                    <span>Copiar URL</span>
                  </button>
                </div>
                <div class="mat-item-url-preview">${escapeHtml(item.url)}</div>
              </div>
            </article>
          `;
        }).join('');
        bodyEl.innerHTML = `<div class="mat-viewer-list">${cardsHtml}</div>`;

        bodyEl.querySelectorAll('.mat-copy-url-btn').forEach((btn) => {
          btn.addEventListener('click', async () => {
            const ok = await copyPlainText(btn.dataset.url || '');
            const span = btn.querySelector('span');
            if (span) {
              span.textContent = ok ? '✓ Copiada!' : 'No copiada';
              setTimeout(() => { span.textContent = 'Copiar URL'; }, 1800);
            }
          });
        });
      }
    }

    refreshLucideIcons();
    if (!dialog.open) dialog.showModal();
  }

  function detectDriveUrlTransforms(rawUrl) {
    const u = String(rawUrl || '').trim();
    if (!u) return [];
    const googleDocMatch = u.match(/^https?:\/\/docs\.google\.com\/(presentation|document|spreadsheets)\/d\/([a-zA-Z0-9_-]+)/i);
    if (googleDocMatch) {
      const kind = googleDocMatch[1].toLowerCase();
      const id = googleDocMatch[2];
      const fmt = kind === 'presentation' ? 'pptx' : (kind === 'document' ? 'docx' : 'xlsx');
      return [
        { label: 'Enllaç de Còpia (/copy)', url: `https://docs.google.com/${kind}/d/${id}/copy`, action: 'copy' },
        { label: `Descàrrega ${fmt.toUpperCase()} (/export/${fmt})`, url: `https://docs.google.com/${kind}/d/${id}/export/${fmt}`, action: 'download' },
        { label: 'Exportar a PDF (/export/pdf)', url: `https://docs.google.com/${kind}/d/${id}/export/pdf`, action: 'download' }
      ];
    }
    const driveFileMatch = u.match(/^https?:\/\/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([a-zA-Z0-9_-]+)/i);
    if (driveFileMatch) {
      const id = driveFileMatch[1];
      return [
        { label: 'Descàrrega directa Drive (uc?export=download)', url: `https://drive.google.com/uc?export=download&id=${id}`, action: 'download' }
      ];
    }
    return [];
  }

  function updateUrlHelper() {
    const inpUrl = document.getElementById('mat-inp-url');
    const helperEl = document.getElementById('mat-url-helper');
    const selAction = document.getElementById('mat-inp-action');
    if (!inpUrl || !helperEl) return;

    const options = detectDriveUrlTransforms(inpUrl.value);
    if (options.length === 0) {
      helperEl.hidden = true;
      helperEl.innerHTML = '';
      return;
    }

    helperEl.hidden = false;
    helperEl.innerHTML = `
      <div class="mat-url-helper-title">Assistent d'enllaços Google Drive / Docs detectat:</div>
      <div class="mat-url-helper-chips">
        ${options.map((opt, idx) => `<button type="button" class="mat-helper-chip" data-idx="${idx}">${escapeHtml(opt.label)}</button>`).join('')}
      </div>
    `;
    helperEl.querySelectorAll('.mat-helper-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = options[Number(btn.dataset.idx)];
        if (!picked) return;
        inpUrl.value = picked.url;
        if (selAction) selAction.value = picked.action;
        setEditorStatus(`URL adaptada: ${picked.label}`, false);
        updateUrlHelper();
      });
    });
  }

  function setEditorStatus(msg, isError) {
    const el = document.getElementById('mat-editor-status');
    if (!el) return;
    el.style.color = isError ? '#991B1B' : '#2E4212';
    el.textContent = msg || '';
  }

  function resetEditorForm() {
    editingItemId = null;
    const heading = document.getElementById('mat-form-heading');
    const typeEl = document.getElementById('mat-inp-type');
    const actionEl = document.getElementById('mat-inp-action');
    const titleEl = document.getElementById('mat-inp-title');
    const urlEl = document.getElementById('mat-inp-url');
    const descEl = document.getElementById('mat-inp-desc');
    const errEl = document.getElementById('mat-form-error');
    const saveBtn = document.getElementById('mat-btn-save-item');
    const cancelBtn = document.getElementById('mat-btn-cancel-edit');

    if (heading) heading.textContent = 'Afegir nou material';
    if (typeEl) typeEl.value = 'ppt';
    if (actionEl) actionEl.value = 'auto';
    if (titleEl) titleEl.value = '';
    if (urlEl) urlEl.value = '';
    if (descEl) descEl.value = '';
    if (errEl) {
      errEl.hidden = true;
      errEl.textContent = '';
    }
    if (saveBtn) saveBtn.innerHTML = '<i data-lucide="plus" style="width:15px;height:15px;"></i><span>Afegir material</span>';
    if (cancelBtn) cancelBtn.hidden = true;
    updateUrlHelper();
    refreshLucideIcons();
  }

  function renderEditorTabs() {
    const tabsEl = document.getElementById('mat-editor-tabs');
    if (!tabsEl) return;
    tabsEl.innerHTML = CONFIG.issues.map((iss) => {
      const count = getIssueMaterials(iss.stateId).length;
      const active = iss.stateId === activeEditorIssueId;
      return `
        <button type="button" role="tab" aria-selected="${active ? 'true' : 'false'}"
          class="mat-editor-tab${active ? ' is-active' : ''}" data-issue-id="${escapeHtml(iss.stateId)}">
          <span>Núm. ${iss.num}</span>
          <span class="mat-tab-badge">${count}</span>
        </button>
      `;
    }).join('');

    tabsEl.querySelectorAll('.mat-editor-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeEditorIssueId = tab.dataset.issueId || CONFIG.issues[0].stateId;
        resetEditorForm();
        renderEditorTabs();
        renderEditorList();
      });
    });
  }

  function renderEditorList() {
    const listEl = document.getElementById('mat-editor-list');
    const titleEl = document.getElementById('mat-editor-list-title');
    const countEl = document.getElementById('mat-editor-list-count');
    const iss = getIssueByStateId(activeEditorIssueId);
    const items = getIssueMaterials(activeEditorIssueId);

    if (titleEl && iss) titleEl.textContent = `Materials · ${iss.shortTitle}`;
    if (countEl) countEl.textContent = items.length === 1 ? '1 recurs' : `${items.length} recursos`;
    if (!listEl) return;

    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="mat-empty-state" style="padding:20px 14px;">
          <p><strong>Cap material encara per a aquest número.</strong></p>
          <p>Emplena el formulari de l'esquerra i prem «Afegir material».</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = items.map((item, idx) => {
      const meta = MATERIAL_TYPES[item.type] || MATERIAL_TYPES.altres;
      const editingCls = item.id === editingItemId ? ' is-editing' : '';
      return `
        <div class="mat-editor-row${editingCls}" data-id="${escapeHtml(item.id)}">
          <div class="mat-editor-row-info">
            <span class="mat-type-pill is-${escapeHtml(item.type)}">${escapeHtml(meta.label)}</span>
            <div class="mat-editor-row-title">${escapeHtml(item.title)}</div>
            <p class="mat-editor-row-desc">${escapeHtml(item.desc || '')}</p>
            <div class="mat-editor-row-url">${escapeHtml(item.url)}</div>
          </div>
          <div class="mat-editor-row-btns">
            <button type="button" class="mat-icon-mini mat-act-edit" data-idx="${idx}" title="Editar" aria-label="Editar material">
              <i data-lucide="pencil" style="width:13px;height:13px;"></i>
            </button>
            <button type="button" class="mat-icon-mini mat-act-up" data-idx="${idx}" title="Pujar ordre" aria-label="Pujar ordre" ${idx === 0 ? 'disabled' : ''}>
              <i data-lucide="chevron-up" style="width:14px;height:14px;"></i>
            </button>
            <button type="button" class="mat-icon-mini mat-act-down" data-idx="${idx}" title="Baixar ordre" aria-label="Baixar ordre" ${idx === items.length - 1 ? 'disabled' : ''}>
              <i data-lucide="chevron-down" style="width:14px;height:14px;"></i>
            </button>
            <button type="button" class="mat-icon-mini is-danger mat-act-del" data-idx="${idx}" title="Eliminar" aria-label="Eliminar material">
              <i data-lucide="trash-2" style="width:13px;height:13px;"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('.mat-act-edit').forEach((b) => {
      b.addEventListener('click', () => {
        const item = items[Number(b.dataset.idx)];
        if (!item) return;
        editingItemId = item.id;
        document.getElementById('mat-form-heading').textContent = 'Editar material seleccionat';
        document.getElementById('mat-inp-type').value = item.type;
        document.getElementById('mat-inp-action').value = item.action || 'auto';
        document.getElementById('mat-inp-title').value = item.title;
        document.getElementById('mat-inp-url').value = item.url;
        document.getElementById('mat-inp-desc').value = item.desc || '';
        document.getElementById('mat-form-error').hidden = true;
        document.getElementById('mat-btn-save-item').innerHTML = '<i data-lucide="check" style="width:15px;height:15px;"></i><span>Desar canvis</span>';
        document.getElementById('mat-btn-cancel-edit').hidden = false;
        updateUrlHelper();
        renderEditorList();
        refreshLucideIcons();
      });
    });

    const moveItem = (fromIdx, toIdx) => {
      if (toIdx < 0 || toIdx >= items.length) return;
      const copy = items.slice();
      const moved = copy.splice(fromIdx, 1)[0];
      copy.splice(toIdx, 0, moved);
      materialsCatalog.itemsByIssue[activeEditorIssueId] = copy;
      saveMaterialsDraft(false);
      renderEditorTabs();
      renderEditorList();
      renderIssues();
      refreshLucideIcons();
    };

    listEl.querySelectorAll('.mat-act-up').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.idx);
        moveItem(idx, idx - 1);
      });
    });

    listEl.querySelectorAll('.mat-act-down').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.idx);
        moveItem(idx, idx + 1);
      });
    });

    listEl.querySelectorAll('.mat-act-del').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.idx);
        const removed = items[idx];
        const copy = items.slice();
        copy.splice(idx, 1);
        materialsCatalog.itemsByIssue[activeEditorIssueId] = copy;
        if (removed && removed.id === editingItemId) {
          resetEditorForm();
        }
        saveMaterialsDraft(false);
        renderEditorTabs();
        renderEditorList();
        renderIssues();
        refreshLucideIcons();
        setEditorStatus('Material eliminat de l\'esborrany.', false);
      });
    });

    refreshLucideIcons();
  }

  function buildMaterialsJsContent(payload) {
    return [
      '/* ============================================================================',
      '   COL·LECCIÓ «JESÚS DE NATZARET» — CATÀLEG DE MATERIALS COMPLEMENTARIS DOCENTS',
      '   Pots editar aquest fitxer visualment obrint el Portal i prement',
      '   «Gestionar Materials Docents» (en local o afegint ?editor=1 a la URL).',
      '   ============================================================================ */',
      `window.PORTAL_MATERIALS = ${JSON.stringify(payload, null, 2)};`,
      ''
    ].join('\n');
  }

  function triggerBlobDownload(filename, content) {
    const blob = new Blob([content], { type: 'text/javascript;charset=utf-8' });
    const objUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(objUrl), 2500);
  }

  async function saveMaterialsJsFile() {
    const payload = normalizeCatalog(materialsCatalog);
    payload.updatedAt = new Date().toISOString();
    const content = buildMaterialsJsContent(payload);

    if (typeof window.showSaveFilePicker === 'function') {
      try {
        let handle = savedFileHandle;
        if (!handle) {
          handle = await window.showSaveFilePicker({
            suggestedName: 'materials_docents.js',
            types: [{
              description: 'Fitxer JavaScript de materials docents',
              accept: { 'text/javascript': ['.js'] }
            }]
          });
          savedFileHandle = handle;
        }
        const writable = await handle.createWritable();
        await writable.write(content);
        await writable.close();

        materialsCatalog = payload;
        window.PORTAL_MATERIALS = payload;
        saveMaterialsDraft(true);
        setEditorStatus('✓ Fitxer materials_docents.js desat correctament!', false);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') {
          setEditorStatus('Desament cancel·lat.', false);
          return;
        }
        savedFileHandle = null;
      }
    }

    triggerBlobDownload('materials_docents.js', content);
    materialsCatalog = payload;
    window.PORTAL_MATERIALS = payload;
    saveMaterialsDraft(true);
    setEditorStatus('✓ S\'ha descarregat materials_docents.js. Substitueix-lo dins _publicacio_web/ i _plantilla_comuna/.', false);
  }

  async function importMaterialsFile(file) {
    if (!file) return;
    try {
      const rawText = await file.text();
      let clean = rawText.trim();
      if (!clean.startsWith('{')) {
        const eqIdx = clean.indexOf('=');
        const firstBrace = clean.indexOf('{');
        const lastBrace = clean.lastIndexOf('}');
        if (eqIdx < 0 || firstBrace < 0 || lastBrace <= firstBrace) {
          throw new Error('Format no reconegut');
        }
        clean = clean.slice(firstBrace, lastBrace + 1);
      }
      const parsed = JSON.parse(clean);
      const normalized = normalizeCatalog(parsed);
      normalized.updatedAt = new Date().toISOString();
      materialsCatalog = normalized;
      saveMaterialsDraft(false);
      resetEditorForm();
      renderEditorTabs();
      renderEditorList();
      renderIssues();
      refreshLucideIcons();
      setEditorStatus('✓ Arxiu importat correctament. Recorda prémer «Desar arxiu materials_docents.js».', false);
    } catch (err) {
      setEditorStatus('Error en importar: ' + (err.message || 'fitxer invàlid'), true);
    }
  }

  function openMaterialsEditor(initialStateId) {
    const dialog = document.getElementById('dialog-materials-editor');
    if (!dialog) return;
    if (initialStateId && getIssueByStateId(initialStateId)) {
      activeEditorIssueId = initialStateId;
    }
    resetEditorForm();
    syncEditorTriggerUi();
    renderEditorTabs();
    renderEditorList();
    setEditorStatus('', false);
    refreshLucideIcons();
    if (!dialog.open) dialog.showModal();
  }

  function setupMaterialsModals() {
    if (dialogsWired) return;
    dialogsWired = true;

    const viewerDlg = document.getElementById('dialog-materials-viewer');
    const editorDlg = document.getElementById('dialog-materials-editor');
    wireLightDismissDialog(viewerDlg);
    wireLightDismissDialog(editorDlg);

    document.getElementById('mat-viewer-close')?.addEventListener('click', () => viewerDlg?.close());
    document.getElementById('mat-viewer-close-footer')?.addEventListener('click', () => viewerDlg?.close());
    document.getElementById('mat-editor-close')?.addEventListener('click', () => editorDlg?.close());
    document.getElementById('mat-btn-close-editor')?.addEventListener('click', () => editorDlg?.close());
    document.getElementById('btn-portal-materials-editor')?.addEventListener('click', () => openMaterialsEditor(activeEditorIssueId));

    document.getElementById('mat-inp-url')?.addEventListener('input', updateUrlHelper);
    document.getElementById('mat-btn-cancel-edit')?.addEventListener('click', () => {
      resetEditorForm();
      renderEditorList();
    });

    document.getElementById('mat-btn-discard-draft')?.addEventListener('click', () => {
      try { localStorage.removeItem(MATERIALS_DRAFT_KEY); } catch (_) {}
      materialsCatalog = readFileCatalog();
      hasUnsavedChanges = false;
      syncEditorTriggerUi();
      resetEditorForm();
      renderEditorTabs();
      renderEditorList();
      renderIssues();
      refreshLucideIcons();
      setEditorStatus('Catàleg restaurat des de materials_docents.js.', false);
    });

    document.getElementById('mat-editor-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const type = document.getElementById('mat-inp-type').value;
      const action = document.getElementById('mat-inp-action').value;
      const title = document.getElementById('mat-inp-title').value.trim();
      const rawUrl = document.getElementById('mat-inp-url').value.trim();
      const desc = document.getElementById('mat-inp-desc').value.trim();
      const errEl = document.getElementById('mat-form-error');

      const cleanUrl = sanitizeMaterialUrl(rawUrl);
      let errMsg = '';
      if (!title) errMsg = 'Escriu un títol per al material.';
      else if (!cleanUrl) errMsg = 'Introdueix una URL vàlida (https://... o ruta relativa segura).';
      else if (!desc) errMsg = 'Afegeix una breu descripció per orientar els docents.';

      if (errMsg) {
        if (errEl) {
          errEl.textContent = errMsg;
          errEl.hidden = false;
        }
        return;
      }
      if (errEl) errEl.hidden = true;

      const list = getIssueMaterials(activeEditorIssueId).slice();
      if (editingItemId) {
        const idx = list.findIndex((x) => x.id === editingItemId);
        const updated = { id: editingItemId, type, action, title, url: cleanUrl, desc };
        if (idx >= 0) list[idx] = updated;
        else list.push(updated);
        setEditorStatus('✓ Material actualitzat a l\'esborrany.', false);
      } else {
        list.push({
          id: 'mat_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          type,
          action,
          title,
          url: cleanUrl,
          desc
        });
        setEditorStatus('✓ Material afegit a l\'esborrany.', false);
      }

      materialsCatalog.itemsByIssue[activeEditorIssueId] = list;
      saveMaterialsDraft(false);
      resetEditorForm();
      renderEditorTabs();
      renderEditorList();
      renderIssues();
      refreshLucideIcons();
    });

    document.getElementById('mat-btn-export-js')?.addEventListener('click', saveMaterialsJsFile);

    const fileInp = document.getElementById('mat-file-import');
    document.getElementById('mat-btn-import')?.addEventListener('click', () => fileInp?.click());
    fileInp?.addEventListener('change', () => {
      if (fileInp.files && fileInp.files[0]) {
        importMaterialsFile(fileInp.files[0]);
      }
      fileInp.value = '';
    });

    syncEditorTriggerUi();
  }

  function getPortalBaseUrl() {
    if (window.location.origin && window.location.origin !== 'null') {
      return window.location.origin + window.location.pathname;
    }
    return window.location.href.split('?')[0].split('#')[0];
  }

  function getBaseDirectoryUrl() {
    const clean = getPortalBaseUrl();
    if (clean.endsWith('/')) return clean;
    const lastSlash = clean.lastIndexOf('/');
    return lastSlash >= 0 ? clean.slice(0, lastSlash + 1) : clean + '/';
  }

  function buildStudentQuery(execUrl, presetGrup, gclientId) {
    const q = new URLSearchParams();
    q.set('desti', (execUrl || '').trim());
    if ((presetGrup || '').trim()) q.set('grup', presetGrup.trim());
    if ((gclientId || '').trim()) q.set('gclient', gclientId.trim());
    return q.toString();
  }

  function buildStudentIssueUrl(iss, execUrl, presetGrup, gclientId) {
    const trimmed = (execUrl || '').trim();
    if (!trimmed) return '';
    const baseDir = getBaseDirectoryUrl();
    const isHttp = baseDir.startsWith('http://') || baseDir.startsWith('https://');
    const path = isHttp ? `${baseDir}${iss.folder}/` : `${baseDir}${iss.folder}/index.html`;
    return `${path}?${buildStudentQuery(trimmed, presetGrup, gclientId)}`;
  }

  function setupDocentModal() {
    const btn = document.getElementById('btn-portal-docent');
    if (!btn) return;
    if (!isTeacherView) {
      btn.hidden = true;
      btn.style.display = 'none';
      return;
    }
    btn.hidden = false;
    btn.style.display = 'inline-flex';
    btn.addEventListener('click', openDocentModal);
  }

  async function openDocentModal() {
    if (!window.Swal) return;
    const savedExec = localStorage.getItem(SHEET_URL_KEY) || '';
    const savedGclient = getActiveGclient();
    const portalBase = getPortalBaseUrl();

    const buildPortalLink = (execUrl, presetGrup, gclientId) => {
      const t = (execUrl || '').trim();
      return t ? `${portalBase}?${buildStudentQuery(t, presetGrup, gclientId)}` : '';
    };

    const issueRowsHtml = CONFIG.issues.map((iss) => `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;background:#FAF6EE;border:1px solid #DFD2BA;border-radius:6px;margin-bottom:5px;">
        <span style="font-size:12px;font-weight:700;color:#0F263A;">Núm. ${iss.num} · ${escapeHtml(iss.shortTitle)}</span>
        <button type="button" class="swal-copy-issue" data-folder="${escapeHtml(iss.folder)}"
          style="background:#1B3F5E;color:#fff;border:none;border-radius:5px;padding:5px 10px;font-size:11.5px;font-weight:700;cursor:pointer;white-space:nowrap;">
          Copiar enllaç
        </button>
      </div>
    `).join('');

    await window.Swal.fire({
      title: 'Configuració Docent Centralitzada',
      width: 670,
      html: `
        <div style="text-align:left;font-size:13px;line-height:1.42;color:#1A1612;">
          <p style="margin-bottom:6px;">
            Enganxa un sol cop la URL <b>/exec</b> de l'Apps Script del teu Google Sheet. S'utilitzarà per a totes les revistes d'aquest lloc web:
          </p>
          <input id="swal-portal-exec" type="url" value="${escapeHtml(savedExec)}"
            placeholder="https://script.google.com/macros/s/.../exec"
            style="width:100%;padding:8px 10px;border:1.5px solid #1B3F5E;border-radius:6px;font-size:12.5px;margin-bottom:8px;box-sizing:border-box;">

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
            <div>
              <label style="display:block;font-size:11.5px;font-weight:700;color:#0F263A;margin-bottom:3px;">Grup predefinit per a Classroom (opcional):</label>
              <input id="swal-portal-grup" type="text" value="${escapeHtml(urlGrup)}" placeholder="Ex: Grup A"
                style="width:100%;padding:6px 9px;border:1px solid #C58B3B;border-radius:6px;font-size:12px;box-sizing:border-box;">
            </div>
            <div>
              <label style="display:block;font-size:11.5px;font-weight:700;color:#0F263A;margin-bottom:3px;">Google Client ID OAuth (opcional):</label>
              <input id="swal-portal-gclient" type="text" value="${escapeHtml(savedGclient)}" placeholder="No cal en domini Google Workspace"
                style="width:100%;padding:6px 9px;border:1px solid #C58B3B;border-radius:6px;font-size:12px;box-sizing:border-box;">
            </div>
          </div>

          <p style="margin-bottom:4px;font-weight:800;color:#0F263A;">Opció A · Enllaç únic a tot el Portal (recomanat):</p>
          <textarea id="swal-portal-link" readonly rows="2"
            style="width:100%;padding:7px 9px;background:#F6F1E5;border:1px solid #C58B3B;border-radius:6px;font-size:11.2px;font-family:monospace;box-sizing:border-box;margin-bottom:8px;">${escapeHtml(buildPortalLink(savedExec, urlGrup, savedGclient))}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" id="swal-btn-copy-portal" style="flex:1;background:#0F263A;color:#fff;border:none;border-radius:6px;padding:8px 10px;font-weight:700;cursor:pointer;">
              Copiar enllaç únic del Portal
            </button>
            <button type="button" id="swal-btn-test-portal" style="flex:1;background:#4A5E28;color:#fff;border:none;border-radius:6px;padding:8px 10px;font-weight:700;cursor:pointer;">
              Enviar fila de prova al Sheet
            </button>
          </div>

          <p style="margin-bottom:6px;font-weight:800;color:#0F263A;">Opció B · Enllaços directes per a tasques individuals a Classroom / Moodle:</p>
          <div>${issueRowsHtml}</div>
          <div id="swal-portal-status" style="margin-top:8px;font-size:12px;font-weight:700;min-height:18px;"></div>

          <div style="margin-top:12px;padding-top:10px;border-top:1px dashed #C58B3B;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <span style="font-size:11.5px;color:#5E5042;">Edició de recursos complementaris (només autor):</span>
            <button type="button" id="swal-btn-open-materials-editor"
              style="background:#FAF5EA;color:#0F263A;border:1.5px solid #C58B3B;border-radius:6px;padding:6px 11px;font-size:12px;font-weight:700;cursor:pointer;">
              Obrir Gestor de Materials Complementaris (Autor)
            </button>
          </div>
        </div>
      `,
      showConfirmButton: true,
      confirmButtonText: 'Tancar',
      confirmButtonColor: '#0F263A',
      didOpen: () => {
        const execInput = document.getElementById('swal-portal-exec');
        const grupInput = document.getElementById('swal-portal-grup');
        const gclientInput = document.getElementById('swal-portal-gclient');
        const linkOut = document.getElementById('swal-portal-link');
        const copyPortalBtn = document.getElementById('swal-btn-copy-portal');
        const testBtn = document.getElementById('swal-btn-test-portal');
        const statusDiv = document.getElementById('swal-portal-status');
        const openMatEditorBtn = document.getElementById('swal-btn-open-materials-editor');

        const refreshPreview = () => {
          const val = execInput.value.trim();
          const gcVal = gclientInput.value.trim();
          localStorage.setItem(SHEET_URL_KEY, val);
          if (gcVal) localStorage.setItem(GCLIENT_KEY, gcVal);
          else localStorage.removeItem(GCLIENT_KEY);
          linkOut.value = buildPortalLink(val, grupInput.value, gcVal);
        };

        const showCopyFeedback = async (txt, msgOk) => {
          const ok = await copyPlainText(txt);
          if (ok) {
            statusDiv.style.color = '#2E4212';
            statusDiv.textContent = msgOk;
          } else {
            statusDiv.style.color = '#991B1B';
            statusDiv.textContent = 'No s\'ha pogut copiar automàticament.';
          }
        };

        execInput.addEventListener('input', refreshPreview);
        grupInput.addEventListener('input', refreshPreview);
        gclientInput.addEventListener('input', refreshPreview);

        copyPortalBtn.addEventListener('click', () => {
          const val = execInput.value.trim();
          if (!val) {
            statusDiv.style.color = '#991B1B';
            statusDiv.textContent = 'Introdueix primer una URL /exec vàlida.';
            return;
          }
          refreshPreview();
          showCopyFeedback(linkOut.value, 'Enllaç únic del Portal copiat al porta-retalls!');
        });

        document.querySelectorAll('.swal-copy-issue').forEach((b) => {
          b.addEventListener('click', () => {
            const val = execInput.value.trim();
            if (!val) {
              statusDiv.style.color = '#991B1B';
              statusDiv.textContent = 'Introdueix primer la URL /exec abans de copiar enllaços.';
              return;
            }
            refreshPreview();
            const iss = CONFIG.issues.find((x) => x.folder === b.dataset.folder);
            if (!iss) return;
            const url = buildStudentIssueUrl(iss, val, grupInput.value, gclientInput.value);
            showCopyFeedback(url, `Enllaç directe de «Núm. ${iss.num}» copiat!`);
          });
        });

        testBtn.addEventListener('click', async () => {
          const val = execInput.value.trim();
          if (!val) {
            statusDiv.style.color = '#991B1B';
            statusDiv.textContent = 'Cal enganxar la URL /exec abans d\'enviar la prova.';
            return;
          }
          refreshPreview();
          statusDiv.style.color = '#0F263A';
          statusDiv.textContent = 'Enviant fila de prova al Google Sheet...';
          try {
            const res = await fetch(val, {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify({
                tema: 'Portal Col·lecció Jesús de Natzaret',
                email: 'prova.docent@centre.cat',
                alumne: 'PROVA DOCENT',
                grup: grupInput.value.trim() || 'Verificació',
                nota: 10,
                encerts: '24/24',
                detall: 'Fila de prova enviada des del Portal d\'Entrada'
              })
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            statusDiv.style.color = '#2E4212';
            statusDiv.textContent = 'Fila de prova rebuda correctament! Revisa la pestanya "Resultats".';
          } catch (err) {
            statusDiv.style.color = '#991B1B';
            statusDiv.textContent = 'Error en enviar la prova: ' + (err.message || 'revisa els permisos de l\'Apps Script');
          }
        });

        openMatEditorBtn?.addEventListener('click', () => {
          isAuthorMode = true;
          loadCatalogForCurrentMode();
          syncEditorTriggerUi();
          renderIssues();
          window.Swal.close();
          openMaterialsEditor(activeEditorIssueId);
        });
      }
    });
  }

  function init() {
    loadCatalogForCurrentMode();
    setupProfileInputs();
    setupWorkspaceAndClassroomAutoId();
    renderIssues();
    setupDocentModal();
    setupMaterialsModals();
    refreshLucideIcons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* ============================================================================
   DADES INTERACTIVES — REVISTA NÚM. 3: DOCUMENTS HISTÒRICS SOBRE JESÚS
   6 mecàniques creatives i variades (24 ítems avaluables, zero tests clàssics)
   ============================================================================ */
window.TEMA_CONFIG = {
  id: 'rev03',
  shortFileSlug: 'Revista03_FontsDocumentals',
  shortTitle: 'Núm. 3 · Documents històrics',
  tema: 'Núm. 3 — Documents històrics sobre Jesús',
  activities: [
    {
      id: 'act-1',
      targetSectionId: 'sec-2',
      type: 'reactive-sortable',
      typeLabel: 'Cronòmetre Exegètic',
      icon: 'clock',
      shortTitle: 'Cronologia de textos',
      title: 'Del Jesús històric als textos escrits',
      prompt: 'Arrossega (o prem ↑ ↓) les quatre etapes de formació fins que la corba cronològica avanci progressivament del segle I inicial fins als Evangelis.',
      hint: 'Recorda el detall clau de la pàgina 6: les cartes autèntiques de Pau es redactaren abans que els quatre Evangelis escrits!',
      chartCaption: 'Datació mitjana aproximada (anys dC) segons el teu ordre',
      chartDatasetLabel: 'Any dC',
      chartType: 'line',
      yMin: 0,
      yMax: 110,
      ySuffix: ' dC',
      items: [
        {
          id: 'd3',
          shortLabel: 'Pau (50–62)',
          chartValue: 56,
          text: 'Anys 50–62 dC: Epístoles autèntiques de Pau (1 Te, Ga, 1-2 Co, Rm), els escrits més antics del NT',
          feedbackOk: 'Tercer esglaó: redactades 10–15 anys abans que els quatre Evangelis.'
        },
        {
          id: 'd1',
          shortLabel: 'Jesús (1–30)',
          chartValue: 15,
          text: 'Anys 1–30 dC: Etapa històrica — Vida, paràboles i execució en creu de Jesús de Natzaret',
          feedbackOk: 'Punt d\'origen: els testimonis viuen directament amb Jesús.'
        },
        {
          id: 'd4',
          shortLabel: 'Evangelis (65–105)',
          chartValue: 85,
          text: 'Anys 65–105 dC: Redacció escrita dels quatre Evangelis canònics (Marc, Mateu, Lluc i Joan)',
          feedbackOk: 'Quarta etapa: davant la desaparició dels testimonis directes es redacten els Evangelis.'
        },
        {
          id: 'd2',
          shortLabel: 'Oral (30–60)',
          chartValue: 45,
          text: 'Anys 30–60 dC: Tradició oral i Kerygma — Proclamació viva, logia i relat de la Passió',
          feedbackOk: 'Segona etapa: transmissió oral fidel abans dels grans relats escrits.'
        }
      ],
      initialOrder: ['d3', 'd1', 'd4', 'd2'],
      correctOrder: ['d1', 'd2', 'd3', 'd4']
    },
    {
      id: 'act-2',
      targetSectionId: 'sec-2-3',
      type: 'crossword',
      typeLabel: 'Mots Encreuats',
      icon: 'grid-3x3',
      shortTitle: 'Mots del Cànon',
      title: 'Mots encreuats de papirologia i Cànon bíblic',
      prompt: 'Omple els quatre conceptes clau sobre el suport, el fragment Rylands P52, l\'anunci oral i la llista normativa del Nou Testament.',
      hint: 'Consulta la pàgina 4 sobre el Papir P52 (8,9 × 6 cm), el format de fulls cosits i els 27 llibres canònics.',
      rows: 7,
      cols: 9,
      items: [
        {
          id: 'cw1',
          num: 1,
          dir: 'V',
          row: 0,
          col: 3,
          answer: 'CODEX',
          clue: 'Format de fulls plegats i cosits popularitzat pels cristians per substituir el rodet de 10 m.',
          feedback: 'El còdex facilitava consultar passatges i reunir diversos escrits en un sol volum.'
        },
        {
          id: 'cw2',
          num: 2,
          dir: 'H',
          row: 1,
          col: 0,
          answer: 'CANON',
          clue: 'Del grec kanón («regla» o «mesura»): llista normativa dels 27 llibres del Nou Testament.',
          feedback: 'Consolidat entre els segles II i IV per antiguitat, apostolicitat, ús litúrgic i ortodòxia.'
        },
        {
          id: 'cw3',
          num: 3,
          dir: 'V',
          row: 2,
          col: 8,
          answer: 'PAPIR',
          clue: 'Suport vegetal del Nil on es copià el fragment més antic del NT: el Rylands P52 (c. 125 dC, Joan 18).',
          feedback: 'El P52 (8,9 × 6 cm) demostra la ràpida difusió de l\'Evangeli de Joan fins a Egipte.'
        },
        {
          id: 'cw4',
          num: 4,
          dir: 'H',
          row: 3,
          col: 2,
          answer: 'KERYGMA',
          clue: 'Anunci oral apassionat dels apòstols centrat en la mort i Resurrecció de Jesús.',
          feedback: 'Nucli viu de la predicació apostòlica abans de la fixació escrita dels Evangelis.'
        }
      ]
    },
    {
      id: 'act-3',
      targetSectionId: 'sec-2-4',
      type: 'power-board',
      typeLabel: 'Matriu del Tetramorf',
      icon: 'shield',
      shortTitle: 'Tauler Tetramorf',
      title: 'El tauler del Tetramorf: quatre retrats de Jesús',
      prompt: 'Arrossega (o clica) cadascun dels quatre evangelistes fins al quadre teològic i històric que correspon al seu Evangeli.',
      hint: 'Revisa la taula comparativa de la pàgina 5 sobre datació, comunitat destinatària i símbols del Tetramorf.',
      pieces: [
        { id: 'p_mc', glyph: '🦁', label: 'Marc · El Lleó (65–70 dC)' },
        { id: 'p_mt', glyph: '👼', label: 'Mateu · L\'Home (80–85 dC)' },
        { id: 'p_lc', glyph: '🐂', label: 'Lluc · El Bou (85–90 dC)' },
        { id: 'p_jn', glyph: '🦅', label: 'Joan · L\'Àliga (95–105 dC)' }
      ],
      items: [
        {
          id: 'sq1',
          squareLabel: 'Retrat 1 · Roma sota persecució',
          clue: 'Primer Evangeli escrit; presenta el Messies que pateix i el «Secret Messiànic».',
          correct: 'p_mc',
          feedback: 'Marc escriu cap al 65–70 dC per sostenir la fe en temps de persecució romana.'
        },
        {
          id: 'sq2',
          squareLabel: 'Retrat 2 · Comunitat judeocristiana',
          clue: 'S\'obre amb la genealogia i presenta Jesús com a Nou Moisès en cinc grans discursos.',
          correct: 'p_mt',
          feedback: 'Mateu (c. 80–85 dC) mostra com Jesús acompleix la Llei i els Profetes.'
        },
        {
          id: 'sq3',
          squareLabel: 'Retrat 3 · Món gentil i hel·lenístic',
          clue: 'Metge company de Pau; subratlla la misericòrdia universal envers pobres, dones i samaritans.',
          correct: 'p_lc',
          feedback: 'Lluc (c. 85–90 dC) presenta Jesús com el Salvador universal mogut per l\'Esperit.'
        },
        {
          id: 'sq4',
          squareLabel: 'Retrat 4 · Escola d\'Efes',
          clue: 'Cristologia elevada del Verb (Logos) fet carn i estructura simbòlica del «Llibre dels Senyals».',
          correct: 'p_jn',
          feedback: 'Joan (c. 95–105 dC) s\'enlaira teològicament fins al misteri del Verb etern.'
        }
      ]
    },
    {
      id: 'act-4',
      targetSectionId: 'sec-2-5',
      type: 'hotspot-img',
      typeLabel: 'Mapa de les Dues Fonts',
      icon: 'git-fork',
      shortTitle: 'Hipòtesi Dues Fonts',
      title: 'Esquema viu del Problema Sinòptic i la Font Q',
      prompt: 'Prem o arrossega cada etiqueta sobre els pins 1–4 del diagrama d\'aquarel·la per reconstruir com van confluir les fonts dels Evangelis sinòptics.',
      hint: 'Fixa\'t en la làmina de la pàgina 6: els tres cabals superiors (esquerre, central i dret) conflueixen a la base.',
      imageSrc: 'img/fons_dues_fonts_sense_text.jpg',
      imageAlt: 'Diagrama de corrents de la Hipòtesi de les Dues Fonts',
      tags: [
        'Marc (c. 70 dC · Triple Tradició)',
        'Font Q / Quelle (c. 40–50 dC · Logia)',
        'Fonts pròpies M i L',
        'Mateu i Lluc (síntesi c. 80–90 dC)'
      ],
      items: [
        {
          id: 'hf1',
          pinNum: 1,
          xPct: 26,
          yPct: 30,
          clue: 'Pin 1 · Cabal esquerre: esquelet narratiu compartit pels tres sinòptics',
          correct: 'Marc (c. 70 dC · Triple Tradició)',
          feedback: 'La prioritat de Marc explica les coincidències narratives entre els tres sinòptics.'
        },
        {
          id: 'hf2',
          pinNum: 2,
          xPct: 50,
          yPct: 30,
          clue: 'Pin 2 · Cabal central perdut: dites i Sermó de la Muntanya comuns a Mt i Lc',
          correct: 'Font Q / Quelle (c. 40–50 dC · Logia)',
          feedback: 'De l\'alemany Quelle («font»), explica les dites compartides entre Mateu i Lluc absents a Marc.'
        },
        {
          id: 'hf3',
          pinNum: 3,
          xPct: 75,
          yPct: 30,
          clue: 'Pin 3 · Cabal dret: tradicions exclusives de cada comunitat (com el Fill Pròdig)',
          correct: 'Fonts pròpies M i L',
          feedback: 'Mateu aportà la Font M i Lluc la Font L (Bon Samarità, Fill Pròdig).'
        },
        {
          id: 'hf4',
          pinNum: 4,
          xPct: 49,
          yPct: 84,
          clue: 'Pin 4 · Confluència final: els dos evangelis que integren independentment aquests cabals',
          correct: 'Mateu i Lluc (síntesi c. 80–90 dC)',
          feedback: 'Mateu i Lluc fusionen Marc, la Font Q i el seu cabal propi cap als anys 80–90 dC.'
        }
      ]
    },
    {
      id: 'act-5',
      targetSectionId: 'sec-4-3',
      type: 'arrow-connect',
      typeLabel: 'Fletxes Rough.js',
      icon: 'scale',
      shortTitle: 'Fonts no cristianes',
      title: 'Xarxa de testimonis romans i jueus sobre Jesús',
      prompt: 'Clica un historiador o corpus de l\'esquerra i després la dada històrica que aporta a la dreta per dibuixar la fletxa d\'enllaç.',
      hint: 'Analitza la taula i la línia del temps de les pàgines 7 i 8 (Flavi Josep, Plini el Jove, Tàcit, Suetoni i Talmud).',
      chartConfig: {
        caption: 'Cronologia aproximada dels testimonis no cristians (anys dC)',
        config: {
          type: 'bar',
          data: {
            labels: ['Flavi Josep', 'Plini el Jove', 'Tàcit', 'Suetoni'],
            datasets: [{
              label: 'Any aproximat (dC)',
              data: [94, 112, 116, 121],
              backgroundColor: ['#1B3F5E', '#4A5E28', '#7C1F1E', '#C58B3B'],
              borderRadius: 5
            }]
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { x: { min: 70, max: 135, ticks: { callback: (v) => v + ' dC' } } }
          }
        }
      },
      rightNodes: [
        { id: 'r_plini', text: 'Governador de Bitínia (c. 112 dC): descriu cristians cantant himnes a Crist «com si fos un déu»' },
        { id: 'r_talmud', text: 'Tradició rabínica (Sanedrí 43a): atribueix els miracles a màgia i confirma la mort per Pasqua' },
        { id: 'r_tacit', text: 'Senador romà (Annals XV, 44): confirma l\'execució de Crist per Ponç Pilat sota Tiberi' },
        { id: 'r_josep', text: 'Historiador jueu (c. 93–95 dC): cita «Jaume, el germà de Jesús, anomenat Crist» i el Testimonium' }
      ],
      items: [
        {
          id: 'ex1',
          leftText: 'Tàcit (Annals XV, 44)',
          rightId: 'r_tacit',
          feedback: 'En narrar l\'incendi de Roma del 64 dC, Tàcit ratifica Crist, Ponç Pilat i Tiberi.'
        },
        {
          id: 'ex2',
          leftText: 'Plini el Jove (Epístola X a Trajà)',
          rightId: 'r_plini',
          feedback: 'La seva carta a Trajà documenta la litúrgia matinal i el codi ètic dels cristians.'
        },
        {
          id: 'ex3',
          leftText: 'Flavi Josep (Antiguitats Jueves)',
          rightId: 'r_josep',
          feedback: 'Dos passatges aporten una referència jueva contemporània de primer ordre.'
        },
        {
          id: 'ex4',
          leftText: 'Talmud de Babilònia (Sanedrí 43a)',
          rightId: 'r_talmud',
          feedback: 'Fins i tot els textos rabínics polèmics confirmen la fama de taumaturg i la mort per Pasqua.'
        }
      ]
    },
    {
      id: 'act-6',
      targetSectionId: 'sec-hercula',
      type: 'xray-scanner',
      typeLabel: 'Sincrotró 3D + IA',
      icon: 'microscope',
      shortTitle: 'CSI: Herculà i Oxirrinc',
      title: 'Laboratori de tomografia: Herculà, Oxirrinc i crítica',
      prompt: 'Regula el selector del tomògraf del Vesubi (79 dC) i resol les quatre fitxes pericials de conservació i crítica textual.',
      hint: 'Consulta l\'apartat «Ponts amb el present» (Criteri de la Vergonya) i els expedients A, B i C de les pàgines 9–11.',
      scanSteps: [
        {
          key: 'ull_nu',
          shortBtn: '1. Ull nu',
          label: 'Mode 1 · Observació òptica directa',
          sub: 'Cilindre de carbó sòlid impossible d\'obrir sense esmicolar-lo',
          beamY: 36,
          inkOpacity: 0.04,
          screenBadge: 'CARBÓ OPAC · 0% LLEGIBLE'
        },
        {
          key: 'rx_2d',
          shortBtn: '2. Raigs X 2D',
          label: 'Mode 2 · Radiografia 2D convencional',
          sub: 'Les capes enrotllades s\'encavalquen en una sola imatge confusa',
          beamY: 56,
          inkOpacity: 0.24,
          screenBadge: 'CAPES SUPERPOSADES'
        },
        {
          key: 'sinc_3d',
          shortBtn: '3. Sincrotró 3D',
          label: 'Mode 3 · Tomografia volumètrica 3D',
          sub: 'Separa virtualment cada espira de papir però sense aïllar encara la tinta',
          beamY: 76,
          inkOpacity: 0.62,
          screenBadge: 'GEOMETRIA 3D SEPARADA'
        },
        {
          key: 'sinc_ia',
          shortBtn: '4. Sincrotró + IA',
          label: 'Mode 4 · Tomografia de sincrotró 3D + IA',
          sub: 'L\'IA detecta la densitat de la tinta de carbó i desenrotlla el text intacte',
          beamY: 96,
          inkOpacity: 1,
          screenBadge: 'TEXT DESENROTLLAT VIRTUALMENT'
        }
      ],
      items: [
        {
          id: 'x1',
          mode: 'scanner',
          question: 'Calibra el tomògraf al mode tecnològic capaç de llegir avui els 1.800 rodets carbonitzats d\'Herculà sense desenrotllar-los físicament i prem el botó.',
          correct: 'sinc_ia',
          feedback: 'La combinació de tomografia de raigs X de sincrotró en 3D i Intel·ligència Artificial revela lletres ocultes de Filodem i Epicur.'
        },
        {
          id: 'x2',
          question: 'Per què els rodets d\'Herculà no van cremar fins a fer-se cendra l\'any 79 dC sota l\'erupció del Vesubi?',
          options: [
            { value: 'colada', label: 'Colada piroclàstica a > 400 °C sense oxigen' },
            { value: 'bronze', label: 'Estaven gravats en bronze volcànic' },
            { value: 'sal', label: 'Van quedar submergits al mar salat' }
          ],
          correct: 'colada',
          correctLabel: 'Colada piroclàstica a > 400 °C sense oxigen',
          feedback: 'La calor extrema sense oxigen els va carbonitzar instantàniament en blocs conservables.'
        },
        {
          id: 'x3',
          question: 'Quin factor explica la supervivència de milers de fragments de papir (inclòs el P52) al desert egipci d\'Oxirrinc?',
          options: [
            { value: 'aridesa', label: 'Aridesa extrema sense humitat + cartonatge de mòmies' },
            { value: 'fred', label: 'Congelació permanent sota el gel' },
            { value: 'pergami', label: 'Ús exclusiu de pell d\'ovella impermeabilitzada' }
          ],
          correct: 'aridesa',
          correctLabel: 'Aridesa extrema sense humitat + cartonatge de mòmies',
          feedback: 'El clima sec va frenar la descomposició i el reciclatge en cartonatge va protegir capes senceres.'
        },
        {
          id: 'x4',
          question: 'Per què el «Criteri de la Vergonya» avala el rigor històric dels Evangelis?',
          options: [
            { value: 'incomodes', label: 'Inclou fets incòmodes (negacions de Pere, fugida, dones testimonis)' },
            { value: 'oculta', label: 'Oculta totes les febleses dels dirigents' },
            { value: 'decrets', label: 'Copia únicament decrets romans del Senat' }
          ],
          correct: 'incomodes',
          correctLabel: 'Inclou fets incòmodes (negacions de Pere, fugida, dones testimonis)',
          feedback: 'Cap propagandista inventaria detalls poc afalagadors per als fundadors de la comunitat.'
        }
      ]
    }
  ]
};


/* ============================================================================
   COL·LECCIÓ «JESÚS DE NATZARET» — MOTOR D'APLICACIÓ INTERACTIVA EDTECH v2
   Suporta mecàniques creatives (Reactive Sortable + Chart, Image Hotspots,
   Rough.js Fletxes, Leaflet Mapes, Sopa de Lletres, Multi-Bucket Drag,
   Tauler d'Escacs del Poder, Simulador Rellotge de Sol, Mots Encreuats)
   i les mecàniques clàssiques (sortable, quiz, cloze, match, classify).
   Biblioteques CDN: Lucide, Rough.js, SweetAlert2, Confetti, Howler.js,
   Driver.js, SortableJS, GSAP, Chart.js i Leaflet.js.
   ============================================================================ */

(function () {
  'use strict';

  const CONFIG = window.TEMA_CONFIG;
  if (!CONFIG || !Array.isArray(CONFIG.activities)) {
    console.error('[EdTech] No s\'ha trobat window.TEMA_CONFIG.');
    return;
  }

  const STORAGE_KEY = 'jdn_edtech_state_' + CONFIG.id;
  const SHEET_URL_KEY = 'jdn_apps_script_exec_url';
  const PROFILE_KEY = 'jdn_student_profile';
  const GCLIENT_KEY = 'jdn_google_client_id';

  const params = new URLSearchParams(window.location.search);
  const destiUrl = (params.get('desti') || '').trim();
  const modeParam = (params.get('mode') || '').trim().toLowerCase();
  const previewAct = (params.get('previewAct') || '').trim();
  const onlySec = (params.get('onlySec') || '').trim();

  const urlEmail = (params.get('email') || params.get('login_hint') || params.get('u_email') || '').trim().toLowerCase();
  const urlAlumne = (params.get('alumne') || params.get('nom') || params.get('name') || '').trim();
  const urlGrup = (params.get('grup') || params.get('curs') || params.get('course') || '').trim();
  const urlGclient = (params.get('gclient') || '').trim();
  if (urlGclient) {
    try { localStorage.setItem(GCLIENT_KEY, urlGclient); } catch (_) {}
  }

  const state = loadState();
  let activeActId = null;
  let activeSortables = [];
  let activeChart = null;
  let activeLeafletMap = null;
  let activeResizeObs = null;
  let globalGraded = Boolean(state.globalGraded);

  // Memòria temporal de selecció dins del drawer
  const uiTemp = {
    selectedChip: null,
    selectedPinId: null,
    selectedLeftNodeId: null,
    activeMissionId: null,
    selectedChessPieceId: null,
    sunIndex: 2,
    xrayIndex: 0,
    astroIndex: 3,
    wsStartCell: null,
    activeCwWordId: null
  };

  // ============================================================================
  // EFECTES DE SO AMB HOWLER.JS (ONES PCM GENERADES AL NAVEGADOR)
  // ============================================================================
  const sfxCache = {};

  function buildToneWavDataUri(freqs, stepMs) {
    const rate = 11025;
    const stepSamples = Math.floor((rate * stepMs) / 1000);
    const totalSamples = stepSamples * freqs.length;
    const buffer = new ArrayBuffer(44 + totalSamples * 2);
    const view = new DataView(buffer);

    const writeStr = (off, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
    };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + totalSamples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, totalSamples * 2, true);

    let idx = 0;
    freqs.forEach((hz) => {
      for (let i = 0; i < stepSamples; i++) {
        const env = Math.sin((Math.PI * i) / stepSamples);
        const val = Math.sin((2 * Math.PI * hz * i) / rate) * env * 0.45;
        view.setInt16(44 + idx * 2, Math.max(-1, Math.min(1, val)) * 32767, true);
        idx++;
      }
    });

    const bytes = new Uint8Array(buffer);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return 'data:audio/wav;base64,' + btoa(bin);
  }

  function playSfx(type) {
    if (state.soundEnabled === false || !window.Howl) return;
    try {
      if (!sfxCache[type]) {
        const defs = {
          click: { f: [540], ms: 42, v: 0.18 },
          snap:  { f: [440, 660], ms: 45, v: 0.22 },
          ok:    { f: [523, 659, 784], ms: 70, v: 0.25 },
          err:   { f: [250, 190], ms: 80, v: 0.22 }
        };
        const cfg = defs[type] || defs.click;
        sfxCache[type] = new window.Howl({ src: [buildToneWavDataUri(cfg.f, cfg.ms)], volume: cfg.v });
      }
      sfxCache[type].play();
    } catch (_) {}
  }

  // ============================================================================
  // ESTAT PERSISTENT
  // ============================================================================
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

  function defaultState() {
    return {
      email: '',
      emailVerified: false,
      alumne: '',
      grup: '',
      soundEnabled: true,
      answers: {},
      completed: {},
      globalGraded: false
    };
  }

  function loadState() {
    let st = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) st = Object.assign(st, JSON.parse(raw) || {});
    } catch (_) {}
    try {
      const profRaw = localStorage.getItem(PROFILE_KEY);
      if (profRaw) {
        const prof = JSON.parse(profRaw) || {};
        if (!st.email && prof.email) st.email = prof.email;
        if (!st.emailVerified && prof.emailVerified) st.emailVerified = true;
        if (!st.alumne && prof.alumne) st.alumne = prof.alumne;
        if (!st.grup && prof.grup) st.grup = prof.grup;
      }
    } catch (_) {}
    if (urlEmail) st.email = urlEmail;
    if (urlAlumne) st.alumne = urlAlumne;
    else if (!st.alumne && st.email) st.alumne = deriveNameFromEmail(st.email);
    if (urlGrup) st.grup = urlGrup;
    return st;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getTotalItems() {
    return CONFIG.activities.reduce((acc, a) => acc + a.items.length, 0);
  }

  function getDefaultOrder(act) {
    if (Array.isArray(act.initialOrder) && act.initialOrder.length === act.items.length) {
      return act.initialOrder.slice();
    }
    return act.items.map((it) => it.id);
  }

  // ============================================================================
  // COMPROVACIÓ DE RESPOSTES COMPLETES I CÀLCUL DE NOTES
  // ============================================================================
  function isActivityAnswered(act) {
    const ans = state.answers[act.id];
    if (act.type === 'sortable' || act.type === 'reactive-sortable') {
      return Array.isArray(ans) && ans.length === act.items.length;
    }
    if (act.type === 'wordsearch') {
      const obj = ans && typeof ans === 'object' ? ans : {};
      return act.items.every((it) => String(obj[it.id] || '') === String(it.word));
    }
    if (act.type === 'crossword') {
      const cells = ans && ans.cells ? ans.cells : {};
      return act.items.every((w) => {
        for (let k = 0; k < w.answer.length; k++) {
          const r = w.dir === 'H' ? w.row : w.row + k;
          const c = w.dir === 'H' ? w.col + k : w.col;
          if (!String(cells[`${r}_${c}`] || '').trim()) return false;
        }
        return true;
      });
    }
    if (!ans || typeof ans !== 'object') return false;
    return act.items.every((it) => {
      const v = ans[it.id];
      return v !== undefined && v !== null && String(v).trim() !== '';
    });
  }

  function gradeActivity(act) {
    const ans = state.answers[act.id];
    let correct = 0;
    const itemResults = [];

    if (act.type === 'sortable' || act.type === 'reactive-sortable') {
      const currentOrder = Array.isArray(ans) && ans.length === act.items.length
        ? ans
        : getDefaultOrder(act);
      act.items.forEach((_, idx) => {
        const expectedId = act.correctOrder[idx];
        const givenId = currentOrder[idx];
        const ok = givenId === expectedId;
        if (ok) correct++;
        itemResults.push({
          id: givenId,
          position: idx + 1,
          ok: ok,
          expectedPos: act.correctOrder.indexOf(givenId) + 1
        });
      });
    } else if (act.type === 'arrow-connect') {
      const obj = ans && typeof ans === 'object' ? ans : {};
      act.items.forEach((it) => {
        const given = obj[it.id];
        const ok = given !== undefined && String(given) === String(it.rightId);
        if (ok) correct++;
        itemResults.push({ id: it.id, given: given, correctVal: it.rightId, ok: ok });
      });
    } else if (act.type === 'leaflet-map') {
      const obj = ans && typeof ans === 'object' ? ans : {};
      act.items.forEach((it) => {
        const given = obj[it.id];
        const ok = given !== undefined && String(given) === String(it.correctLocId);
        if (ok) correct++;
        itemResults.push({ id: it.id, given: given, correctVal: it.correctLocId, ok: ok });
      });
    } else if (act.type === 'wordsearch') {
      const obj = ans && typeof ans === 'object' ? ans : {};
      act.items.forEach((it) => {
        const ok = String(obj[it.id] || '') === String(it.word);
        if (ok) correct++;
        itemResults.push({ id: it.id, given: obj[it.id] || '', correctVal: it.word, ok: ok });
      });
    } else if (act.type === 'crossword') {
      const cells = ans && ans.cells ? ans.cells : {};
      act.items.forEach((w) => {
        let userWord = '';
        for (let k = 0; k < w.answer.length; k++) {
          const r = w.dir === 'H' ? w.row : w.row + k;
          const c = w.dir === 'H' ? w.col + k : w.col;
          userWord += String(cells[`${r}_${c}`] || '').toUpperCase();
        }
        const ok = userWord === String(w.answer).toUpperCase();
        if (ok) correct++;
        itemResults.push({ id: w.id, given: userWord, correctVal: w.answer, ok: ok });
      });
    } else {
      const obj = ans && typeof ans === 'object' ? ans : {};
      act.items.forEach((it) => {
        const given = obj[it.id];
        const ok = given !== undefined && given !== null && String(given) === String(it.correct);
        if (ok) correct++;
        itemResults.push({ id: it.id, given: given, correctVal: it.correct, ok: ok });
      });
    }

    return { correct: correct, total: act.items.length, itemResults: itemResults };
  }

  function computeGlobalReport() {
    let totalCorrect = 0;
    let totalItems = 0;
    const parts = [];

    CONFIG.activities.forEach((act, idx) => {
      const res = gradeActivity(act);
      totalCorrect += res.correct;
      totalItems += res.total;
      parts.push(`Act ${idx + 1} (${res.correct}/${res.total})`);
    });

    const nota = totalItems > 0 ? Number(((totalCorrect / totalItems) * 10).toFixed(2)) : 0;
    return {
      totalCorrect: totalCorrect,
      totalItems: totalItems,
      nota: nota,
      encerts: `${totalCorrect}/${totalItems}`,
      detall: parts.join(' | ')
    };
  }

  // ============================================================================
  // INICIALITZACIÓ GENERAL DEL DOM
  // ============================================================================
  function saveSharedProfile() {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify({
        email: (state.email || '').trim().toLowerCase(),
        emailVerified: Boolean(state.emailVerified),
        alumne: state.alumne || '',
        grup: state.grup || ''
      }));
    } catch (_) {}
  }

  function getActiveGclient() {
    if (urlGclient) return urlGclient;
    try { return localStorage.getItem(GCLIENT_KEY) || ''; } catch (_) { return ''; }
  }

  function updateAutoIdUi() {
    const btn = document.getElementById('edtech-btn-autoid');
    const lbl = document.getElementById('edtech-autoid-label');
    if (!btn || !lbl) return;
    btn.classList.remove('is-verified', 'is-classroom-hint');
    if (state.emailVerified && state.email) {
      btn.classList.add('is-verified');
      lbl.textContent = '✓ Verificat';
      btn.title = `Correu verificat: ${state.email}`;
    } else if (document.referrer && document.referrer.includes('classroom.google.com') && !state.email) {
      btn.classList.add('is-classroom-hint');
      lbl.textContent = 'Classroom · 1 clic';
    } else {
      lbl.textContent = 'Classroom';
    }
  }

  function applyDetectedIdentity(email, name, verified) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail) return;
    state.email = cleanEmail;
    if (verified) state.emailVerified = true;
    const inpEmail = document.getElementById('inp-email');
    const inpAlumne = document.getElementById('inp-alumne');
    if (inpEmail) {
      inpEmail.value = cleanEmail;
      document.getElementById('wrap-email')?.classList.remove('input-error');
    }
    if (!state.alumne) {
      const candidate = String(name || '').trim() || deriveNameFromEmail(cleanEmail);
      if (candidate) {
        state.alumne = candidate;
        if (inpAlumne) {
          inpAlumne.value = candidate;
          document.getElementById('wrap-alumne')?.classList.remove('input-error');
        }
      }
    }
    saveState();
    saveSharedProfile();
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
    if (isAppsScript && !state.emailVerified) {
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
          const p = decodeJwtPayload(resp && resp.credential);
          if (p && p.email) {
            applyDetectedIdentity(p.email, p.name || '', Boolean(p.email_verified !== false));
          }
        }
      });
      if (!state.emailVerified) {
        window.google.accounts.id.prompt();
      }
      return true;
    };

    if (gc && !initGis()) {
      setTimeout(initGis, 1100);
    }

    const btn = document.getElementById('edtech-btn-autoid');
    if (btn) {
      btn.addEventListener('click', () => {
        playSfx('click');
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
        document.getElementById('inp-email')?.focus();
      });
    }
  }

  function initUI() {
    const inpEmail = document.getElementById('inp-email');
    const inpAlumne = document.getElementById('inp-alumne');
    const inpGrup = document.getElementById('inp-grup');
    const wrapEmail = document.getElementById('wrap-email');
    const wrapAlumne = document.getElementById('wrap-alumne');
    const wrapGrup = document.getElementById('wrap-grup');
    const jumpSelect = document.getElementById('edtech-jump-select');

    if (inpEmail) {
      inpEmail.value = state.email || '';
      inpEmail.addEventListener('input', () => {
        state.email = inpEmail.value.trim().toLowerCase();
        state.emailVerified = false;
        wrapEmail && wrapEmail.classList.remove('input-error');
        saveState();
        saveSharedProfile();
        updateAutoIdUi();
      });
    }

    if (inpAlumne) {
      inpAlumne.value = state.alumne || '';
      inpAlumne.addEventListener('input', () => {
        state.alumne = inpAlumne.value;
        wrapAlumne && wrapAlumne.classList.remove('input-error');
        saveState();
        saveSharedProfile();
      });
    }
    if (inpGrup) {
      inpGrup.value = state.grup || '';
      inpGrup.addEventListener('input', () => {
        state.grup = inpGrup.value;
        wrapGrup && wrapGrup.classList.remove('input-error');
        saveState();
        saveSharedProfile();
      });
    }

    saveSharedProfile();
    updateAutoIdUi();
    setupWorkspaceAndClassroomAutoId();

    const backPortal = document.getElementById('edtech-back-portal');
    if (backPortal) {
      const q = new URLSearchParams();
      if (destiUrl) q.set('desti', destiUrl);
      if (urlGrup) q.set('grup', urlGrup);
      const gc = getActiveGclient();
      if (gc) q.set('gclient', gc);
      if (modeParam === 'docent') q.set('mode', 'docent');
      const qs = q.toString();
      backPortal.href = qs ? `../index.html?${qs}` : '../index.html';
    }

    if (jumpSelect) {
      jumpSelect.innerHTML = '<option value="">Saltar a activitat...</option>';
      CONFIG.activities.forEach((act, idx) => {
        const opt = document.createElement('option');
        opt.value = act.id;
        opt.textContent = `${idx + 1}. ${act.shortTitle || act.title}`;
        jumpSelect.appendChild(opt);
      });
      jumpSelect.addEventListener('change', () => {
        const val = jumpSelect.value;
        if (!val) return;
        playSfx('click');
        const slot = document.querySelector(`.edtech-trigger-slot[data-activity-id="${val}"]`);
        if (slot) {
          slot.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => openDrawer(val), 260);
        } else {
          openDrawer(val);
        }
        jumpSelect.value = '';
      });
    }

    setupSoundAndTourButtons();
    renderTriggers();
    updateTopProgress();
    setupDrawerEvents();
    setupDocentConfig();
    setupSubmitButton();
    setupLightbox();

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    if (onlySec) {
      document.querySelectorAll('.page').forEach((p) => {
        if (p.id !== onlySec) p.style.display = 'none';
      });
    }
    if (previewAct && CONFIG.activities.some((a) => a.id === previewAct)) {
      openDrawer(previewAct);
    }
  }

  function setupSoundAndTourButtons() {
    const soundBtn = document.getElementById('edtech-btn-sound');
    const tourBtn = document.getElementById('edtech-btn-tour');

    const updateSoundBtn = () => {
      if (!soundBtn) return;
      const muted = state.soundEnabled === false;
      soundBtn.classList.toggle('is-muted', muted);
      soundBtn.innerHTML = `<i data-lucide="${muted ? 'volume-x' : 'volume-2'}" style="width:15px;height:15px;"></i>`;
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    };

    if (soundBtn) {
      updateSoundBtn();
      soundBtn.addEventListener('click', () => {
        state.soundEnabled = state.soundEnabled === false ? true : false;
        saveState();
        updateSoundBtn();
        if (state.soundEnabled) playSfx('click');
      });
    }

    if (tourBtn) {
      tourBtn.addEventListener('click', () => {
        playSfx('click');
        startGuidedTour();
      });
    }
  }

  function startGuidedTour() {
    const driverFn = window.driver && window.driver.js && window.driver.js.driver;
    if (!driverFn) {
      if (window.Swal) {
        window.Swal.fire({
          icon: 'info',
          title: 'Com funciona l\'App Interactiva',
          html: '<ol style="text-align:left;padding-left:18px;font-size:13px;"><li>Introdueix el teu Correu (o prem Classroom), Nom i Grup a dalt.</li><li>Llegeix el dossier i clica els botons d\'<b>Activitat interactiva</b>.</li><li>Resol els reptes al panell lateral mentre consultes mapes i textos.</li><li>Prem <b>Finalitzar i Enviar Respostes</b> per obtenir la nota sobre 10.</li></ol>',
          confirmButtonColor: '#0F263A'
        });
      }
      return;
    }

    const firstTrig = document.querySelector('.edtech-trigger-card');
    const steps = [
      {
        element: '#wrap-email',
        popover: {
          title: '1. Identificació per Correu i Classroom',
          description: 'El teu correu electrònic és la clau principal. Si vens de Google Classroom o Workspace, prem «Classroom» per obtenir-lo automàticament!'
        }
      }
    ];
    if (firstTrig) {
      steps.push({
        element: '.edtech-trigger-card',
        popover: {
          title: '2. Reptes integrats dins la revista',
          description: 'Clica qualsevol targeta per obrir el joc o simulador al panell lateral dret sense tapar el text del dossier!'
        }
      });
    }
    steps.push(
      {
        element: '#edtech-jump-select',
        popover: {
          title: '3. Navegació ràpida',
          description: 'Pots anar directament a qualsevol dels 6 reptes interactius del dossier amb un sol clic.'
        }
      },
      {
        element: '#edtech-btn-submit',
        popover: {
          title: '4. Correcció automàtica i enviament',
          description: 'Calcula a l\'instant la nota sobre 10 i envia els resultats al Google Sheet del professorat (o descarrega un resguard JSON si estàs fora de línia).'
        }
      }
    );

    const drv = driverFn({
      showProgress: true,
      nextBtnText: 'Següent →',
      prevBtnText: '← Anterior',
      doneBtnText: 'Som-hi!',
      steps: steps
    });
    drv.drive();
  }

  function renderTriggers() {
    const slots = document.querySelectorAll('.edtech-trigger-slot');
    slots.forEach((slot) => {
      const actId = slot.getAttribute('data-activity-id');
      const actIndex = CONFIG.activities.findIndex((a) => a.id === actId);
      const act = CONFIG.activities[actIndex];
      if (!act) return;

      const isDone = Boolean(state.completed[act.id]);
      const res = isDone ? gradeActivity(act) : null;

      slot.innerHTML = '';
      const card = document.createElement('div');
      card.className = 'edtech-trigger-card' + (isDone ? ' is-done' : '');
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');

      const iconName = isDone ? 'check-circle-2' : (act.icon || 'sparkles');
      const badgeLabel = isDone
        ? `Completat · ${res.correct}/${res.total}`
        : `Pendent · ${act.items.length} reptes`;
      const ctaText = isDone ? 'Revisar repte →' : 'Obrir repte →';

      card.innerHTML = `
        <div class="edtech-trigger-left">
          <div class="edtech-trigger-icon"><i data-lucide="${iconName}" style="width:18px;height:18px;"></i></div>
          <div class="edtech-trigger-meta">
            <span class="edtech-trigger-kicker">Activitat ${actIndex + 1} de ${CONFIG.activities.length} · ${escapeHtml(act.typeLabel || 'Repte interactiu')}</span>
            <span class="edtech-trigger-title">${escapeHtml(act.title)}</span>
          </div>
        </div>
        <div class="edtech-trigger-right">
          <span class="edtech-status-badge">${escapeHtml(badgeLabel)}</span>
          <button type="button" class="edtech-trigger-cta">${ctaText}</button>
        </div>
      `;

      card.addEventListener('click', () => {
        playSfx('click');
        openDrawer(act.id);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDrawer(act.id);
        }
      });
      slot.appendChild(card);
    });

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function updateTopProgress() {
    const doneCount = CONFIG.activities.filter((a) => Boolean(state.completed[a.id])).length;
    const totalActs = CONFIG.activities.length;
    const labelEl = document.getElementById('edtech-progress-label');
    const fillEl = document.getElementById('edtech-progress-fill');
    const pctEl = document.getElementById('edtech-progress-pct');

    const pct = totalActs > 0 ? Math.round((doneCount / totalActs) * 100) : 0;
    if (labelEl) labelEl.textContent = `${doneCount}/${totalActs} activitats completades`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  }

  // ============================================================================
  // PANELL LATERAL DESPLEGABLE (DRAWER)
  // ============================================================================
  function setupDrawerEvents() {
    const closeBtn = document.getElementById('edtech-drawer-close');
    const backBtn = document.getElementById('edtech-drawer-back');
    const backdrop = document.getElementById('edtech-drawer-backdrop');
    const checkBtn = document.getElementById('edtech-drawer-check');

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backBtn) backBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const lb = document.getElementById('edtech-lightbox');
        if (lb && !lb.hidden) {
          closeLightbox();
        } else if (document.body.classList.contains('drawer-open')) {
          closeDrawer();
        }
      }
    });

    if (checkBtn) {
      checkBtn.addEventListener('click', handleCheckCurrentActivity);
    }
  }

  function openDrawer(actId) {
    const actIndex = CONFIG.activities.findIndex((a) => a.id === actId);
    const act = CONFIG.activities[actIndex];
    if (!act) return;

    activeActId = actId;
    uiTemp.selectedChip = null;
    uiTemp.selectedPinId = act.items[0] ? act.items[0].id : null;
    uiTemp.selectedLeftNodeId = act.items[0] ? act.items[0].id : null;
    uiTemp.activeMissionId = act.items[0] ? act.items[0].id : null;
    uiTemp.selectedChessPieceId = null;
    uiTemp.xrayIndex = 0;
    uiTemp.astroIndex = 3;

    renderDrawerContent(act, actIndex);

    const drawer = document.getElementById('edtech-drawer');
    document.body.classList.add('drawer-open');
    if (drawer) drawer.setAttribute('aria-hidden', 'false');
    if (window.gsap) {
      window.gsap.fromTo('#edtech-drawer-body > *', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.2, stagger: 0.03 });
    }
  }

  function closeDrawer() {
    destroyDrawerPlugins();
    const drawer = document.getElementById('edtech-drawer');
    document.body.classList.remove('drawer-open');
    if (drawer) drawer.setAttribute('aria-hidden', 'true');
    activeActId = null;
  }

  function destroyDrawerPlugins() {
    while (activeSortables.length) {
      const s = activeSortables.pop();
      try { s.destroy(); } catch (_) {}
    }
    if (activeChart) {
      try { activeChart.destroy(); } catch (_) {}
      activeChart = null;
    }
    if (activeLeafletMap) {
      try { activeLeafletMap.remove(); } catch (_) {}
      activeLeafletMap = null;
    }
    if (activeResizeObs) {
      try { activeResizeObs.disconnect(); } catch (_) {}
      activeResizeObs = null;
    }
  }

  function renderDrawerContent(act, actIndex) {
    destroyDrawerPlugins();

    const badgeEl = document.getElementById('drawer-act-badge');
    const titleEl = document.getElementById('drawer-act-title');
    const subEl = document.getElementById('drawer-act-subtitle');
    const bodyEl = document.getElementById('edtech-drawer-body');
    const bannerEl = document.getElementById('drawer-score-banner');

    if (badgeEl) badgeEl.textContent = `Activitat ${actIndex + 1} de ${CONFIG.activities.length} · ${act.typeLabel || ''}`;
    if (titleEl) titleEl.textContent = act.title;
    if (subEl) subEl.textContent = act.prompt || '';

    const isChecked = Boolean(state.completed[act.id]) || globalGraded;
    const grade = isChecked ? gradeActivity(act) : null;

    if (bannerEl) {
      if (isChecked && grade) {
        bannerEl.style.display = 'flex';
        bannerEl.innerHTML = `<span>Estat: <strong>Completada i comprovada</strong></span><span>Encerts: <strong>${grade.correct} / ${grade.total}</strong></span>`;
      } else {
        bannerEl.style.display = 'none';
      }
    }

    if (!bodyEl) return;
    bodyEl.innerHTML = '';

    if (act.hint) {
      const hintDiv = document.createElement('div');
      hintDiv.className = 'edtech-drawer-hint';
      hintDiv.innerHTML = `<i data-lucide="book-open" style="width:16px;height:16px;flex-shrink:0;margin-top:2px;color:#1B3F5E;"></i><div>${escapeHtml(act.hint)}</div>`;
      bodyEl.appendChild(hintDiv);
    }

    if (act.chartConfig && window.Chart && act.type !== 'reactive-sortable') {
      const chartCard = document.createElement('div');
      chartCard.className = 'edtech-chart-card';
      chartCard.innerHTML = `
        <div class="edtech-chart-caption">${escapeHtml(act.chartConfig.caption || 'Visualització interactiva')}</div>
        <div class="edtech-chart-box"><canvas id="edtech-drawer-canvas"></canvas></div>
      `;
      bodyEl.appendChild(chartCard);
      setTimeout(() => {
        const canvas = document.getElementById('edtech-drawer-canvas');
        if (canvas && window.Chart) {
          activeChart = new window.Chart(canvas.getContext('2d'), act.chartConfig.config);
        }
      }, 40);
    }

    switch (act.type) {
      case 'reactive-sortable':
        renderReactiveSortable(bodyEl, act, isChecked, grade);
        break;
      case 'hotspot-img':
        renderHotspotImage(bodyEl, act, isChecked);
        break;
      case 'arrow-connect':
        renderArrowConnect(bodyEl, act, isChecked);
        break;
      case 'leaflet-map':
        renderLeafletMap(bodyEl, act, isChecked);
        break;
      case 'wordsearch':
        renderWordSearch(bodyEl, act, isChecked);
        break;
      case 'drag-buckets':
        renderDragBuckets(bodyEl, act, isChecked);
        break;
      case 'power-board':
        renderPowerBoard(bodyEl, act, isChecked);
        break;
      case 'sundial-sim':
        renderSundialSim(bodyEl, act, isChecked);
        break;
      case 'xray-scanner':
        renderXrayScanner(bodyEl, act, isChecked);
        break;
      case 'astrolabe-sim':
        renderAstrolabeSim(bodyEl, act, isChecked);
        break;
      case 'crossword':
        renderCrossword(bodyEl, act, isChecked);
        break;
      case 'sortable':
        renderSortableItems(bodyEl, act, isChecked, grade, null);
        break;
      case 'quiz':
        renderQuizItems(bodyEl, act, isChecked);
        break;
      case 'cloze':
      case 'match':
        renderSelectItems(bodyEl, act, isChecked);
        break;
      case 'classify':
        renderClassifyItems(bodyEl, act, isChecked);
        break;
      default:
        renderQuizItems(bodyEl, act, isChecked);
    }

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // ============================================================================
  // 1. REACTIVE SORTABLE + LIVE CHART.JS + PIRÀMIDE ESGLAONADA
  // ============================================================================
  function renderReactiveSortable(container, act, isChecked, grade) {
    if (!Array.isArray(state.answers[act.id]) || state.answers[act.id].length !== act.items.length) {
      state.answers[act.id] = getDefaultOrder(act);
    }
    const byId = {};
    act.items.forEach((it) => { byId[it.id] = it; });

    const chartCard = document.createElement('div');
    chartCard.className = 'edtech-chart-card';
    chartCard.innerHTML = `
      <div class="edtech-chart-caption">${escapeHtml(act.chartCaption || 'Simulador en temps real segons el teu ordre')}</div>
      <div class="edtech-chart-box"><canvas id="edtech-reactive-canvas"></canvas></div>
    `;
    container.appendChild(chartCard);

    const buildChartData = (order) => ({
      labels: order.map((id) => byId[id].shortLabel || id),
      values: order.map((id) => Number(byId[id].chartValue || 0)),
      colors: order.map((id) => byId[id].chartColor || '#1B3F5E')
    });

    const syncChart = (order) => {
      if (!activeChart) return;
      const d = buildChartData(order);
      activeChart.data.labels = d.labels;
      activeChart.data.datasets[0].data = d.values;
      if (act.chartType === 'bar') {
        activeChart.data.datasets[0].backgroundColor = d.colors;
      }
      activeChart.update();
    };

    setTimeout(() => {
      const canvas = document.getElementById('edtech-reactive-canvas');
      if (!canvas || !window.Chart) return;
      const d = buildChartData(state.answers[act.id]);
      const isBar = act.chartType === 'bar';
      activeChart = new window.Chart(canvas.getContext('2d'), {
        type: isBar ? 'bar' : 'line',
        data: {
          labels: d.labels,
          datasets: [{
            label: act.chartDatasetLabel || 'Valor',
            data: d.values,
            borderColor: '#7C1F1E',
            backgroundColor: isBar ? d.colors : 'rgba(197, 139, 59, 0.25)',
            fill: !isBar,
            tension: 0.35,
            pointRadius: 5,
            pointBackgroundColor: '#0F263A',
            borderRadius: isBar ? 5 : 0
          }]
        },
        options: {
          indexAxis: act.horizontalChart ? 'y' : 'x',
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: isBar && act.horizontalChart
              ? { ticks: { font: { size: 11 } } }
              : { suggestedMin: act.yMin !== undefined ? act.yMin : 0, suggestedMax: act.yMax !== undefined ? act.yMax : undefined, ticks: { callback: (v) => v + (act.ySuffix || '') } },
            x: isBar && act.horizontalChart
              ? { beginAtZero: true, max: act.yMax || 100, ticks: { callback: (v) => v + (act.ySuffix || '') } }
              : { ticks: { font: { size: 10.5 } } }
          }
        }
      });
    }, 35);

    renderSortableItems(container, act, isChecked, grade, syncChart);
  }

  function renderSortableItems(container, act, isChecked, grade, onReorderCb) {
    if (!Array.isArray(state.answers[act.id]) || state.answers[act.id].length !== act.items.length) {
      state.answers[act.id] = getDefaultOrder(act);
    }
    const currentOrder = state.answers[act.id];
    const list = document.createElement('div');
    list.className = 'edtech-sort-list' + (act.pyramidMode ? ' edtech-pyramid-list' : '');
    list.id = 'edtech-sortable-container';

    const byId = {};
    act.items.forEach((it) => { byId[it.id] = it; });

    function refreshOrderFromDom() {
      const children = Array.from(list.querySelectorAll('.edtech-sort-item'));
      state.answers[act.id] = children.map((el) => el.getAttribute('data-item-id'));
      children.forEach((el, i) => {
        const posEl = el.querySelector('.edtech-sort-pos');
        if (posEl) posEl.textContent = String(i + 1);
      });
      saveState();
      playSfx('snap');
      if (onReorderCb) onReorderCb(state.answers[act.id]);
    }

    currentOrder.forEach((itemId, idx) => {
      const it = byId[itemId];
      if (!it) return;
      const itemEl = document.createElement('div');
      let cls = 'edtech-sort-item';
      let fbHtml = '';

      if (isChecked && grade) {
        const res = grade.itemResults[idx];
        cls += res.ok ? ' is-correct' : ' is-wrong';
        const msg = res.ok
          ? (it.feedbackOk || 'Posició correcta.')
          : `Hauria d'anar en posició ${res.expectedPos}. ${it.feedbackOk || ''}`;
        fbHtml = `<div class="edtech-feedback-msg">${escapeHtml(msg)}</div>`;
      }

      itemEl.className = cls;
      itemEl.setAttribute('data-item-id', itemId);
      itemEl.innerHTML = `
        <span class="edtech-sort-pos">${idx + 1}</span>
        <div class="edtech-sort-text">
          <div>${escapeHtml(it.text)}</div>
          ${fbHtml}
        </div>
        <div class="edtech-sort-controls">
          <button type="button" class="edtech-move-btn" data-dir="up" title="Pujar" aria-label="Pujar element">↑</button>
          <button type="button" class="edtech-move-btn" data-dir="down" title="Baixar" aria-label="Baixar element">↓</button>
        </div>
      `;

      itemEl.querySelector('[data-dir="up"]').addEventListener('click', (e) => {
        e.stopPropagation();
        if (itemEl.previousElementSibling) {
          list.insertBefore(itemEl, itemEl.previousElementSibling);
          refreshOrderFromDom();
        }
      });
      itemEl.querySelector('[data-dir="down"]').addEventListener('click', (e) => {
        e.stopPropagation();
        if (itemEl.nextElementSibling) {
          list.insertBefore(itemEl.nextElementSibling, itemEl);
          refreshOrderFromDom();
        }
      });

      list.appendChild(itemEl);
    });

    container.appendChild(list);

    if (window.Sortable) {
      activeSortables.push(window.Sortable.create(list, {
        animation: 170,
        ghostClass: 'sortable-ghost',
        onEnd: refreshOrderFromDom
      }));
    }
  }

  // ============================================================================
  // 2. ETIQUETATGE VISUAL D'IMATGES AMB PINS (HOTSPOT-IMG)
  // ============================================================================
  function renderHotspotImage(container, act, isChecked) {
    const obj = state.answers[act.id] || {};
    state.answers[act.id] = obj;

    const stage = document.createElement('div');
    stage.className = 'edtech-hotspot-stage';
    stage.innerHTML = `<img src="${escapeHtml(act.imageSrc)}" alt="${escapeHtml(act.imageAlt || act.title)}">`;

    act.items.forEach((it) => {
      const assigned = obj[it.id] || '';
      const ok = isChecked && assigned === it.correct;
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'edtech-pin'
        + (uiTemp.selectedPinId === it.id ? ' active-pin' : '')
        + (assigned ? ' filled-pin' : '')
        + (isChecked ? (ok ? ' pin-ok' : ' pin-err') : '');
      pin.style.left = it.xPct + '%';
      pin.style.top = it.yPct + '%';
      pin.textContent = String(it.pinNum);
      pin.title = `Pin ${it.pinNum}${assigned ? ': ' + assigned : ''}`;

      const assignTagToPin = (tag) => {
        Object.keys(obj).forEach((k) => { if (obj[k] === tag) delete obj[k]; });
        obj[it.id] = tag;
        uiTemp.selectedChip = null;
        const nextEmpty = act.items.find((x) => !obj[x.id]);
        uiTemp.selectedPinId = nextEmpty ? nextEmpty.id : it.id;
        saveState();
        playSfx('snap');
        renderDrawerContent(act, CONFIG.activities.indexOf(act));
      };

      pin.addEventListener('click', () => {
        if (uiTemp.selectedChip) {
          assignTagToPin(uiTemp.selectedChip);
        } else {
          uiTemp.selectedPinId = it.id;
          playSfx('click');
          renderDrawerContent(act, CONFIG.activities.indexOf(act));
        }
      });

      pin.addEventListener('dragover', (e) => e.preventDefault());
      pin.addEventListener('drop', (e) => {
        e.preventDefault();
        const tag = e.dataTransfer ? e.dataTransfer.getData('text/plain') : '';
        if (tag) assignTagToPin(tag);
      });

      stage.appendChild(pin);
    });
    container.appendChild(stage);

    const bank = document.createElement('div');
    bank.className = 'edtech-tag-bank';
    const usedTags = new Set(Object.values(obj));
    (act.tags || []).forEach((tag) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.draggable = true;
      chip.className = 'edtech-tag-chip'
        + (uiTemp.selectedChip === tag ? ' selected-chip' : '')
        + (usedTags.has(tag) ? ' used-chip' : '');
      chip.textContent = tag;

      chip.addEventListener('dragstart', (e) => {
        if (e.dataTransfer) e.dataTransfer.setData('text/plain', tag);
      });
      chip.addEventListener('click', () => {
        if (uiTemp.selectedPinId) {
          Object.keys(obj).forEach((k) => { if (obj[k] === tag) delete obj[k]; });
          obj[uiTemp.selectedPinId] = tag;
          uiTemp.selectedChip = null;
          const nextEmpty = act.items.find((x) => !obj[x.id]);
          uiTemp.selectedPinId = nextEmpty ? nextEmpty.id : null;
          saveState();
          playSfx('snap');
          renderDrawerContent(act, CONFIG.activities.indexOf(act));
        } else {
          uiTemp.selectedChip = uiTemp.selectedChip === tag ? null : tag;
          playSfx('click');
          renderDrawerContent(act, CONFIG.activities.indexOf(act));
        }
      });
      bank.appendChild(chip);
    });
    container.appendChild(bank);

    const slotsWrap = document.createElement('div');
    slotsWrap.className = 'edtech-hotspot-slots';
    act.items.forEach((it) => {
      const assigned = obj[it.id] || '';
      const ok = isChecked && assigned === it.correct;
      const slot = document.createElement('div');
      slot.className = 'edtech-hotspot-slot'
        + (uiTemp.selectedPinId === it.id ? ' active-slot' : '')
        + (isChecked ? (ok ? ' is-correct' : ' is-wrong') : '');

      const fbLine = isChecked
        ? `<div class="edtech-feedback-msg">${ok ? '✅ Correcte!' : '❌ Ha de ser: ' + escapeHtml(it.correct) + '.'} ${escapeHtml(it.feedback || '')}</div>`
        : '';

      slot.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;flex:1;">
          <span class="edtech-pin-badge">${it.pinNum}</span>
          <div style="font-size:12.2px;flex:1;">
            <div style="font-weight:700;color:#0F263A;">${escapeHtml(it.clue || 'Marcador ' + it.pinNum)}</div>
            <div style="color:${assigned ? '#2E4212' : '#7C6F63'};font-weight:${assigned ? '800' : '500'};">
              ${assigned ? escapeHtml(assigned) : 'Arrossega una etiqueta aquí o prem al mapa'}
            </div>
            ${fbLine}
          </div>
        </div>
        ${assigned ? '<button type="button" class="edtech-slot-clear" title="Esborrar">×</button>' : ''}
      `;

      slot.addEventListener('dragover', (e) => e.preventDefault());
      slot.addEventListener('drop', (e) => {
        e.preventDefault();
        const tag = e.dataTransfer ? e.dataTransfer.getData('text/plain') : '';
        if (tag) {
          Object.keys(obj).forEach((k) => { if (obj[k] === tag) delete obj[k]; });
          obj[it.id] = tag;
          saveState();
          playSfx('snap');
          renderDrawerContent(act, CONFIG.activities.indexOf(act));
        }
      });

      slot.addEventListener('click', (e) => {
        if (e.target.classList.contains('edtech-slot-clear')) {
          delete obj[it.id];
          uiTemp.selectedPinId = it.id;
          saveState();
          playSfx('click');
          renderDrawerContent(act, CONFIG.activities.indexOf(act));
          return;
        }
        if (uiTemp.selectedChip) {
          Object.keys(obj).forEach((k) => { if (obj[k] === uiTemp.selectedChip) delete obj[k]; });
          obj[it.id] = uiTemp.selectedChip;
          uiTemp.selectedChip = null;
          saveState();
          playSfx('snap');
          renderDrawerContent(act, CONFIG.activities.indexOf(act));
        } else {
          uiTemp.selectedPinId = it.id;
          playSfx('click');
          renderDrawerContent(act, CONFIG.activities.indexOf(act));
        }
      });

      slotsWrap.appendChild(slot);
    });
    container.appendChild(slotsWrap);
  }

  // ============================================================================
  // 3. RELACIONAR AMB FLETXES ESTIL ESBÓS (ROUGH.JS ARROW-CONNECT)
  // ============================================================================
  function renderArrowConnect(container, act, isChecked) {
    const obj = state.answers[act.id] || {};
    state.answers[act.id] = obj;

    const board = document.createElement('div');
    board.className = 'edtech-arrow-board';

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'edtech-arrow-svg');
    board.appendChild(svg);

    const leftCol = document.createElement('div');
    leftCol.className = 'edtech-arrow-col left-col';
    const gapDiv = document.createElement('div');
    const rightCol = document.createElement('div');
    rightCol.className = 'edtech-arrow-col right-col';

    const leftEls = {};
    const rightEls = {};

    act.items.forEach((it) => {
      const linkedRight = obj[it.id];
      const ok = isChecked && linkedRight === it.rightId;
      const node = document.createElement('div');
      node.className = 'edtech-arrow-node'
        + (uiTemp.selectedLeftNodeId === it.id ? ' selected-node' : '')
        + (linkedRight ? ' linked-node' : '')
        + (isChecked ? (ok ? ' is-correct' : ' is-wrong') : '');
      node.innerHTML = `${escapeHtml(it.leftText)}<span class="edtech-port-dot"></span>`;
      node.addEventListener('click', () => {
        uiTemp.selectedLeftNodeId = it.id;
        playSfx('click');
        renderDrawerContent(act, CONFIG.activities.indexOf(act));
      });
      leftEls[it.id] = node;
      leftCol.appendChild(node);
    });

    (act.rightNodes || []).forEach((rn) => {
      const node = document.createElement('div');
      const isTargetUsed = Object.values(obj).includes(rn.id);
      node.className = 'edtech-arrow-node' + (isTargetUsed ? ' linked-node' : '');
      node.innerHTML = `<span class="edtech-port-dot"></span>${escapeHtml(rn.text)}`;
      node.addEventListener('click', () => {
        if (!uiTemp.selectedLeftNodeId) {
          const firstUnlinked = act.items.find((x) => !obj[x.id]) || act.items[0];
          uiTemp.selectedLeftNodeId = firstUnlinked ? firstUnlinked.id : null;
        }
        if (uiTemp.selectedLeftNodeId) {
          Object.keys(obj).forEach((k) => { if (obj[k] === rn.id) delete obj[k]; });
          obj[uiTemp.selectedLeftNodeId] = rn.id;
          const next = act.items.find((x) => !obj[x.id]);
          uiTemp.selectedLeftNodeId = next ? next.id : null;
          saveState();
          playSfx('snap');
          renderDrawerContent(act, CONFIG.activities.indexOf(act));
        }
      });
      rightEls[rn.id] = node;
      rightCol.appendChild(node);
    });

    board.appendChild(leftCol);
    board.appendChild(gapDiv);
    board.appendChild(rightCol);
    container.appendChild(board);

    const drawArrows = () => {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      const bRect = board.getBoundingClientRect();
      if (!bRect.width || !bRect.height) return;
      svg.setAttribute('viewBox', `0 0 ${bRect.width} ${bRect.height}`);
      const rc = window.rough && typeof window.rough.svg === 'function' ? window.rough.svg(svg) : null;

      act.items.forEach((it) => {
        const rId = obj[it.id];
        if (!rId || !leftEls[it.id] || !rightEls[rId]) return;
        const lDot = leftEls[it.id].querySelector('.edtech-port-dot').getBoundingClientRect();
        const rDot = rightEls[rId].querySelector('.edtech-port-dot').getBoundingClientRect();

        const x1 = lDot.left + lDot.width / 2 - bRect.left;
        const y1 = lDot.top + lDot.height / 2 - bRect.top;
        const x2 = rDot.left + rDot.width / 2 - bRect.left;
        const y2 = rDot.top + rDot.height / 2 - bRect.top;
        const mx = (x1 + x2) / 2;

        const color = isChecked ? (rId === it.rightId ? '#4A5E28' : '#B91C1C') : '#7C1F1E';
        const dPath = `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;

        if (rc) {
          svg.appendChild(rc.path(dPath, { stroke: color, strokeWidth: 2.4, roughness: 1.15 }));
          svg.appendChild(rc.circle(x2, y2, 7, { fill: color, fillStyle: 'solid', stroke: color }));
        } else {
          const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          p.setAttribute('d', dPath);
          p.setAttribute('stroke', color);
          p.setAttribute('stroke-width', '2.5');
          p.setAttribute('fill', 'none');
          svg.appendChild(p);
        }
      });
    };

    setTimeout(drawArrows, 55);
    setTimeout(drawArrows, 320);
    if (window.ResizeObserver) {
      activeResizeObs = new window.ResizeObserver(drawArrows);
      activeResizeObs.observe(board);
    }

    if (isChecked) {
      act.items.forEach((it) => {
        const ok = obj[it.id] === it.rightId;
        const fb = document.createElement('div');
        fb.className = 'edtech-item-card ' + (ok ? 'is-correct' : 'is-wrong');
        fb.innerHTML = `<div class="edtech-feedback-msg" style="margin-top:0;">${ok ? '✅' : '❌'} <strong>${escapeHtml(it.leftText)}:</strong> ${escapeHtml(it.feedback || '')}</div>`;
        container.appendChild(fb);
      });
    }
  }

  // ============================================================================
  // 4. EXPEDICIÓ AMB MAPA INTERACTIU LEAFLET.JS (LEAFLET-MAP)
  // ============================================================================
  function renderLeafletMap(container, act, isChecked) {
    const obj = state.answers[act.id] || {};
    state.answers[act.id] = obj;

    const mapDiv = document.createElement('div');
    mapDiv.className = 'edtech-leaflet-box';
    mapDiv.id = 'edtech-leaflet-container';
    container.appendChild(mapDiv);

    const missionsWrap = document.createElement('div');
    act.items.forEach((it, idx) => {
      const chosenId = obj[it.id] || '';
      const ok = isChecked && chosenId === it.correctLocId;
      const card = document.createElement('div');
      card.className = 'edtech-mission-card'
        + (uiTemp.activeMissionId === it.id ? ' active-mission' : '')
        + (chosenId ? ' assigned' : '')
        + (isChecked ? (ok ? ' is-correct' : ' is-wrong') : '');

      const fbHtml = isChecked
        ? `<div class="edtech-feedback-msg">${ok ? '✅ Correcte!' : '❌ Ha de ser el pin ' + escapeHtml(it.correctLocId) + '.'} ${escapeHtml(it.feedback || '')}</div>`
        : '';

      card.innerHTML = `
        <div style="flex:1;">
          <div style="font-weight:700;color:#0F263A;">Missió ${idx + 1}: ${escapeHtml(it.question)}</div>
          ${fbHtml}
        </div>
        <span class="edtech-loc-pill">${chosenId ? 'Pin ' + escapeHtml(chosenId) : 'Tria pin'}</span>
      `;
      card.addEventListener('click', () => {
        uiTemp.activeMissionId = it.id;
        playSfx('click');
        renderDrawerContent(act, CONFIG.activities.indexOf(act));
      });
      missionsWrap.appendChild(card);
    });
    container.appendChild(missionsWrap);

    if (!window.L) return;

    setTimeout(() => {
      const el = document.getElementById('edtech-leaflet-container');
      if (!el) return;
      const map = window.L.map(el, { zoomControl: true, attributionControl: true }).setView(act.center || [31.68, 35.33], act.zoom || 9);
      activeLeafletMap = map;

      window.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 14,
        attribution: 'Tiles &copy; Esri'
      }).addTo(map);

      // Capes vectorials pròpies (Riu Jordà i Mar Morta) visibles fins i tot sense connexió
      if (Array.isArray(act.vectorOverlays)) {
        act.vectorOverlays.forEach((ov) => {
          if (ov.kind === 'polygon') {
            window.L.polygon(ov.coords, { color: '#1B5E8A', fillColor: '#4BA3C7', fillOpacity: 0.45, weight: 2 }).addTo(map);
          } else {
            window.L.polyline(ov.coords, { color: '#2B7BBB', weight: 3.5, opacity: 0.85 }).addTo(map);
          }
        });
      }

      const assignedLocs = new Set(Object.values(obj));
      (act.locations || []).forEach((loc) => {
        const isAssigned = assignedLocs.has(loc.id);
        const icon = window.L.divIcon({
          className: '',
          html: `<div class="edtech-map-marker${isAssigned ? ' assigned' : ''}">${escapeHtml(loc.label)}</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });
        const marker = window.L.marker(loc.coords, { icon: icon }).addTo(map);
        marker.bindTooltip(loc.hintTitle || `Punt ${loc.label}`, { direction: 'top', offset: [0, -12] });
        marker.on('click', () => {
          const targetId = uiTemp.activeMissionId || (act.items.find((x) => !obj[x.id]) || act.items[0]).id;
          Object.keys(obj).forEach((k) => { if (obj[k] === loc.id) delete obj[k]; });
          obj[targetId] = loc.id;
          const nextUnassigned = act.items.find((x) => !obj[x.id]);
          uiTemp.activeMissionId = nextUnassigned ? nextUnassigned.id : targetId;
          saveState();
          playSfx('snap');
          renderDrawerContent(act, CONFIG.activities.indexOf(act));
        });
      });

      setTimeout(() => { try { map.invalidateSize(); } catch (_) {} }, 80);
      setTimeout(() => { try { map.invalidateSize(); } catch (_) {} }, 350);
    }, 45);
  }

  // ============================================================================
  // 5. SOPA DE LLETRES INTERACTIVA (WORDSEARCH)
  // ============================================================================
  function renderWordSearch(container, act, isChecked) {
    const obj = state.answers[act.id] || {};
    state.answers[act.id] = obj;
    uiTemp.wsStartCell = null;

    const getLineCells = (r0, c0, r1, c1) => {
      const dr = r1 - r0;
      const dc = c1 - c0;
      if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
      const steps = Math.max(Math.abs(dr), Math.abs(dc));
      const sr = Math.sign(dr);
      const sc = Math.sign(dc);
      const out = [];
      for (let i = 0; i <= steps; i++) out.push([r0 + i * sr, c0 + i * sc]);
      return out;
    };

    const foundCells = new Set();
    const missedCells = new Set();
    act.items.forEach((it) => {
      const cells = getLineCells(it.start[0], it.start[1], it.end[0], it.end[1]) || [];
      if (obj[it.id] === it.word) {
        cells.forEach(([r, c]) => foundCells.add(`${r}_${c}`));
      } else if (isChecked) {
        cells.forEach(([r, c]) => missedCells.add(`${r}_${c}`));
      }
    });

    const gridEl = document.createElement('div');
    gridEl.className = 'edtech-ws-grid';
    const cellEls = {};
    let dragStart = null;
    let isDragging = false;

    const highlightHover = (r1, c1) => {
      Object.values(cellEls).forEach((el) => el.classList.remove('ws-hover'));
      const origin = dragStart || uiTemp.wsStartCell;
      if (!origin) return;
      const line = getLineCells(origin[0], origin[1], r1, c1);
      if (line) {
        line.forEach(([r, c]) => {
          const ce = cellEls[`${r}_${c}`];
          if (ce) ce.classList.add('ws-hover');
        });
      }
    };

    const tryCompleteLine = (r0, c0, r1, c1) => {
      const line = getLineCells(r0, c0, r1, c1);
      if (!line || line.length < 3) return false;
      const letters = line.map(([r, c]) => act.grid[r][c]).join('');
      const rev = letters.split('').reverse().join('');
      const matched = act.items.find((it) => it.word === letters || it.word === rev);
      if (matched) {
        obj[matched.id] = matched.word;
        saveState();
        playSfx('ok');
        renderDrawerContent(act, CONFIG.activities.indexOf(act));
        return true;
      }
      return false;
    };

    act.grid.forEach((rowStr, r) => {
      rowStr.split('').forEach((ch, c) => {
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.dataset.r = String(r);
        cell.dataset.c = String(c);
        const k = `${r}_${c}`;
        cell.className = 'edtech-ws-cell'
          + (foundCells.has(k) ? ' ws-found' : (missedCells.has(k) ? ' ws-missed' : ''));
        cell.textContent = ch;

        cell.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          dragStart = [r, c];
          isDragging = true;
          highlightHover(r, c);
        });

        cellEls[k] = cell;
        gridEl.appendChild(cell);
      });
    });

    gridEl.addEventListener('pointermove', (e) => {
      if (!isDragging || !dragStart) return;
      const target = document.elementFromPoint(e.clientX, e.clientY);
      if (target && target.dataset && target.dataset.r !== undefined) {
        highlightHover(Number(target.dataset.r), Number(target.dataset.c));
      }
    });

    const endDrag = (e) => {
      if (!isDragging || !dragStart) return;
      const [sr, sc] = dragStart;
      const target = document.elementFromPoint(e.clientX, e.clientY);
      isDragging = false;
      dragStart = null;
      const er = (target && target.dataset && target.dataset.r !== undefined) ? Number(target.dataset.r) : sr;
      const ec = (target && target.dataset && target.dataset.c !== undefined) ? Number(target.dataset.c) : sc;

      // Arrossegament completat entre dues caselles diferents
      if (sr !== er || sc !== ec) {
        uiTemp.wsStartCell = null;
        Object.values(cellEls).forEach((el) => el.classList.remove('ws-hover', 'ws-start'));
        if (!tryCompleteLine(sr, sc, er, ec)) playSfx('err');
        return;
      }

      // Clic simple en una casella (selecció en dos tocs)
      if (!uiTemp.wsStartCell) {
        uiTemp.wsStartCell = [sr, sc];
        Object.values(cellEls).forEach((el) => el.classList.remove('ws-hover', 'ws-start'));
        if (cellEls[`${sr}_${sc}`]) cellEls[`${sr}_${sc}`].classList.add('ws-start');
        playSfx('click');
      } else {
        const [pr, pc] = uiTemp.wsStartCell;
        uiTemp.wsStartCell = null;
        Object.values(cellEls).forEach((el) => el.classList.remove('ws-hover', 'ws-start'));
        if (pr !== sr || pc !== sc) {
          if (!tryCompleteLine(pr, pc, sr, sc)) playSfx('err');
        }
      }
    };
    gridEl.addEventListener('pointerup', endDrag);
    container.appendChild(gridEl);

    act.items.forEach((it, idx) => {
      const found = obj[it.id] === it.word;
      const card = document.createElement('div');
      card.className = 'edtech-item-card' + (found ? ' is-correct' : (isChecked ? ' is-wrong' : ''));
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
          <div style="font-size:12.4px;">
            <strong>${idx + 1}.</strong> ${escapeHtml(it.clue)}
            <span style="color:#7C1F1E;font-weight:800;">(${found ? escapeHtml(it.word) : it.word.length + ' lletres'})</span>
          </div>
          ${!found ? `<button type="button" class="edtech-chip-cycle">Pista</button>` : '<span style="color:#2E4212;font-weight:800;">✓ Trobat</span>'}
        </div>
        ${(found || isChecked) ? `<div class="edtech-feedback-msg">${escapeHtml(it.feedback || '')}</div>` : ''}
      `;
      const hintBtn = card.querySelector('.edtech-chip-cycle');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          const startKey = `${it.start[0]}_${it.start[1]}`;
          const targetCell = cellEls[startKey];
          if (targetCell) {
            playSfx('click');
            targetCell.classList.add('ws-hint-pulse');
            setTimeout(() => targetCell.classList.remove('ws-hint-pulse'), 1400);
          }
        });
      }
      container.appendChild(card);
    });
  }

  // ============================================================================
  // 6. TAULER MULTI-CONTENIDOR SORTABLE DRAG & DROP (DRAG-BUCKETS)
  // ============================================================================
  function renderDragBuckets(container, act, isChecked) {
    const obj = state.answers[act.id] || {};
    state.answers[act.id] = obj;
    const buckets = act.buckets || [];
    const groupName = 'buckets_' + act.id;

    const createChipEl = (it) => {
      const placedBucket = obj[it.id] || '';
      const ok = isChecked && placedBucket === it.correct;
      const chip = document.createElement('div');
      chip.className = 'edtech-drag-chip' + (isChecked ? (ok ? ' is-correct' : ' is-wrong') : '');
      chip.dataset.itemId = it.id;

      const fbHtml = isChecked
        ? `<div class="edtech-feedback-msg">${ok ? '✅ Correcte!' : '❌ Correspon a: ' + escapeHtml(buckets.find((b) => b.id === it.correct)?.title || it.correct)}. ${escapeHtml(it.feedback || '')}</div>`
        : '';

      chip.innerHTML = `
        <div style="flex:1;">
          <div>${escapeHtml(it.text)}</div>
          ${fbHtml}
        </div>
        <button type="button" class="edtech-chip-cycle" title="Canviar de categoria">⇄</button>
      `;

      chip.querySelector('.edtech-chip-cycle').addEventListener('click', (e) => {
        e.stopPropagation();
        const curIdx = buckets.findIndex((b) => b.id === obj[it.id]);
        const nextBucket = buckets[(curIdx + 1) % buckets.length];
        obj[it.id] = nextBucket.id;
        saveState();
        playSfx('snap');
        renderDrawerContent(act, CONFIG.activities.indexOf(act));
      });
      return chip;
    };

    const deckLabel = document.createElement('div');
    deckLabel.style.cssText = 'font-size:11.5px;font-weight:800;color:#7C1F1E;margin-bottom:4px;';
    deckLabel.textContent = 'Targetes pendents (arrossega-les als requadres o prem ⇄):';
    container.appendChild(deckLabel);

    const deckEl = document.createElement('div');
    deckEl.className = 'edtech-deck-zone';
    deckEl.dataset.bucketId = '';
    act.items.filter((it) => !obj[it.id]).forEach((it) => deckEl.appendChild(createChipEl(it)));
    container.appendChild(deckEl);

    const wrap = document.createElement('div');
    wrap.className = 'edtech-buckets-wrap';
    const dropZones = [deckEl];

    buckets.forEach((b) => {
      const box = document.createElement('div');
      box.className = 'edtech-bucket';
      const head = document.createElement('div');
      head.className = 'edtech-bucket-head';
      const countIn = act.items.filter((it) => obj[it.id] === b.id).length;
      head.innerHTML = `<span>${escapeHtml(b.title)}</span><span>${countIn}</span>`;

      const drop = document.createElement('div');
      drop.className = 'edtech-bucket-drop';
      drop.dataset.bucketId = b.id;
      act.items.filter((it) => obj[it.id] === b.id).forEach((it) => drop.appendChild(createChipEl(it)));

      box.appendChild(head);
      box.appendChild(drop);
      wrap.appendChild(box);
      dropZones.push(drop);
    });
    container.appendChild(wrap);

    if (window.Sortable) {
      dropZones.forEach((zone) => {
        activeSortables.push(window.Sortable.create(zone, {
          group: groupName,
          animation: 160,
          ghostClass: 'sortable-ghost',
          onAdd: (evt) => {
            const itemId = evt.item.dataset.itemId;
            const targetBucket = evt.to.dataset.bucketId || '';
            if (targetBucket) obj[itemId] = targetBucket;
            else delete obj[itemId];
            saveState();
            playSfx('snap');
            renderDrawerContent(act, CONFIG.activities.indexOf(act));
          }
        }));
      });
    }
  }

  // ============================================================================
  // 7. TAULER D'ESCACS DEL PODER (POWER-BOARD)
  // ============================================================================
  function renderPowerBoard(container, act, isChecked) {
    const obj = state.answers[act.id] || {};
    state.answers[act.id] = obj;
    const pieces = act.pieces || [];
    const byPieceId = {};
    pieces.forEach((p) => { byPieceId[p.id] = p; });

    const placedPieceIds = new Set(Object.values(obj));
    const tray = document.createElement('div');
    tray.className = 'edtech-chess-tray';
    pieces.forEach((p) => {
      const pEl = document.createElement('button');
      pEl.type = 'button';
      pEl.draggable = true;
      pEl.className = 'edtech-chess-piece'
        + (uiTemp.selectedChessPieceId === p.id ? ' selected-piece' : '')
        + (placedPieceIds.has(p.id) ? ' placed-piece' : '');
      pEl.innerHTML = `<span class="edtech-chess-glyph">${escapeHtml(p.glyph)}</span><span>${escapeHtml(p.label)}</span>`;
      pEl.addEventListener('dragstart', (e) => {
        if (e.dataTransfer) e.dataTransfer.setData('text/plain', p.id);
      });
      pEl.addEventListener('click', () => {
        uiTemp.selectedChessPieceId = uiTemp.selectedChessPieceId === p.id ? null : p.id;
        playSfx('click');
        renderDrawerContent(act, CONFIG.activities.indexOf(act));
      });
      tray.appendChild(pEl);
    });
    container.appendChild(tray);

    const grid = document.createElement('div');
    grid.className = 'edtech-chess-grid';
    act.items.forEach((sq, idx) => {
      const isDark = idx === 1 || idx === 2;
      const assignedPieceId = obj[sq.id] || '';
      const piece = byPieceId[assignedPieceId];
      const ok = isChecked && assignedPieceId === sq.correct;

      const sqEl = document.createElement('div');
      sqEl.className = 'edtech-chess-sq ' + (isDark ? 'sq-dark' : 'sq-light')
        + (isChecked ? (ok ? ' is-correct' : ' is-wrong') : '');

      const occHtml = piece
        ? `<div class="edtech-chess-occupant"><span>${escapeHtml(piece.glyph)} ${escapeHtml(piece.label)}</span><button type="button" class="edtech-slot-clear" title="Treure">×</button></div>`
        : `<div style="font-size:11px;color:#7C6F63;font-style:italic;">Col·loca una peça aquí</div>`;

      sqEl.innerHTML = `
        <div>
          <div style="font-size:10.5px;font-weight:800;color:#7C1F1E;text-transform:uppercase;">${escapeHtml(sq.squareLabel)}</div>
          <div class="edtech-chess-desc">${escapeHtml(sq.clue)}</div>
        </div>
        ${occHtml}
      `;

      const placeOnSquare = (pieceId) => {
        Object.keys(obj).forEach((k) => { if (obj[k] === pieceId) delete obj[k]; });
        obj[sq.id] = pieceId;
        uiTemp.selectedChessPieceId = null;
        saveState();
        playSfx('snap');
        renderDrawerContent(act, CONFIG.activities.indexOf(act));
      };

      sqEl.addEventListener('dragover', (e) => e.preventDefault());
      sqEl.addEventListener('drop', (e) => {
        e.preventDefault();
        const pid = e.dataTransfer ? e.dataTransfer.getData('text/plain') : '';
        if (pid && byPieceId[pid]) placeOnSquare(pid);
      });
      sqEl.addEventListener('click', (e) => {
        if (e.target.classList.contains('edtech-slot-clear')) {
          delete obj[sq.id];
          saveState();
          playSfx('click');
          renderDrawerContent(act, CONFIG.activities.indexOf(act));
          return;
        }
        if (uiTemp.selectedChessPieceId) {
          placeOnSquare(uiTemp.selectedChessPieceId);
        }
      });

      grid.appendChild(sqEl);
    });
    container.appendChild(grid);

    if (isChecked) {
      act.items.forEach((sq) => {
        const ok = obj[sq.id] === sq.correct;
        const rightPiece = byPieceId[sq.correct];
        const fb = document.createElement('div');
        fb.className = 'edtech-item-card ' + (ok ? 'is-correct' : 'is-wrong');
        fb.innerHTML = `<div class="edtech-feedback-msg" style="margin-top:0;">${ok ? '✅' : '❌ (' + escapeHtml(rightPiece ? rightPiece.label : '') + ')'} <strong>${escapeHtml(sq.squareLabel)}:</strong> ${escapeHtml(sq.feedback || '')}</div>`;
        container.appendChild(fb);
      });
    }
  }

  // ============================================================================
  // 8. SIMULADOR RELLOTGE DE SOL + VIDA QUOTIDIANA (SUNDIAL-SIM)
  // ============================================================================
  function renderSundialSim(container, act, isChecked) {
    const obj = state.answers[act.id] || {};
    state.answers[act.id] = obj;
    const steps = act.solarSteps || [];
    const curStep = steps[uiTemp.sunIndex] || steps[0];

    const stage = document.createElement('div');
    stage.className = 'edtech-sundial-stage';
    stage.innerHTML = `
      <div style="font-size:11.5px;font-weight:800;color:#F5D78E;margin-bottom:4px;">SIMULADOR INTERACTIU DEL RELLOTGE DE SOL DEL SEGLE I</div>
      <svg class="edtech-sundial-svg" viewBox="0 0 360 130">
        <path d="M 35 112 A 145 95 0 0 1 325 112 Z" fill="#F2E4C8" stroke="#9A631A" stroke-width="2.5"/>
        <circle cx="180" cy="112" r="5" fill="#0F263A"/>
        <line id="sd-shadow" x1="180" y1="112" x2="${curStep.sx}" y2="${curStep.sy}" stroke="#0F263A" stroke-width="4" stroke-linecap="round"/>
        <line x1="180" y1="112" x2="180" y2="86" stroke="#7C1F1E" stroke-width="4" stroke-linecap="round"/>
        <circle id="sd-sun" cx="${curStep.cx}" cy="${curStep.cy}" r="12" fill="#F59E0B" stroke="#FEF08A" stroke-width="3"/>
      </svg>
      <div class="edtech-sundial-readout">
        <span id="sd-label">${escapeHtml(curStep.label)}</span>
        <span id="sd-desc" style="font-size:11px;color:#F5D78E;">${escapeHtml(curStep.sub)}</span>
      </div>
      <input type="range" id="sd-slider" min="0" max="${steps.length - 1}" value="${uiTemp.sunIndex}" style="width:100%;accent-color:#D8A44E;cursor:pointer;">
      <div class="edtech-sundial-btns" id="sd-btns"></div>
    `;

    const btnsRow = stage.querySelector('#sd-btns');
    const slider = stage.querySelector('#sd-slider');
    const updateSun = (idx) => {
      uiTemp.sunIndex = Number(idx);
      const st = steps[uiTemp.sunIndex];
      const sun = stage.querySelector('#sd-sun');
      const shd = stage.querySelector('#sd-shadow');
      const lbl = stage.querySelector('#sd-label');
      const dsc = stage.querySelector('#sd-desc');
      if (sun) { sun.setAttribute('cx', st.cx); sun.setAttribute('cy', st.cy); }
      if (shd) { shd.setAttribute('x2', st.sx); shd.setAttribute('y2', st.sy); }
      if (lbl) lbl.textContent = st.label;
      if (dsc) dsc.textContent = st.sub;
      slider.value = String(uiTemp.sunIndex);
      Array.from(btnsRow.children).forEach((b, bi) => b.classList.toggle('active-sun', bi === uiTemp.sunIndex));
    };

    steps.forEach((s, si) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'edtech-solar-btn' + (si === uiTemp.sunIndex ? ' active-sun' : '');
      b.textContent = s.shortBtn;
      b.addEventListener('click', () => { playSfx('click'); updateSun(si); });
      btnsRow.appendChild(b);
    });
    slider.addEventListener('input', () => updateSun(slider.value));
    container.appendChild(stage);

    act.items.forEach((it, idx) => {
      const given = obj[it.id] || '';
      const ok = isChecked && String(given) === String(it.correct);
      const card = document.createElement('div');
      card.className = 'edtech-item-card' + (isChecked ? (ok ? ' is-correct' : ' is-wrong') : '');

      if (it.mode === 'solar') {
        const matchedStep = steps.find((s) => s.key === given);
        card.innerHTML = `
          <div class="edtech-item-q">${idx + 1}. ${escapeHtml(it.question)}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;color:${matchedStep ? '#2E4212' : '#7C6F63'};">
              ${matchedStep ? 'Fixat: ' + escapeHtml(matchedStep.label) : 'Mou el sol amunt i prem el botó →'}
            </span>
            <button type="button" class="edtech-trigger-cta" style="padding:5px 10px;">Fixar posició actual del sol</button>
          </div>
          ${isChecked ? `<div class="edtech-feedback-msg">${ok ? '✅ Correcte!' : '❌ Resposta correcta: ' + escapeHtml((steps.find((s) => s.key === it.correct) || {}).label || it.correct)}. ${escapeHtml(it.feedback || '')}</div>` : ''}
        `;
        card.querySelector('button').addEventListener('click', () => {
          obj[it.id] = steps[uiTemp.sunIndex].key;
          saveState();
          playSfx('snap');
          renderDrawerContent(act, CONFIG.activities.indexOf(act));
        });
      } else {
        const btnsHtml = (it.options || []).map((o) => {
          const val = typeof o === 'object' ? o.value : o;
          const lbl = typeof o === 'object' ? o.label : o;
          return `<button type="button" class="edtech-cat-btn${given === val ? ' selected' : ''}" data-val="${escapeHtml(val)}">${escapeHtml(lbl)}</button>`;
        }).join('');
        card.innerHTML = `
          <div class="edtech-item-q">${idx + 1}. ${escapeHtml(it.question)}</div>
          <div class="edtech-classify-btns">${btnsHtml}</div>
          ${isChecked ? `<div class="edtech-feedback-msg">${ok ? '✅ Correcte!' : '❌ Correcte: ' + escapeHtml(it.correctLabel || it.correct)}. ${escapeHtml(it.feedback || '')}</div>` : ''}
        `;
        card.querySelectorAll('.edtech-cat-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            obj[it.id] = btn.dataset.val;
            saveState();
            playSfx('snap');
            renderDrawerContent(act, CONFIG.activities.indexOf(act));
          });
        });
      }
      container.appendChild(card);
    });
  }

  // ============================================================================
  // 9. MOTS ENCREUATS INTERACTIUS (CROSSWORD)
  // ============================================================================
  function renderCrossword(container, act, isChecked) {
    if (!state.answers[act.id] || typeof state.answers[act.id] !== 'object') {
      state.answers[act.id] = { cells: {} };
    }
    if (!state.answers[act.id].cells) state.answers[act.id].cells = {};
    const cellMap = state.answers[act.id].cells;

    const rows = act.rows || 8;
    const cols = act.cols || 8;
    const cellMeta = {};

    act.items.forEach((w) => {
      for (let k = 0; k < w.answer.length; k++) {
        const r = w.dir === 'H' ? w.row : w.row + k;
        const c = w.dir === 'H' ? w.col + k : w.col;
        const key = `${r}_${c}`;
        if (!cellMeta[key]) {
          cellMeta[key] = { r, c, expected: w.answer[k].toUpperCase(), words: [], num: null };
        }
        cellMeta[key].words.push(w);
        if (k === 0) cellMeta[key].num = w.num;
      }
    });

    const board = document.createElement('div');
    board.className = 'edtech-cw-board';
    board.style.gridTemplateColumns = `repeat(${cols}, 33px)`;
    const inputEls = {};

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const key = `${r}_${c}`;
        const meta = cellMeta[key];
        if (!meta) {
          const blk = document.createElement('div');
          blk.className = 'edtech-cw-block';
          board.appendChild(blk);
          continue;
        }
        const val = String(cellMap[key] || '').toUpperCase();
        const okCell = isChecked && val === meta.expected;
        const cellDiv = document.createElement('div');
        cellDiv.className = 'edtech-cw-cell' + (isChecked ? (okCell ? ' is-correct' : ' is-wrong') : '');

        if (meta.num) {
          const numSpan = document.createElement('span');
          numSpan.className = 'edtech-cw-num';
          numSpan.textContent = String(meta.num);
          cellDiv.appendChild(numSpan);
        }

        const inp = document.createElement('input');
        inp.type = 'text';
        inp.maxLength = 1;
        inp.className = 'edtech-cw-input';
        inp.value = val;
        inp.setAttribute('aria-label', `Casella fila ${r + 1} columna ${c + 1}`);

        inp.addEventListener('focus', () => {
          if (!uiTemp.activeCwWordId || !meta.words.some((w) => w.id === uiTemp.activeCwWordId)) {
            uiTemp.activeCwWordId = meta.words[0].id;
          }
          inp.select();
        });

        inp.addEventListener('input', () => {
          const ch = inp.value.replace(/[^a-zA-Z]/g, '').slice(-1).toUpperCase();
          inp.value = ch;
          if (ch) cellMap[key] = ch;
          else delete cellMap[key];
          saveState();
          if (ch) {
            playSfx('click');
            const activeW = meta.words.find((w) => w.id === uiTemp.activeCwWordId) || meta.words[0];
            const nr = activeW.dir === 'H' ? r : r + 1;
            const nc = activeW.dir === 'H' ? c + 1 : c;
            const nextInp = inputEls[`${nr}_${nc}`];
            if (nextInp) nextInp.focus();
          }
        });

        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Backspace' && !inp.value) {
            const activeW = meta.words.find((w) => w.id === uiTemp.activeCwWordId) || meta.words[0];
            const pr = activeW.dir === 'H' ? r : r - 1;
            const pc = activeW.dir === 'H' ? c - 1 : c;
            const prevInp = inputEls[`${pr}_${pc}`];
            if (prevInp) prevInp.focus();
          }
        });

        inputEls[key] = inp;
        cellDiv.appendChild(inp);
        board.appendChild(cellDiv);
      }
    }
    container.appendChild(board);

    act.items.forEach((w) => {
      let userWord = '';
      for (let k = 0; k < w.answer.length; k++) {
        const r = w.dir === 'H' ? w.row : w.row + k;
        const c = w.dir === 'H' ? w.col + k : w.col;
        userWord += String(cellMap[`${r}_${c}`] || '').toUpperCase();
      }
      const ok = userWord === w.answer.toUpperCase();
      const card = document.createElement('div');
      card.className = 'edtech-item-card' + (isChecked ? (ok ? ' is-correct' : ' is-wrong') : '');
      card.innerHTML = `
        <div style="font-size:12.4px;">
          <strong style="color:#7C1F1E;">${w.num} ${w.dir === 'H' ? 'Horitzontal' : 'Vertical'} (${w.answer.length} lletres):</strong>
          ${escapeHtml(w.clue)}
        </div>
        ${isChecked ? `<div class="edtech-feedback-msg">${ok ? '✅ ' + escapeHtml(w.answer) : '❌ Solució: ' + escapeHtml(w.answer)}. ${escapeHtml(w.feedback || '')}</div>` : ''}
      `;
      card.addEventListener('click', () => {
        uiTemp.activeCwWordId = w.id;
        const firstInp = inputEls[`${w.row}_${w.col}`];
        if (firstInp) firstInp.focus();
      });
      container.appendChild(card);
    });
  }

  // ============================================================================
  // 10. SIMULADOR TOMÒGRAF SINCROTRÓ 3D + IA (XRAY-SCANNER — REVISTA 3)
  // ============================================================================
  function renderXrayScanner(container, act, isChecked) {
    const obj = state.answers[act.id] || {};
    state.answers[act.id] = obj;
    const steps = act.scanSteps || [];
    const curStep = steps[uiTemp.xrayIndex] || steps[0];

    const stage = document.createElement('div');
    stage.className = 'edtech-xray-stage';
    stage.innerHTML = `
      <div style="font-size:11px;font-weight:800;color:#7DD3FC;margin-bottom:4px;">LABORATORI DE TOMOGRAFIA SINCROTRÓ 3D + IA (HERCULÀ, 79 dC)</div>
      <svg class="edtech-sim-svg" viewBox="0 0 380 136">
        <rect x="18" y="102" width="94" height="10" rx="3" fill="#475569"/>
        <ellipse cx="65" cy="68" rx="40" ry="30" fill="#171717" stroke="#525252" stroke-width="2"/>
        <circle cx="65" cy="68" r="23" fill="none" stroke="#3F3F46" stroke-width="1.5" stroke-dasharray="6,2"/>
        <circle cx="65" cy="68" r="15" fill="none" stroke="#525252" stroke-width="1.4"/>
        <circle cx="65" cy="68" r="8" fill="#09090B" stroke="#71717A" stroke-width="1.2"/>
        <line id="xr-beam" x1="16" y1="${curStep.beamY}" x2="116" y2="${curStep.beamY}" stroke="#38BDF8" stroke-width="2.6" stroke-linecap="round"/>
        <text x="65" y="126" text-anchor="middle" fill="#94A3B8" font-size="8.2" font-weight="700">RODET CARBONITZAT</text>

        <rect x="136" y="10" width="230" height="104" rx="7" fill="#050D17" stroke="#38BDF8" stroke-width="1.8"/>
        <rect x="144" y="16" width="214" height="17" rx="3" fill="rgba(56,189,248,0.18)"/>
        <text id="xr-badge" x="251" y="27.5" text-anchor="middle" fill="#7DD3FC" font-size="8.2" font-weight="800">${escapeHtml(curStep.screenBadge)}</text>
        <g id="xr-ink-group" opacity="${curStep.inkOpacity}">
          <line x1="148" y1="44" x2="354" y2="44" stroke="rgba(125,211,252,0.22)" stroke-width="1"/>
          <line x1="148" y1="68" x2="354" y2="68" stroke="rgba(125,211,252,0.22)" stroke-width="1"/>
          <line x1="148" y1="92" x2="354" y2="92" stroke="rgba(125,211,252,0.22)" stroke-width="1"/>
          <text x="251" y="59" text-anchor="middle" fill="#E0F2FE" font-family="monospace" font-size="11.5" font-weight="800">ΦΙΛΟΔΗΜΟΣ · ΠΕΡΙ ΜΟΥΣΙΚΗΣ</text>
          <text x="251" y="81" text-anchor="middle" fill="#BAE6FD" font-family="monospace" font-size="11" font-weight="700">ΕΠΙΚΟΥΡΟΣ · ΠΕΡΙ ΦΥΣΕΩΣ</text>
          <text x="251" y="102" text-anchor="middle" fill="#38BDF8" font-family="monospace" font-size="9.5" font-weight="700">ΗΡΑΚΛΕΙΟΝ · 79 dC · VIL·LA DELS PAPIRS</text>
        </g>
        <text x="251" y="126" text-anchor="middle" fill="#7DD3FC" font-size="8.2" font-weight="700">DESENROTLLAT VIRTUAL 3D</text>
      </svg>
      <div class="edtech-sundial-readout" style="border:1px solid rgba(56,189,248,0.45);">
        <span id="xr-label">${escapeHtml(curStep.label)}</span>
        <span id="xr-desc" style="font-size:10.8px;color:#7DD3FC;text-align:right;">${escapeHtml(curStep.sub)}</span>
      </div>
      <input type="range" id="xr-slider" min="0" max="${steps.length - 1}" value="${uiTemp.xrayIndex}" style="width:100%;accent-color:#38BDF8;cursor:pointer;">
      <div class="edtech-sundial-btns" id="xr-btns"></div>
    `;

    const btnsRow = stage.querySelector('#xr-btns');
    const slider = stage.querySelector('#xr-slider');
    const updateScanner = (idx) => {
      uiTemp.xrayIndex = Number(idx);
      const st = steps[uiTemp.xrayIndex];
      const beam = stage.querySelector('#xr-beam');
      const grp = stage.querySelector('#xr-ink-group');
      const badge = stage.querySelector('#xr-badge');
      const lbl = stage.querySelector('#xr-label');
      const dsc = stage.querySelector('#xr-desc');
      if (beam) { beam.setAttribute('y1', st.beamY); beam.setAttribute('y2', st.beamY); }
      if (grp) grp.setAttribute('opacity', st.inkOpacity);
      if (badge) badge.textContent = st.screenBadge;
      if (lbl) lbl.textContent = st.label;
      if (dsc) dsc.textContent = st.sub;
      slider.value = String(uiTemp.xrayIndex);
      Array.from(btnsRow.children).forEach((b, bi) => b.classList.toggle('active-xray', bi === uiTemp.xrayIndex));
    };

    steps.forEach((s, si) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'edtech-xray-btn' + (si === uiTemp.xrayIndex ? ' active-xray' : '');
      b.textContent = s.shortBtn;
      b.addEventListener('click', () => { playSfx('click'); updateScanner(si); });
      btnsRow.appendChild(b);
    });
    slider.addEventListener('input', () => updateScanner(slider.value));
    container.appendChild(stage);

    act.items.forEach((it, idx) => {
      const given = obj[it.id] || '';
      const ok = isChecked && String(given) === String(it.correct);
      const card = document.createElement('div');
      card.className = 'edtech-item-card' + (isChecked ? (ok ? ' is-correct' : ' is-wrong') : '');

      if (it.mode === 'scanner') {
        const matchedStep = steps.find((s) => s.key === given);
        card.innerHTML = `
          <div class="edtech-item-q">${idx + 1}. ${escapeHtml(it.question)}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;color:${matchedStep ? '#2E4212' : '#7C6F63'};">
              ${matchedStep ? 'Calibrat: ' + escapeHtml(matchedStep.label) : 'Regula l\'escàner amunt i prem el botó →'}
            </span>
            <button type="button" class="edtech-trigger-cta" style="padding:5px 10px;">Fixar mode actual de l'escàner</button>
          </div>
          ${isChecked ? `<div class="edtech-feedback-msg">${ok ? '✅ Correcte!' : '❌ Calibratge correcte: ' + escapeHtml((steps.find((s) => s.key === it.correct) || {}).label || it.correct)}. ${escapeHtml(it.feedback || '')}</div>` : ''}
        `;
        card.querySelector('button').addEventListener('click', () => {
          obj[it.id] = steps[uiTemp.xrayIndex].key;
          saveState();
          playSfx('snap');
          renderDrawerContent(act, CONFIG.activities.indexOf(act));
        });
      } else {
        const btnsHtml = (it.options || []).map((o) => {
          const val = typeof o === 'object' ? o.value : o;
          const lbl = typeof o === 'object' ? o.label : o;
          return `<button type="button" class="edtech-cat-btn${given === val ? ' selected' : ''}" data-val="${escapeHtml(val)}">${escapeHtml(lbl)}</button>`;
        }).join('');
        card.innerHTML = `
          <div class="edtech-item-q">${idx + 1}. ${escapeHtml(it.question)}</div>
          <div class="edtech-classify-btns">${btnsHtml}</div>
          ${isChecked ? `<div class="edtech-feedback-msg">${ok ? '✅ Correcte!' : '❌ Correcte: ' + escapeHtml(it.correctLabel || it.correct)}. ${escapeHtml(it.feedback || '')}</div>` : ''}
        `;
        card.querySelectorAll('.edtech-cat-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            obj[it.id] = btn.dataset.val;
            saveState();
            playSfx('snap');
            renderDrawerContent(act, CONFIG.activities.indexOf(act));
          });
        });
      }
      container.appendChild(card);
    });
  }

  // ============================================================================
  // 11. SIMULADOR PLANISFERI PERICIAL ESTEL DE BETLEM (ASTROLABE-SIM — REVISTA 4)
  // ============================================================================
  function renderAstrolabeSim(container, act, isChecked) {
    const obj = state.answers[act.id] || {};
    state.answers[act.id] = obj;
    const steps = act.skySteps || [];
    const curStep = steps[uiTemp.astroIndex] || steps[0];

    const buildSkySvgContent = (key) => {
      if (key === '7ac') {
        return `
          <polyline points="85,38 118,52 145,42 162,62" fill="none" stroke="rgba(147,197,253,0.4)" stroke-width="1" stroke-dasharray="3,2"/>
          <text x="82" y="31" fill="#93C5FD" font-size="8.5" font-weight="700">♓ PEIXOS</text>
          <circle cx="190" cy="52" r="26" fill="rgba(253,230,138,0.14)" stroke="rgba(253,230,138,0.55)" stroke-dasharray="3,3"/>
          <circle cx="182" cy="50" r="9.5" fill="#FEF08A" stroke="#F59E0B" stroke-width="2"/>
          <circle cx="201" cy="54" r="7.5" fill="#FBBF24" stroke="#FFFBEB" stroke-width="1.5"/>
          <ellipse cx="201" cy="54" rx="14" ry="4" fill="none" stroke="#FEF9C3" stroke-width="1.5" transform="rotate(-15 201 54)"/>
          <text x="190" y="92" text-anchor="middle" fill="#FDE68A" font-size="9" font-weight="800">TRIPLE CONJUNCIÓ JÚPITER + SATURN (7 aC · KEPLER)</text>
        `;
      }
      if (key === '5ac') {
        return `
          <polyline points="265,36 292,48 312,34" fill="none" stroke="rgba(147,197,253,0.4)" stroke-width="1" stroke-dasharray="3,2"/>
          <text x="276" y="28" fill="#93C5FD" font-size="8.5" font-weight="700">♑ CAPRICORN</text>
          <path d="M 218 48 L 122 26 L 136 39 Z" fill="rgba(125,211,252,0.42)"/>
          <line x1="218" y1="48" x2="112" y2="29" stroke="#BAE6FD" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="220" cy="49" r="9" fill="#FFFBEB" stroke="#38BDF8" stroke-width="2.5"/>
          <text x="190" y="92" text-anchor="middle" fill="#BAE6FD" font-size="9" font-weight="800">COMETA / NOVA «KUAN-T'AN» VISIBLE 70 DIES (XINA, 5 aC)</text>
        `;
      }
      if (key === '4ac') {
        return `
          <circle cx="132" cy="50" r="19" fill="#991B1B" stroke="#FCA5A5" stroke-width="2"/>
          <path d="M 136 31 A 19 19 0 0 1 136 69 A 14 19 0 0 0 136 31 Z" fill="rgba(15,23,42,0.65)"/>
          <circle cx="248" cy="50" r="19" fill="#926227" stroke="#F5D78E" stroke-width="2.2"/>
          <text x="248" y="53" text-anchor="middle" fill="#FEF3C7" font-size="9" font-weight="900">4 aC</text>
          <text x="190" y="92" text-anchor="middle" fill="#FCA5A5" font-size="9" font-weight="800">ECLIPSI DE LLUNA + MORT D'HERODES A JERICÓ (4 aC)</text>
        `;
      }
      return `
        <rect x="86" y="24" width="208" height="48" rx="7" fill="rgba(15,38,58,0.82)" stroke="#F59E0B" stroke-width="1.8"/>
        <text x="190" y="45" text-anchor="middle" fill="#FDE68A" font-size="10.5" font-weight="900">⚠️ CÀLCUL DE DIONÍS L'EXIGU (525 dC)</text>
        <text x="190" y="61" text-anchor="middle" fill="#FFFDF8" font-size="8.8" font-weight="700">Fixa l'Any 1 dC amb un error històric de 4 a 7 anys</text>
        <text x="190" y="92" text-anchor="middle" fill="#F5D78E" font-size="9" font-weight="800">CONVENCIÓ TARDANA SOBRE EL REGNAT D'AUGUST</text>
      `;
    };

    const stage = document.createElement('div');
    stage.className = 'edtech-astro-stage';
    stage.innerHTML = `
      <div style="font-size:11px;font-weight:800;color:#F5D78E;margin-bottom:4px;">PLANISFERI PERICIAL: OPERACIÓ ESTEL DE BETLEM (7 aC – 1 dC)</div>
      <svg class="edtech-sim-svg" viewBox="0 0 380 136">
        <circle cx="48" cy="24" r="1.4" fill="#FFFBEB"/>
        <circle cx="155" cy="18" r="1.2" fill="#FFFBEB"/>
        <circle cx="318" cy="22" r="1.5" fill="#FFFBEB"/>
        <circle cx="348" cy="64" r="1.2" fill="#FFFBEB"/>
        <circle cx="32" cy="74" r="1.1" fill="#FFFBEB"/>
        <circle cx="190" cy="70" r="56" fill="none" stroke="rgba(216,164,78,0.28)" stroke-width="1.2" stroke-dasharray="3,4"/>
        <g id="astro-sky-layer">${buildSkySvgContent(curStep.key)}</g>
        <path d="M 0 118 Q 95 104 190 114 T 380 112 L 380 136 L 0 136 Z" fill="#0B1528" stroke="rgba(216,164,78,0.45)" stroke-width="1"/>
        <text x="190" y="128" text-anchor="middle" fill="#D8A44E" font-size="8" font-weight="700">HORITZÓ DE JUDEA · BETLEM / JERUSALEM</text>
      </svg>
      <div class="edtech-sundial-readout">
        <span id="ast-label">${escapeHtml(curStep.label)}</span>
        <span id="ast-desc" style="font-size:10.8px;color:#F5D78E;text-align:right;">${escapeHtml(curStep.sub)}</span>
      </div>
      <input type="range" id="ast-slider" min="0" max="${steps.length - 1}" value="${uiTemp.astroIndex}" style="width:100%;accent-color:#D8A44E;cursor:pointer;">
      <div class="edtech-sundial-btns" id="ast-btns"></div>
    `;

    const btnsRow = stage.querySelector('#ast-btns');
    const slider = stage.querySelector('#ast-slider');
    const updateAstro = (idx) => {
      uiTemp.astroIndex = Number(idx);
      const st = steps[uiTemp.astroIndex];
      const layer = stage.querySelector('#astro-sky-layer');
      const lbl = stage.querySelector('#ast-label');
      const dsc = stage.querySelector('#ast-desc');
      if (layer) layer.innerHTML = buildSkySvgContent(st.key);
      if (lbl) lbl.textContent = st.label;
      if (dsc) dsc.textContent = st.sub;
      slider.value = String(uiTemp.astroIndex);
      Array.from(btnsRow.children).forEach((b, bi) => b.classList.toggle('active-sun', bi === uiTemp.astroIndex));
    };

    steps.forEach((s, si) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'edtech-solar-btn' + (si === uiTemp.astroIndex ? ' active-sun' : '');
      b.textContent = s.shortBtn;
      b.addEventListener('click', () => { playSfx('click'); updateAstro(si); });
      btnsRow.appendChild(b);
    });
    slider.addEventListener('input', () => updateAstro(slider.value));
    container.appendChild(stage);

    act.items.forEach((it, idx) => {
      const given = obj[it.id] || '';
      const ok = isChecked && String(given) === String(it.correct);
      const card = document.createElement('div');
      card.className = 'edtech-item-card' + (isChecked ? (ok ? ' is-correct' : ' is-wrong') : '');

      if (it.mode === 'astro') {
        const matchedStep = steps.find((s) => s.key === given);
        card.innerHTML = `
          <div class="edtech-item-q">${idx + 1}. ${escapeHtml(it.question)}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;color:${matchedStep ? '#2E4212' : '#7C6F63'};">
              ${matchedStep ? 'Fixat: ' + escapeHtml(matchedStep.label) : 'Gira el planisferi amunt i prem el botó →'}
            </span>
            <button type="button" class="edtech-trigger-cta" style="padding:5px 10px;">Fixar efemèride del planisferi</button>
          </div>
          ${isChecked ? `<div class="edtech-feedback-msg">${ok ? '✅ Correcte!' : '❌ Resposta correcta: ' + escapeHtml((steps.find((s) => s.key === it.correct) || {}).label || it.correct)}. ${escapeHtml(it.feedback || '')}</div>` : ''}
        `;
        card.querySelector('button').addEventListener('click', () => {
          obj[it.id] = steps[uiTemp.astroIndex].key;
          saveState();
          playSfx('snap');
          renderDrawerContent(act, CONFIG.activities.indexOf(act));
        });
      } else {
        const btnsHtml = (it.options || []).map((o) => {
          const val = typeof o === 'object' ? o.value : o;
          const lbl = typeof o === 'object' ? o.label : o;
          return `<button type="button" class="edtech-cat-btn${given === val ? ' selected' : ''}" data-val="${escapeHtml(val)}">${escapeHtml(lbl)}</button>`;
        }).join('');
        card.innerHTML = `
          <div class="edtech-item-q">${idx + 1}. ${escapeHtml(it.question)}</div>
          <div class="edtech-classify-btns">${btnsHtml}</div>
          ${isChecked ? `<div class="edtech-feedback-msg">${ok ? '✅ Correcte!' : '❌ Correcte: ' + escapeHtml(it.correctLabel || it.correct)}. ${escapeHtml(it.feedback || '')}</div>` : ''}
        `;
        card.querySelectorAll('.edtech-cat-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            obj[it.id] = btn.dataset.val;
            saveState();
            playSfx('snap');
            renderDrawerContent(act, CONFIG.activities.indexOf(act));
          });
        });
      }
      container.appendChild(card);
    });
  }

  // ============================================================================
  // MECÀNIQUES AUXILIARS / COMPLEMENTÀRIES
  // ============================================================================
  function renderQuizItems(container, act, isChecked) {
    const obj = state.answers[act.id] || {};
    state.answers[act.id] = obj;

    act.items.forEach((it, idx) => {
      const given = obj[it.id];
      const ok = isChecked && given !== undefined && String(given) === String(it.correct);
      const card = document.createElement('div');
      card.className = 'edtech-item-card' + (isChecked ? (ok ? ' is-correct' : ' is-wrong') : '');

      const optsHtml = it.options.map((optText, oIdx) => {
        const checked = given !== undefined && String(given) === String(oIdx) ? 'checked' : '';
        return `
          <label class="edtech-opt-label">
            <input type="radio" name="q_${act.id}_${it.id}" value="${oIdx}" ${checked}>
            <span>${escapeHtml(optText)}</span>
          </label>
        `;
      }).join('');

      const fbHtml = isChecked
        ? `<div class="edtech-feedback-msg">${ok ? '✅ Correcte!' : '❌ Incorrecte.'} ${escapeHtml(it.feedback || '')}</div>`
        : '';

      card.innerHTML = `
        <div class="edtech-item-q">${idx + 1}. ${escapeHtml(it.question)}</div>
        <div class="edtech-options-list">${optsHtml}</div>
        ${fbHtml}
      `;

      card.querySelectorAll('input[type="radio"]').forEach((r) => {
        r.addEventListener('change', () => {
          obj[it.id] = Number(r.value);
          saveState();
          playSfx('snap');
        });
      });

      container.appendChild(card);
    });
  }

  function renderSelectItems(container, act, isChecked) {
    const obj = state.answers[act.id] || {};
    state.answers[act.id] = obj;
    const sharedOptions = act.options || [];

    act.items.forEach((it, idx) => {
      const given = obj[it.id] || '';
      const ok = isChecked && String(given) === String(it.correct);
      const itemOpts = it.options || sharedOptions;

      const card = document.createElement('div');
      card.className = 'edtech-item-card' + (isChecked ? (ok ? ' is-correct' : ' is-wrong') : '');

      const optTags = ['<option value="">-- Tria una resposta --</option>']
        .concat(itemOpts.map((o) => {
          const val = typeof o === 'object' ? o.value : o;
          const lbl = typeof o === 'object' ? o.label : o;
          const sel = String(given) === String(val) ? 'selected' : '';
          return `<option value="${escapeHtml(val)}" ${sel}>${escapeHtml(lbl)}</option>`;
        })).join('');

      const fbHtml = isChecked
        ? `<div class="edtech-feedback-msg">${ok ? '✅ Correcte!' : `❌ Resposta correcta: ${escapeHtml(it.correctLabel || it.correct)}.`} ${escapeHtml(it.feedback || '')}</div>`
        : '';

      card.innerHTML = `
        <div class="edtech-item-q">${idx + 1}. ${escapeHtml(it.question)}</div>
        <select class="edtech-select">${optTags}</select>
        ${fbHtml}
      `;

      const selEl = card.querySelector('select');
      selEl.addEventListener('change', () => {
        obj[it.id] = selEl.value;
        saveState();
        playSfx('snap');
      });

      container.appendChild(card);
    });
  }

  function renderClassifyItems(container, act, isChecked) {
    const obj = state.answers[act.id] || {};
    state.answers[act.id] = obj;
    const categories = act.categories || [];

    act.items.forEach((it, idx) => {
      const given = obj[it.id] || '';
      const ok = isChecked && String(given) === String(it.correct);

      const card = document.createElement('div');
      card.className = 'edtech-item-card' + (isChecked ? (ok ? ' is-correct' : ' is-wrong') : '');

      const btnsHtml = categories.map((cat) => {
        const selectedCls = String(given) === String(cat) ? ' selected' : '';
        return `<button type="button" class="edtech-cat-btn${selectedCls}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`;
      }).join('');

      const fbHtml = isChecked
        ? `<div class="edtech-feedback-msg">${ok ? '✅ Correcte!' : `❌ Pertany a: ${escapeHtml(it.correct)}.`} ${escapeHtml(it.feedback || '')}</div>`
        : '';

      card.innerHTML = `
        <div class="edtech-item-q">${idx + 1}. ${escapeHtml(it.question)}</div>
        <div class="edtech-classify-btns">${btnsHtml}</div>
        ${fbHtml}
      `;

      const btns = card.querySelectorAll('.edtech-cat-btn');
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          obj[it.id] = btn.getAttribute('data-cat');
          btns.forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
          saveState();
          playSfx('snap');
        });
      });

      container.appendChild(card);
    });
  }

  async function handleCheckCurrentActivity() {
    if (!activeActId) return;
    const actIndex = CONFIG.activities.findIndex((a) => a.id === activeActId);
    const act = CONFIG.activities[actIndex];
    if (!act) return;

    if (act.type === 'sortable' || act.type === 'reactive-sortable') {
      const container = document.getElementById('edtech-sortable-container');
      if (container) {
        state.answers[act.id] = Array.from(container.querySelectorAll('.edtech-sort-item'))
          .map((el) => el.getAttribute('data-item-id'));
      }
    } else if (!isActivityAnswered(act)) {
      if (act.type === 'wordsearch' || act.type === 'crossword') {
        if (window.Swal) {
          const r = await window.Swal.fire({
            icon: 'question',
            title: 'Encara queden caselles o paraules',
            text: 'Vols comprovar ara tal com ho tens o continuar buscant?',
            showCancelButton: true,
            confirmButtonText: 'Comprovar igualment',
            cancelButtonText: 'Seguir resolent',
            confirmButtonColor: '#0F263A'
          });
          if (!r.isConfirmed) return;
        }
      } else {
        playSfx('err');
        if (window.Swal) {
          window.Swal.fire({
            icon: 'warning',
            title: 'Falten respostes',
            text: 'Completa tots els apartats d\'aquesta activitat abans de comprovar-la.',
            confirmButtonColor: '#0F263A'
          });
        }
        return;
      }
    }

    state.completed[act.id] = true;
    saveState();

    const g = gradeActivity(act);
    playSfx(g.correct === g.total ? 'ok' : 'snap');

    renderTriggers();
    updateTopProgress();
    renderDrawerContent(act, actIndex);
  }

  // ============================================================================
  // FINALITZAR, CORREGIR SOBRE 10 I ENVIAR AL GOOGLE SHEET / RESGUARD JSON
  // ============================================================================
  function setupSubmitButton() {
    const btn = document.getElementById('edtech-btn-submit');
    if (!btn) return;
    btn.addEventListener('click', handleGlobalSubmit);
  }

  async function handleGlobalSubmit() {
    const email = (state.email || '').trim().toLowerCase();
    const alumne = (state.alumne || '').trim();
    const grup = (state.grup || '').trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    const wrapEmail = document.getElementById('wrap-email');
    const wrapAlumne = document.getElementById('wrap-alumne');
    const wrapGrup = document.getElementById('wrap-grup');

    if (!emailOk || !alumne || !grup) {
      playSfx('err');
      if (!emailOk && wrapEmail) wrapEmail.classList.add('input-error');
      if (!alumne && wrapAlumne) wrapAlumne.classList.add('input-error');
      if (!grup && wrapGrup) wrapGrup.classList.add('input-error');
      if (window.Swal) {
        await window.Swal.fire({
          icon: 'info',
          title: 'Identificació obligatòria',
          html: 'El teu <b>Correu electrònic vàlid</b> (dada clau d\'identificació), el <b>Nom i Cognoms</b> i el <b>Grup</b> són obligatoris abans d\'enviar els resultats.<br><span style="font-size:12px;color:#475569;">Si ets dins Google Classroom del centre, prova el botó «Classroom» al costat del correu.</span>',
          confirmButtonColor: '#0F263A'
        });
      }
      const focusTarget = !emailOk
        ? document.getElementById('inp-email')
        : (!alumne ? document.getElementById('inp-alumne') : document.getElementById('inp-grup'));
      focusTarget && focusTarget.focus();
      return;
    }

    const pending = CONFIG.activities.filter((a) => !state.completed[a.id]);
    if (pending.length > 0 && window.Swal) {
      const choice = await window.Swal.fire({
        icon: 'question',
        title: `Tens ${pending.length} repte(s) pendent(s)`,
        html: `Has completat <b>${CONFIG.activities.length - pending.length}/${CONFIG.activities.length}</b> activitats. Vols anar al primer repte pendent o corregir i enviar ara?`,
        showCancelButton: true,
        confirmButtonText: 'Corregir i enviar ara',
        cancelButtonText: 'Anar al pendent',
        confirmButtonColor: '#0F263A',
        cancelButtonColor: '#9A631A'
      });
      if (!choice.isConfirmed) {
        const firstPending = pending[0];
        const slot = document.querySelector(`.edtech-trigger-slot[data-activity-id="${firstPending.id}"]`);
        if (slot) slot.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => openDrawer(firstPending.id), 250);
        return;
      }
    }

    globalGraded = true;
    state.globalGraded = true;
    CONFIG.activities.forEach((a) => { state.completed[a.id] = true; });
    saveState();

    renderTriggers();
    updateTopProgress();
    if (activeActId) {
      const idx = CONFIG.activities.findIndex((a) => a.id === activeActId);
      if (idx >= 0) renderDrawerContent(CONFIG.activities[idx], idx);
    }

    const report = computeGlobalReport();
    const payload = {
      tema: CONFIG.tema,
      email: email,
      alumne: alumne,
      grup: grup,
      nota: report.nota,
      encerts: report.encerts,
      detall: report.detall
    };

    if (report.nota >= 5) {
      playSfx('ok');
      if (window.confetti) {
        try { window.confetti({ particleCount: 95, spread: 72, origin: { y: 0.6 } }); } catch (_) {}
      }
    }

    const detailRows = CONFIG.activities.map((act, i) => {
      const r = gradeActivity(act);
      const color = r.correct === r.total ? '#2E4212' : (r.correct >= 2 ? '#7A4B0E' : '#991B1B');
      return `<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px dashed #E5DCCB;font-size:13px;">
        <span>${i + 1}. ${escapeHtml(act.shortTitle || act.title)}</span>
        <strong style="color:${color};">${r.correct}/${r.total}</strong>
      </div>`;
    }).join('');

    if (destiUrl) {
      if (window.Swal) {
        window.Swal.fire({
          title: 'Enviant resultats...',
          text: 'Connectant amb el Full de Càlcul del professorat.',
          allowOutsideClick: false,
          didOpen: () => window.Swal.showLoading()
        });
      }

      try {
        const resp = await fetch(destiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });
        if (!resp.ok) throw new Error('HTTP ' + resp.status);

        if (window.Swal) {
          await window.Swal.fire({
            icon: 'success',
            title: `Nota: ${report.nota.toFixed(2)} / 10 (${report.encerts})`,
            html: `
              <p style="font-size:13.5px;margin-bottom:10px;">
                <b>${escapeHtml(alumne)}</b> (<code>${escapeHtml(email)}</code> · ${escapeHtml(grup)}) — Resultats enviats correctament al professorat!
              </p>
              <div style="text-align:left;background:#FAF6EE;padding:8px 12px;border-radius:8px;border:1px solid #DFD2BA;margin-bottom:8px;">
                ${detailRows}
              </div>
              <p style="font-size:12px;color:#4A4035;">Ara pots obrir qualsevol activitat per consultar en detall cada encert i errada.</p>
            `,
            confirmButtonColor: '#0F263A'
          });
        }
      } catch (err) {
        downloadBackupJson(payload);
        if (window.Swal) {
          await window.Swal.fire({
            icon: 'warning',
            title: `Nota: ${report.nota.toFixed(2)} / 10 · Desat resguard local`,
            html: `
              <p style="font-size:13.5px;margin-bottom:10px;">
                No s'ha pogut completar l'enviament en línia (${escapeHtml(err.message || 'error de connexió')}), però s'ha descarregat el fitxer de resguard JSON identificat amb <code>${escapeHtml(email)}</code> per adjuntar-lo a Classroom/Moodle.
              </p>
              <div style="text-align:left;background:#FAF6EE;padding:8px 12px;border-radius:8px;border:1px solid #DFD2BA;">
                ${detailRows}
              </div>
            `,
            confirmButtonColor: '#0F263A'
          });
        }
      }
    } else {
      downloadBackupJson(payload);
      if (window.Swal) {
        await window.Swal.fire({
          icon: 'info',
          title: `Nota: ${report.nota.toFixed(2)} / 10 (${report.encerts})`,
          html: `
            <p style="font-size:13.5px;margin-bottom:10px;">
              Aquest enllaç no té un Google Sheet vinculat (<code>?desti=</code>). S'ha descarregat automàticament un <b>fitxer de resguard JSON</b> (<code>${escapeHtml(email)}</code>) perquè el puguis lliurar a Classroom o Moodle!
            </p>
            <div style="text-align:left;background:#FAF6EE;padding:8px 12px;border-radius:8px;border:1px solid #DFD2BA;">
              ${detailRows}
            </div>
          `,
          confirmButtonColor: '#0F263A'
        });
      }
    }
  }

  function sanitizeFilenamePart(str) {
    return String(str || 'alumne')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9_-]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 40) || 'sense_nom';
  }

  function downloadBackupJson(payload) {
    const safeEmail = sanitizeFilenamePart((payload.email || payload.alumne).replace('@', '_at_'));
    const safeTema = sanitizeFilenamePart(CONFIG.shortFileSlug || CONFIG.id);
    const filename = `Resguard_${safeEmail}_${safeTema}.json`;
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 150);
  }

  // ============================================================================
  // CONFIGURACIÓ DOCENT (VISIBILITAT INTEL·LIGENT I GENERADOR D'ENLLAÇOS)
  // ============================================================================
  function setupDocentConfig() {
    const btn = document.getElementById('btn-config-docent');
    if (!btn) return;
    const shouldShow = (!destiUrl) || (modeParam === 'docent');
    if (!shouldShow) {
      btn.hidden = true;
      btn.style.display = 'none';
      return;
    }
    btn.hidden = false;
    btn.style.display = 'inline-flex';
    btn.addEventListener('click', openDocentModal);
  }

  function getCleanBaseUrl() {
    if (window.location.origin && window.location.origin !== 'null') {
      return window.location.origin + window.location.pathname;
    }
    return window.location.href.split('?')[0].split('#')[0];
  }

  async function openDocentModal() {
    if (!window.Swal) return;
    const savedExec = localStorage.getItem(SHEET_URL_KEY) || '';
    const savedGclient = getActiveGclient();
    const baseUrl = getCleanBaseUrl();

    const buildStudentLink = (execUrl, presetGrup, gclientId) => {
      const trimmed = (execUrl || '').trim();
      if (!trimmed) return '';
      const q = new URLSearchParams();
      q.set('desti', trimmed);
      if ((presetGrup || '').trim()) q.set('grup', presetGrup.trim());
      if ((gclientId || '').trim()) q.set('gclient', gclientId.trim());
      return baseUrl + '?' + q.toString();
    };

    await window.Swal.fire({
      title: 'Configuració Docent (Google Sheet)',
      width: 630,
      html: `
        <div style="text-align:left;font-size:13px;line-height:1.42;color:#1A1612;">
          <p style="margin-bottom:6px;">
            Enganxa la URL <b>/exec</b> de l'Apps Script del teu Google Sheet únic (es desarà al navegador per a totes les revistes del mateix domini):
          </p>
          <input id="swal-exec-url" type="url" value="${escapeHtml(savedExec)}"
            placeholder="https://script.google.com/macros/s/.../exec"
            style="width:100%;padding:8px 10px;border:1.5px solid #1B3F5E;border-radius:6px;font-size:12.5px;margin-bottom:8px;box-sizing:border-box;">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
            <div>
              <label style="display:block;font-size:11.5px;font-weight:700;color:#0F263A;margin-bottom:3px;">Grup predefinit per a Classroom (opcional):</label>
              <input id="swal-preset-grup" type="text" value="${escapeHtml(urlGrup)}" placeholder="Ex: Grup A"
                style="width:100%;padding:6px 9px;border:1px solid #C58B3B;border-radius:6px;font-size:12px;box-sizing:border-box;">
            </div>
            <div>
              <label style="display:block;font-size:11.5px;font-weight:700;color:#0F263A;margin-bottom:3px;">Google Client ID OAuth (opcional):</label>
              <input id="swal-preset-gclient" type="text" value="${escapeHtml(savedGclient)}" placeholder="No cal en domini Google Workspace"
                style="width:100%;padding:6px 9px;border:1px solid #C58B3B;border-radius:6px;font-size:12px;box-sizing:border-box;">
            </div>
          </div>
          <p style="margin-bottom:4px;font-weight:700;color:#0F263A;">Enllaç generat per a l'alumnat (amb aquest botó ocult):</p>
          <textarea id="swal-student-link" readonly rows="3"
            style="width:100%;padding:7px 9px;background:#F6F1E5;border:1px solid #C58B3B;border-radius:6px;font-size:11.5px;font-family:monospace;box-sizing:border-box;margin-bottom:10px;">${escapeHtml(buildStudentLink(savedExec, urlGrup, savedGclient))}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="swal-btn-copy" style="flex:1;background:#0F263A;color:#fff;border:none;border-radius:6px;padding:8px 10px;font-weight:700;cursor:pointer;">
              Copiar enllaç per a Classroom / Moodle
            </button>
            <button type="button" id="swal-btn-test" style="flex:1;background:#4A5E28;color:#fff;border:none;border-radius:6px;padding:8px 10px;font-weight:700;cursor:pointer;">
              Enviar fila de prova al Sheet
            </button>
          </div>
          <div id="swal-docent-status" style="margin-top:8px;font-size:12px;font-weight:600;min-height:18px;"></div>
        </div>
      `,
      showConfirmButton: true,
      confirmButtonText: 'Tancar',
      confirmButtonColor: '#0F263A',
      didOpen: () => {
        const execInput = document.getElementById('swal-exec-url');
        const grupInput = document.getElementById('swal-preset-grup');
        const gclientInput = document.getElementById('swal-preset-gclient');
        const linkOut = document.getElementById('swal-student-link');
        const copyBtn = document.getElementById('swal-btn-copy');
        const testBtn = document.getElementById('swal-btn-test');
        const statusDiv = document.getElementById('swal-docent-status');

        const refreshLink = () => {
          const val = execInput.value.trim();
          const gcVal = gclientInput.value.trim();
          localStorage.setItem(SHEET_URL_KEY, val);
          if (gcVal) localStorage.setItem(GCLIENT_KEY, gcVal);
          else localStorage.removeItem(GCLIENT_KEY);
          linkOut.value = buildStudentLink(val, grupInput.value, gcVal);
        };

        execInput.addEventListener('input', refreshLink);
        grupInput.addEventListener('input', refreshLink);
        gclientInput.addEventListener('input', refreshLink);

        copyBtn.addEventListener('click', async () => {
          const val = execInput.value.trim();
          if (!val) {
            statusDiv.style.color = '#991B1B';
            statusDiv.textContent = 'Introdueix primer una URL /exec vàlida.';
            return;
          }
          refreshLink();
          const link = linkOut.value;
          try {
            await navigator.clipboard.writeText(link);
            statusDiv.style.color = '#2E4212';
            statusDiv.textContent = 'Enllaç copiat al porta-retalls!';
          } catch (_) {
            linkOut.select();
            document.execCommand('copy');
            statusDiv.style.color = '#2E4212';
            statusDiv.textContent = 'Enllaç seleccionat i copiat!';
          }
        });

        testBtn.addEventListener('click', async () => {
          const val = execInput.value.trim();
          if (!val) {
            statusDiv.style.color = '#991B1B';
            statusDiv.textContent = 'Cal enganxar la URL /exec abans d\'enviar la prova.';
            return;
          }
          refreshLink();
          statusDiv.style.color = '#0F263A';
          statusDiv.textContent = 'Enviant fila de prova...';
          try {
            const testPayload = {
              tema: CONFIG.tema,
              email: 'prova.docent@centre.cat',
              alumne: 'PROVA DOCENT',
              grup: grupInput.value.trim() || 'Verificació',
              nota: 10,
              encerts: `${getTotalItems()}/${getTotalItems()}`,
              detall: 'Fila de prova enviada des de Configuració Docent'
            };
            const res = await fetch(val, {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify(testPayload)
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            statusDiv.style.color = '#2E4212';
            statusDiv.textContent = 'Fila de prova rebuda correctament! Comprova la pestanya "Resultats" del teu Google Sheet.';
          } catch (err) {
            statusDiv.style.color = '#991B1B';
            statusDiv.textContent = 'Error en enviar la prova: ' + (err.message || 'comprova els permisos de l\'Apps Script');
          }
        });
      }
    });
  }

  // ============================================================================
  // LIGHTBOX D'IMATGES
  // ============================================================================
  function setupLightbox() {
    const lb = document.getElementById('edtech-lightbox');
    const lbImg = document.getElementById('edtech-lightbox-img');
    const lbCap = document.getElementById('edtech-lightbox-cap');
    const lbClose = document.getElementById('edtech-lightbox-close');
    if (!lb || !lbImg) return;

    document.querySelectorAll('.page:not(.cover-page) img:not(.header-logo-crm):not(.colophon-crm-logo):not(.colophon-cc-logo)').forEach((img) => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt || '';
        if (lbCap) lbCap.textContent = img.alt || '';
        lb.hidden = false;
      });
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });
  }

  function closeLightbox() {
    const lb = document.getElementById('edtech-lightbox');
    if (lb) lb.hidden = true;
  }

  function escapeHtml(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
  } else {
    initUI();
  }
})();

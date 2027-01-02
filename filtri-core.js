'use strict';
window.FILTRI = (function () {
  const PAGES = [
    { id: 'hub',    file: 'filtri-modulo3.html',          short: 'Indice · Mappa',      title: 'Modulo 3 · Filtri Attivi e Passivi' },
    { id: 'pre',    file: 'filtri-prerequisiti.html',     short: 'Prerequisiti (L.13)', title: 'Prerequisiti · Filtri passivi RC, CR, LR, RL e Passa-Banda' },
    { id: 'lc',     file: 'filtri-lc-rlc.html',           short: '3.1.1 LC e RLC',      title: 'UdA 3.1.1 · Risposta in frequenza dei circuiti LC e RLC' },
    { id: 'mfb',    file: 'filtri-reazione-multipla.html',short: '3.1.2 MFB 2° ord.',   title: 'UdA 3.1.2 / 3.1.2.1 · Filtri del 2° ordine a reazione multipla' },
    { id: 'vcvs',   file: 'filtri-vcvs.html',             short: '3.1.2.2 VCVS',        title: 'UdA 3.1.2.2 · Filtri VCVS (Sallen-Key) passa-basso e passa-alto' },
    { id: 'bp',     file: 'filtri-passa-banda.html',      short: '3.1.3 Passa-Banda',   title: 'UdA 3.1.3 · Filtri passa-banda selettivi' },
    { id: 'ho',     file: 'filtri-ordine-superiore.html', short: '3.1.4 Ord. superiore',title: 'UdA 3.1.4 · Filtri a risposta piatta di ordine superiore' },
    { id: 'approx', file: 'filtri-approssimazioni.html',  short: '3.1.5 Appross.',      title: 'UdA 3.1.5 · Approssimazioni Butterworth, Chebyshev, Bessel' }
  ];

  const STORE_KEY = 'diodilab_m3_done_v1';
  const getDone = () => { try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch { return {}; } };
  const setDone = (id, val) => { const d = getDone(); d[id] = !!val; try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch {} };

  // Poli normalizzati verificati (wc = 1 rad/s)
  const POLES_BUTT = {
    1: { reals: [-1.0], pairs: [] },
    2: { reals: [], pairs: [[-0.70711, 0.70711]] },
    3: { reals: [-1.0], pairs: [[-0.5, 0.86603]] },
    4: { reals: [], pairs: [[-0.92388, 0.38268], [-0.38268, 0.92388]] },
    5: { reals: [-1.0], pairs: [[-0.80902, 0.58779], [-0.30902, 0.95106]] },
    6: { reals: [], pairs: [[-0.96593, 0.25882], [-0.70711, 0.70711], [-0.25882, 0.96593]] }
  };

  // Chebyshev Tipo I (wc = 1 rad/s = bordo banda di ripple)
  const POLES_CHEB = {
    '0.5': {
      2: { reals: [], pairs: [[-0.71281, 1.00404]] },
      3: { reals: [-0.62646], pairs: [[-0.31323, 1.02193]] },
      4: { reals: [], pairs: [[-0.42334, 0.42095], [-0.17535, 1.01625]] },
      5: { reals: [-0.36232], pairs: [[-0.29312, 0.62518], [-0.11196, 1.01156]] },
      6: { reals: [], pairs: [[-0.28979, 0.27022], [-0.21214, 0.73824], [-0.07765, 1.00846]] }
    },
    '1': {
      2: { reals: [], pairs: [[-0.54887, 0.89513]] },
      3: { reals: [-0.49417], pairs: [[-0.24709, 0.96600]] },
      4: { reals: [], pairs: [[-0.33687, 0.40733], [-0.13954, 0.98338]] },
      5: { reals: [-0.28949], pairs: [[-0.23421, 0.61192], [-0.08946, 0.99011]] },
      6: { reals: [], pairs: [[-0.23206, 0.26618], [-0.16988, 0.72723], [-0.06218, 0.99341]] }
    },
    '2': {
      2: { reals: [], pairs: [[-0.40191, 0.81335]] },
      3: { reals: [-0.36891], pairs: [[-0.18446, 0.92308]] },
      4: { reals: [], pairs: [[-0.25322, 0.39680], [-0.10489, 0.95795]] },
      5: { reals: [-0.21831], pairs: [[-0.17662, 0.60163], [-0.06746, 0.97346]] },
      6: { reals: [], pairs: [[-0.17531, 0.26305], [-0.12833, 0.71866], [-0.04697, 0.98171]] }
    },
    '3': {
      2: { reals: [], pairs: [[-0.32245, 0.77716]] },
      3: { reals: [-0.29862], pairs: [[-0.14931, 0.90381]] },
      4: { reals: [], pairs: [[-0.20562, 0.39205], [-0.08517, 0.94648]] },
      5: { reals: [-0.17753], pairs: [[-0.14363, 0.59698], [-0.05486, 0.96593]] },
      6: { reals: [], pairs: [[-0.14267, 0.26163], [-0.10444, 0.71478], [-0.03823, 0.97641]] }
    }
  };

  // Bessel-Thomson normalizzati a -3 dB in wc = 1 rad/s (norm='mag')
  const POLES_BESSEL = {
    1: { reals: [-1.0], pairs: [] },
    2: { reals: [], pairs: [[-1.10160, 0.63601]] },
    3: { reals: [-1.32268], pairs: [[-1.04741, 0.99926]] },
    4: { reals: [], pairs: [[-1.37007, 0.41025], [-0.99521, 1.25711]] },
    5: { reals: [-1.50232], pairs: [[-1.38088, 0.71791], [-0.95768, 1.47112]] },
    6: { reals: [], pairs: [[-1.57149, 0.32090], [-1.38186, 0.97147], [-0.93066, 1.66186]] }
  };

  // Aritmetica complessa minimale
  const cMul = (a, b) => [a[0]*b[0] - a[1]*b[1], a[0]*b[1] + a[1]*b[0]];
  const cDiv = (a, b) => {
    const d = b[0]*b[0] + b[1]*b[1];
    return [(a[0]*b[0] + a[1]*b[1])/d, (a[1]*b[0] - a[0]*b[1])/d];
  };
  const cAbs = a => Math.hypot(a[0], a[1]);
  const cArgDeg = a => Math.atan2(a[1], a[0]) * 180 / Math.PI;
  const toDb = m => 20 * Math.log10(Math.max(m, 1e-9));

  const fmt = (v, d = 2) => Number(v).toLocaleString('it-IT', { maximumFractionDigits: d });
  function fmtOhm(r) {
    if (!Number.isFinite(r) || r <= 0) return '—';
    if (r >= 1e6) return fmt(r/1e6, 2) + ' MΩ';
    if (r >= 1e3) return fmt(r/1e3, 2) + ' kΩ';
    return fmt(r, 1) + ' Ω';
  }
  function fmtCap(c) {
    if (!Number.isFinite(c) || c <= 0) return '—';
    if (c >= 1e-6) return fmt(c*1e6, 2) + ' µF';
    if (c >= 1e-9) return fmt(c*1e9, 2) + ' nF';
    return fmt(c*1e12, 1) + ' pF';
  }
  function fmtFreq(f) {
    if (f >= 1e6) return fmt(f/1e6, 2) + ' MHz';
    if (f >= 1e3) return fmt(f/1e3, 2) + ' kHz';
    return fmt(f, 2) + ' Hz';
  }

  // Valutazione H(jw) da poli reali e coppie coniugate
  function evalAllPoleLP(poleObj, w, dcGain = 1) {
    let h = [dcGain, 0];
    for (const r of poleObj.reals) {
      const p = -r;
      h = cMul(h, cDiv([p, 0], [p, w]));
    }
    for (const [re, im] of poleObj.pairs) {
      const wn2 = re*re + im*im;
      const bw = -2 * re;
      h = cMul(h, cDiv([wn2, 0], [wn2 - w*w, bw * w]));
    }
    return h;
  }

  // Fase svolta (unwrap) e ritardo di gruppo tau_g(w) = -dphi/dw
  function evalSweepAllPole(poleObj, freqs, dcGain = 1) {
    const out = [];
    let prev = null, shift = 0;
    for (let i = 0; i < freqs.length; i++) {
      const w = freqs[i];
      const h = evalAllPoleLP(poleObj, w, dcGain);
      let ph = Math.atan2(h[1], h[0]);
      if (prev !== null) {
        while (ph - prev > Math.PI) ph -= 2*Math.PI;
        while (ph - prev < -Math.PI) ph += 2*Math.PI;
      }
      prev = ph;
      // Derivata numerica centrata della fase per tau_g
      const dw = Math.max(1e-4, w * 1e-3);
      const hp = evalAllPoleLP(poleObj, w + dw, dcGain);
      const hm = evalAllPoleLP(poleObj, Math.max(1e-6, w - dw), dcGain);
      let dph = Math.atan2(hp[1], hp[0]) - Math.atan2(hm[1], hm[0]);
      while (dph > Math.PI) dph -= 2*Math.PI;
      while (dph < -Math.PI) dph += 2*Math.PI;
      const tg = -dph / (w + dw - Math.max(1e-6, w - dw));
      out.push({ w, mag: cAbs(h), db: toDb(cAbs(h)), deg: ph * 180 / Math.PI, tg });
    }
    return out;
  }

  // Risposta al gradino unitario tramite RK4 in cascata di celle 1° e 2° ordine
  function stepResponseAllPole(poleObj, tEnd, nPts = 360, dcGain = 1) {
    const dt = tEnd / nPts;
    const nR = poleObj.reals.length;
    const nP = poleObj.pairs.length;
    const nS = nR + 2*nP;
    const y = new Array(nS).fill(0);
    const deriv = st => {
      const d = new Array(nS);
      let inp = 1.0, idx = 0;
      for (let i = 0; i < nR; i++) {
        const p = -poleObj.reals[i];
        d[idx] = p * (inp - st[idx]);
        inp = st[idx]; idx++;
      }
      for (let i = 0; i < nP; i++) {
        const [re, im] = poleObj.pairs[i];
        const wn2 = re*re + im*im, bw = -2*re;
        const y1 = st[idx], y2 = st[idx+1];
        d[idx] = y2;
        d[idx+1] = wn2 * (inp - y1) - bw * y2;
        inp = y1; idx += 2;
      }
      return d;
    };
    const res = [{ t: 0, y: 0 }];
    for (let k = 1; k <= nPts; k++) {
      const k1 = deriv(y);
      const k2 = deriv(y.map((v,i)=>v + 0.5*dt*k1[i]));
      const k3 = deriv(y.map((v,i)=>v + 0.5*dt*k2[i]));
      const k4 = deriv(y.map((v,i)=>v + dt*k3[i]));
      for (let i = 0; i < nS; i++) y[i] += (dt/6)*(k1[i]+2*k2[i]+2*k3[i]+k4[i]);
      const outIdx = nR + 2*nP - (nP > 0 ? 2 : 1);
      res.push({ t: k*dt, y: dcGain * y[outIdx] });
    }
    return res;
  }

  // Grafico SVG cartesiano/semilog generico
  function svgLinePlot(svgEl, cfg) {
    const {
      w = 640, h = 240, xMin, xMax, yMin, yMax,
      logX = false, xLabel = '', yLabel = '', xTicks = [], yTicks = [],
      series = [], hLines = [], vLines = [], fmtX = v => fmt(v, 2), fmtY = v => fmt(v, 1)
    } = cfg;
    const L = 54, R = w - 18, T = 16, B = h - 36, W = R - L, H = B - T;
    const mapX = x => L + W * (logX ? (Math.log10(x) - Math.log10(xMin)) / (Math.log10(xMax) - Math.log10(xMin)) : (x - xMin) / (xMax - xMin));
    const mapY = y => T + H * (yMax - y) / (yMax - yMin);
    const clipId = 'cl_' + Math.random().toString(36).slice(2, 8);
    let s = `<defs><clipPath id="${clipId}"><rect x="${L}" y="${T}" width="${W}" height="${H}"/></clipPath></defs>`;
    s += `<rect x="${L}" y="${T}" width="${W}" height="${H}" fill="#fff" stroke="#cad7e0"/>`;
    for (const yv of yTicks) {
      const py = mapY(yv);
      s += `<line x1="${L}" y1="${py}" x2="${R}" y2="${py}" stroke="${yv===0?'#8fa3b0':'#e5edf2'}" stroke-width="${yv===0?1.2:1}"/>`;
      s += `<text x="${L-7}" y="${py+4}" text-anchor="end" font-size="11" fill="#526878">${fmtY(yv)}</text>`;
    }
    for (const xv of xTicks) {
      const px = mapX(xv);
      s += `<line x1="${px}" y1="${T}" x2="${px}" y2="${B}" stroke="#e5edf2"/>`;
      s += `<text x="${px}" y="${B+15}" text-anchor="middle" font-size="10.5" fill="#526878">${fmtX(xv)}</text>`;
    }
    s += `<g clip-path="url(#${clipId})">`;
    for (const hl of hLines) {
      const py = mapY(hl.y);
      s += `<line x1="${L}" y1="${py}" x2="${R}" y2="${py}" stroke="${hl.color||'#999'}" stroke-dasharray="${hl.dash||'4 3'}" stroke-width="1.2"/>`;
      if (hl.label) s += `<text x="${R-4}" y="${Math.max(T+12, py-4)}" text-anchor="end" font-size="10.5" fill="${hl.color||'#555'}">${hl.label}</text>`;
    }
    for (const vl of vLines) {
      const px = mapX(vl.x);
      s += `<line x1="${px}" y1="${T}" x2="${px}" y2="${B}" stroke="${vl.color||'#999'}" stroke-dasharray="${vl.dash||'4 3'}" stroke-width="1.2"/>`;
      if (vl.label) s += `<text x="${Math.min(R-4,px+4)}" y="${T+12}" font-size="10.5" fill="${vl.color||'#555'}">${vl.label}</text>`;
    }
    for (const ser of series) {
      let d = '';
      for (let i = 0; i < ser.pts.length; i++) {
        const [xv, yv] = ser.pts[i];
        if (!Number.isFinite(xv) || !Number.isFinite(yv)) continue;
        d += (d ? 'L' : 'M') + mapX(xv).toFixed(2) + ' ' + mapY(yv).toFixed(2) + ' ';
      }
      s += `<path d="${d}" fill="none" stroke="${ser.color}" stroke-width="${ser.width||2.4}" ${ser.dash?`stroke-dasharray="${ser.dash}"`:''} stroke-linejoin="round"/>`;
    }
    s += `</g>`;
    s += `<text x="${L-7}" y="${T-4}" text-anchor="end" font-size="10.5" fill="#526878">${yLabel}</text>`;
    s += `<text x="${(L+R)/2}" y="${h-5}" text-anchor="middle" font-size="11.5" fill="#526878">${xLabel}</text>`;
    svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svgEl.innerHTML = s;
  }

  // Piano complesso s (poli e zeri)
  function svgSPlane(svgEl, sets, maxR = 1.8) {
    const w = 310, h = 260, cx = 230, cy = 130, sc = 100 / maxR;
    const X = re => cx + re * sc;
    const Y = im => cy - im * sc;
    let s = `<rect x="0" y="0" width="${w}" height="${h}" fill="#fbfdfe"/>`;
    s += `<rect x="0" y="0" width="${cx}" height="${h}" fill="#f1f7fb"/>`;
    // Semicirconferenza unitaria di riferimento
    s += `<path d="M ${X(0)} ${Y(1)} A ${sc} ${sc} 0 0 0 ${X(0)} ${Y(-1)}" fill="none" stroke="#b8ccd8" stroke-dasharray="4 3"/>`;
    s += `<line x1="10" y1="${cy}" x2="${w-10}" y2="${cy}" stroke="#7f95a3" stroke-width="1.3"/>`;
    s += `<line x1="${cx}" y1="10" x2="${cx}" y2="${h-10}" stroke="#7f95a3" stroke-width="1.3"/>`;
    s += `<text x="${w-12}" y="${cy-6}" text-anchor="end" font-size="11" fill="#526878">Re (σ)</text>`;
    s += `<text x="${cx+6}" y="20" font-size="11" fill="#526878">Im (jω)</text>`;
    s += `<text x="${X(-1)}" y="${cy+14}" text-anchor="middle" font-size="10" fill="#708594">−1</text>`;
    s += `<text x="${cx+6}" y="${Y(1)+3}" font-size="10" fill="#708594">+j</text>`;
    s += `<text x="${cx+6}" y="${Y(-1)+3}" font-size="10" fill="#708594">−j</text>`;
    for (const st of sets) {
      for (const z of (st.zeros || [])) {
        s += `<circle cx="${X(z[0])}" cy="${Y(z[1])}" r="4.5" fill="#fff" stroke="${st.color}" stroke-width="2"/>`;
      }
      const drawX = (re, im) => {
        const px = X(re), py = Y(im);
        s += `<path d="M${px-4.5} ${py-4.5}L${px+4.5} ${py+4.5}M${px-4.5} ${py+4.5}L${px+4.5} ${py-4.5}" stroke="${st.color}" stroke-width="2.2" stroke-linecap="round"/>`;
      };
      for (const r of (st.reals || [])) drawX(r, 0);
      for (const [re, im] of (st.pairs || [])) { drawX(re, im); drawX(re, -im); }
    }
    svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svgEl.innerHTML = s;
  }

  function logTicks(min, max) {
    const t = [];
    for (let p = Math.floor(Math.log10(min)); p <= Math.ceil(Math.log10(max)); p++) {
      const v = Math.pow(10, p);
      if (v >= min*0.99 && v <= max*1.01) t.push(v);
    }
    return t;
  }

  // Barra header, navigazione inter-pagina e pulsante completamento UdA
  function mountChrome(pageId) {
    const meta = PAGES.find(p => p.id === pageId) || PAGES[0];
    const idx = PAGES.findIndex(p => p.id === pageId);
    const doneMap = getDone();
    const header = document.getElementById('f-header');
    if (header) {
      header.innerHTML = `
        <div class="f-top"><div class="f-top-row">
          <div><small>DIODI-LAB · Modulo 3 · FILTRI · 5ª ITIS Elettronica</small><h1>${meta.title}</h1></div>
          <div class="f-top-actions no-print">
            ${pageId !== 'hub' ? `<button id="toggleDoneBtn" class="done-btn ${doneMap[pageId]?'is-done':''}">${doneMap[pageId]?'✓ UdA completata':'Segna come completata'}</button>` : ''}
            <button onclick="window.print()">Stampa / PDF</button>
            <a href="diagrammi-di-bode-collaudo.html" title="Apri simulatore Diagrammi di Bode">Bode ↗</a>
          </div>
        </div></div>
        <nav class="f-nav no-print" aria-label="Navigazione Modulo 3 Filtri"><div class="f-nav-inner">
          ${PAGES.map(p => `<a href="${p.file}" class="${p.id===pageId?'active':''} ${doneMap[p.id]?'done':''}">${p.short}</a>`).join('')}
        </div></nav>`;
      const btn = document.getElementById('toggleDoneBtn');
      if (btn) btn.onclick = () => {
        const next = !getDone()[pageId];
        setDone(pageId, next);
        btn.classList.toggle('is-done', next);
        btn.textContent = next ? '✓ UdA completata' : 'Segna come completata';
        mountChrome(pageId);
      };
    }
    const pager = document.getElementById('f-pager');
    if (pager) {
      const prev = idx > 0 ? PAGES[idx - 1] : null;
      const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;
      pager.innerHTML = `
        ${prev ? `<a href="${prev.file}">← ${prev.short}</a>` : `<a href="buffer-reazione-negativa.html">← Buffer (Prerequisito Op-Amp)</a>`}
        <a href="filtri-modulo3.html">Mappa del Modulo 3</a>
        ${next ? `<a href="${next.file}">${next.short} →</a>` : `<a href="filtri-modulo3.html">Riepilogo e Verifica →</a>`}`;
    }
  }

  return {
    PAGES, getDone, setDone, mountChrome,
    POLES_BUTT, POLES_CHEB, POLES_BESSEL,
    cMul, cDiv, cAbs, cArgDeg, toDb,
    fmt, fmtOhm, fmtCap, fmtFreq,
    evalAllPoleLP, evalSweepAllPole, stepResponseAllPole,
    svgLinePlot, svgSPlane, logTicks
  };
})();

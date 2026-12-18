// 미니게임 공통 도우미
const MG = {
  // 얼굴 있는 돌 SVG 내용 (p: 1 흑, 2 백 / mood: '', 'happy', 'sad', 'think')
  face(p, mood) {
    const body = p === 1
      ? '<circle cx="20" cy="20" r="18" fill="#3d3646"/>'
      : '<circle cx="20" cy="20" r="17" fill="#fffaf3" stroke="#e6d3c4" stroke-width="2"/>';
    const e = p === 1 ? '#fff' : '#4a2f3a';
    let eyes, mouth;
    if (mood === 'happy') {
      eyes = `<path d="M11.5 21q2.5-4 5 0M23.5 21q2.5-4 5 0" stroke="${e}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M16 25q4 5 8 0z" fill="${e}"/>`;
    } else if (mood === 'sad') {
      eyes = `<circle cx="14" cy="20" r="2.4" fill="${e}"/><circle cx="26" cy="20" r="2.4" fill="${e}"/><path d="M11 16l5 1.5M29 16l-5 1.5" stroke="${e}" stroke-width="1.6" stroke-linecap="round"/>`;
      mouth = `<path d="M17 27.5q3-3 6 0" stroke="${e}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    } else if (mood === 'think') {
      eyes = `<path d="M11.5 20h5M23.5 20h5" stroke="${e}" stroke-width="2" stroke-linecap="round"/>`;
      mouth = `<circle cx="21" cy="26" r="1.6" fill="${e}"/>`;
    } else {
      eyes = `<circle cx="14" cy="20" r="2.6" fill="${e}"/><circle cx="26" cy="20" r="2.6" fill="${e}"/>`;
      mouth = `<path d="M17 25q3 3 6 0" stroke="${e}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    }
    return body + eyes + '<circle cx="9.5" cy="26" r="3" fill="#ff8fab" opacity=".7"/><circle cx="30.5" cy="26" r="3" fill="#ff8fab" opacity=".7"/>' + mouth;
  },
  faceSVG(p, mood) { return `<svg viewBox="0 0 40 40" aria-hidden="true">${MG.face(p, mood)}</svg>`; },

  // 이 브라우저에만 저장되는 기록
  load(key, def) {
    try { const v = JSON.parse(localStorage.getItem('mg-' + key)); return v == null ? def : v; } catch (e) { return def; }
  },
  save(key, val) { try { localStorage.setItem('mg-' + key, JSON.stringify(val)); } catch (e) {} },

  // 대전 게임 전적: level 1~3, result 'w' | 'l' | 'd'
  record(game, level, result) {
    const s = MG.load(game + '-stats', {});
    const r = s[level] || { w: 0, l: 0, d: 0 };
    r[result]++; s[level] = r;
    MG.save(game + '-stats', s);
  },

  // 시작 창의 버튼 묶음 (aria-pressed 토글)
  seg(el) {
    el.addEventListener('click', e => {
      const b = e.target.closest('.opt'); if (!b) return;
      el.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', x === b));
    });
    return {
      get: () => +el.querySelector('[aria-pressed=true]').dataset.v,
      set: v => el.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', x.dataset.v == v))
    };
  }
};

// 웹앱 오프라인 저장 등록 (실제 주소(https)에서만 동작)
(function(){
  try {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
    const me = document.currentScript && document.currentScript.src;
    if (!me) return;
    const sw = new URL('../sw.js', me);
    if (sw.origin !== location.origin) return;
    window.addEventListener('load', () => { navigator.serviceWorker.register(sw.href).catch(() => {}); });
  } catch (e) {}
})();

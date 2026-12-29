(function () {
  var S = window.SITE;
  var RED = '#8B3DFF';
  var FOLDER = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4l2 2.5h9A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"></path></svg>';
  var CLOSE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>';

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
  function videoCount(c) { var n = c.clips.filter(function (k) { return k.preview; }).length; return n + (n === 1 ? ' vídeo' : ' vídeos'); }

  // ---------- Prévia ao passar o mouse ----------
  function hoverPreview(card, media, src) {
    if (!src) return;
    var v = null;
    card.addEventListener('mouseenter', function () {
      v = document.createElement('video');
      v.src = src; v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      v.style.cssText = 'position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; z-index: 1';
      media.appendChild(v);
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
    card.addEventListener('mouseleave', function () { if (v) { v.pause(); v.remove(); v = null; } });
  }

  // ---------- Cartões de clientes ----------
  var grid = document.getElementById('clients-grid');
  S.clients.forEach(function (c, i) {
    if (c.card === false) return;
    var first = c.clips[0] || {};
    var a = el(
      '<a href="#clientes" class="c-card" style="position: relative; z-index: 41; display: block; text-decoration: none; color: #E6E6E6; border-radius: 18px; background: #121212; border: 1px solid #222222; overflow: hidden; isolation: isolate; -webkit-mask-image: -webkit-radial-gradient(white, black); backface-visibility: hidden">' +
        '<div style="position: relative; aspect-ratio: 4 / 5; background: #1A1A1A; overflow: hidden">' +
          (first.preview ? '<video src="' + esc(first.preview) + '" poster="' + esc(first.poster) + '" autoplay muted loop playsinline style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block"></video>' : '') +
          '<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 55%; background: linear-gradient(to top, rgba(5,5,5,0.92), rgba(5,5,5,0))"></div>' +
          '<span style="position: absolute; left: 14px; top: 14px; font-size: 10px; font-weight: 600; letter-spacing: 1px; padding: 5px 9px; border-radius: 6px; background: ' + RED + '; color: #FFFFFF; text-transform: uppercase">' + esc(c.segment) + '</span>' +
          '<div style="position: absolute; left: 18px; right: 18px; bottom: 16px">' +
            '<div style="font-family: Archivo, sans-serif; font-weight: 900; font-stretch: 120%; font-size: 30px; line-height: 1; text-transform: uppercase; color: #F5F5F5">' + esc(c.name) + '</div>' +
            '<div style="font-size: 12px; color: #A6A6A6; margin-top: 6px">' + esc(videoCount(c)) + '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 16px 18px">' +
          '<span style="font-size: 13px; color: #A6A6A6">' + esc(c.tagline) + '</span>' +
        '</div>' +
      '</a>'
    );
    a.addEventListener('click', function (e) { e.preventDefault(); openClient(i, 0); });
    var v = a.querySelector('video'); if (v) { v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    grid.appendChild(a);
  });

  // ---------- Fileiras (Reels e Outros formatos) ----------
  function folderBadge(item) {
    if (item.ci === undefined) return '';
    var n = S.clients[item.ci].clips.length;
    if (n < 2) return '';
    return '<span style="position: absolute; z-index: 2; right: 10px; top: 10px; display: flex; align-items: center; gap: 5px; font-size: 10px; font-weight: 600; padding: 4px 8px; border-radius: 6px; background: rgba(5,5,5,0.8); color: #F5F5F5">' + FOLDER + n + ' vídeos</span>';
  }
  function openItem(item) {
    if (item.ci !== undefined) openClient(item.ci, item.cl || 0);
    else if (item.full) openVideo(item);
  }

  var reelsRow = document.getElementById('reels-row');
  S.reels.forEach(function (r) {
    var a = el(
      '<a href="#reels" class="v-card" style="position: relative; z-index: 41; flex: 0 0 200px; text-decoration: none; color: #E6E6E6">' +
        '<div class="v-media" style="position: relative; aspect-ratio: 9 / 16; border-radius: 10px; background: #1A1A1A; overflow: hidden; isolation: isolate; -webkit-mask-image: -webkit-radial-gradient(white, black); backface-visibility: hidden">' +
          (r.poster ? '<img src="' + esc(r.poster) + '" alt="' + esc(r.client) + '" loading="lazy" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block">' : '') +
          '<span style="position: absolute; z-index: 2; left: 10px; top: 10px; font-size: 10px; font-weight: 600; letter-spacing: 1px; padding: 4px 8px; border-radius: 6px; background: ' + RED + '; color: #FFFFFF">' + esc(r.kind) + '</span>' +
          folderBadge(r) +
        '</div>' +
        '<div style="font-size: 14px; font-weight: 600; margin-top: 10px">' + esc(r.client) + '</div>' +
      '</a>'
    );
    a.addEventListener('click', function (e) { e.preventDefault(); openItem(r); });
    if (r.preview) a.setAttribute('data-preview', r.preview);
    reelsRow.appendChild(a);
  });

  var longsRow = document.getElementById('longs-row');
  S.longs.forEach(function (v) {
    var a = el(
      '<a href="#videos" class="v-card" style="position: relative; z-index: 41; flex: 0 0 380px; text-decoration: none; color: #E6E6E6">' +
        '<div class="v-media" style="position: relative; aspect-ratio: 16 / 9; border-radius: 10px; background: #1A1A1A; overflow: hidden; isolation: isolate; -webkit-mask-image: -webkit-radial-gradient(white, black); backface-visibility: hidden">' +
          (v.poster ? '<img src="' + esc(v.poster) + '" alt="' + esc(v.client) + '" loading="lazy" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block">' : '') +
          folderBadge(v) +
        '</div>' +
        '<div style="display: flex; justify-content: space-between; gap: 8px; margin-top: 10px">' +
          '<span style="font-size: 14px; font-weight: 600">' + esc(v.client) + '</span>' +
          '<span style="font-size: 12px; color: #A6A6A6">' + esc(v.kind) + '</span>' +
        '</div>' +
      '</a>'
    );
    a.addEventListener('click', function (e) { e.preventDefault(); openItem(v); });
    if (v.preview) a.setAttribute('data-preview', v.preview);
    longsRow.appendChild(a);
  });

  // ---------- Pasta do cliente ----------
  var cmBox = document.getElementById('client-modal');
  var lastFocus = null;
  function closeClient() {
    cmBox.innerHTML = '';
    if (!gBox || !gBox.innerHTML) document.body.classList.remove('modal-open');
    if (lastFocus) lastFocus.focus();
  }
  function openClient(ci, clipIndex) {
    lastFocus = document.activeElement;
    var c = S.clients[ci];
    var clip = c.clips[clipIndex] || {};
    var wide = clip.ratio === '16 / 9';
    var ratio = clip.ratio || '9 / 16';
    var flex = wide ? '999 1 560px' : '0 1 380px';
    var services = (c.services || []).map(function (sv) {
      return '<span style="font-size: 12px; font-weight: 500; padding: 8px 14px; border-radius: 999px; border: 1px solid #3A3A3A; color: #E6E6E6">' + esc(sv) + '</span>';
    }).join('');
    var thumbs = '';
    if (c.clips.length > 1) {
      thumbs =
        '<p style="margin: 64px 0 16px; display: flex; align-items: center; gap: 10px; font-family: Archivo, sans-serif; font-weight: 800; font-size: 20px; color: #F5F5F5">' + FOLDER.replace(/12/g, '20') + 'Mais vídeos de ' + esc(c.name) + ' <span style="font-family: Montserrat, sans-serif; font-weight: 500; font-size: 13px; color: #8A8A8A">' + c.clips.length + ' vídeos</span></p>' +
        '<div style="display: flex; gap: 14px; overflow-x: auto; padding: 8px 6px 12px">' +
        c.clips.map(function (k, j) {
          var on = j === clipIndex;
          var kr = k.ratio || '9 / 16';
          var w = kr === '16 / 9' ? '267px' : '150px';
          return '<button type="button" data-pick="' + j + '" style="flex: 0 0 ' + w + '; padding: 0; background: none; border: 0; cursor: pointer; text-align: left; color: #E6E6E6; font: 500 13px Montserrat, sans-serif">' +
            '<span style="position: relative; display: block; aspect-ratio: ' + kr + '; border-radius: 10px; overflow: hidden; background: #1A1A1A; outline: 2px solid ' + (on ? RED : 'transparent') + '; outline-offset: 2px">' +
              (k.poster ? '<img src="' + esc(k.poster) + '" alt="" loading="lazy" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block">' : '') +
              '<span style="position: absolute; left: 8px; bottom: 8px; font-size: 10px; font-weight: 600; padding: 4px 7px; border-radius: 6px; background: rgba(5,5,5,0.75); color: #F5F5F5">' + (on ? '▶ Assistindo' : 'Assistir') + '</span>' +
            '</span>' +
            '<span style="display: block; margin-top: 8px">' + esc(k.title) + '</span>' +
          '</button>';
        }).join('') +
        '</div>';
    }
    cmBox.innerHTML =
      '<div data-lenis-prevent role="dialog" aria-modal="true" aria-label="' + esc(c.name) + '" style="position: fixed; inset: 0; z-index: 60; background: rgba(5,5,5,0.97); overflow-y: auto">' +
        '<button type="button" data-close aria-label="Fechar" style="position: fixed; top: 16px; right: 16px; z-index: 2; width: 48px; height: 48px; border-radius: 999px; border: 1px solid #3A3A3A; background: #121212; color: #F5F5F5; cursor: pointer; display: flex; align-items: center; justify-content: center">' + CLOSE + '</button>' +
        '<div style="max-width: 1160px; margin: 0 auto; padding: 72px 24px 64px">' +
          '<div style="display: flex; flex-wrap: wrap; gap: 48px; align-items: center">' +
            '<div style="flex: ' + flex + '; min-width: 260px; aspect-ratio: ' + ratio + '; max-height: 76vh; border-radius: 16px; overflow: hidden; background: #121212; position: relative">' +
              (clip.full ? '<video src="' + esc(clip.full) + '" poster="' + esc(clip.poster) + '" controls autoplay playsinline style="width: 100%; height: 100%; object-fit: contain; display: block; background: #000"></video>' : '') +
            '</div>' +
            '<div style="flex: 999 1 360px; min-width: 0">' +
              '<p style="margin: 0 0 16px; font-size: 12px; font-weight: 600; letter-spacing: 3px; color: #A6A6A6"><span style="color: ' + RED + '">▌</span> CLIENTE · ' + esc((c.segment || '').toUpperCase()) + '</p>' +
              '<div style="position: relative; display: inline-block">' +
                '<h2 style="margin: 0; font-family: Archivo, sans-serif; font-weight: 900; font-stretch: 125%; font-size: clamp(48px, 6vw, 92px); line-height: 0.88; letter-spacing: -2px; text-transform: uppercase; color: #F5F5F5">' + esc(c.name) + '</h2>' +
                '<div style="position: absolute; left: -6px; right: -12px; top: 47%; height: 6%; background: #050505"></div>' +
              '</div>' +
              '<p style="margin: 24px 0 0; font-size: 17px; line-height: 1.65; color: #B5B5B5; max-width: 520px">' + esc(c.about) + '</p>' +
              '<div style="margin-top: 24px; padding: 18px 20px; border-radius: 14px; background: #121212; border: 1px solid #222222; max-width: 520px">' +
                '<p style="margin: 0 0 8px; font-size: 11px; font-weight: 600; letter-spacing: 2px; color: #8A8A8A">SOBRE ESTE VÍDEO · ' + esc((clip.title || '').toUpperCase()) + '</p>' +
                '<p style="margin: 0; font-size: 15px; line-height: 1.6; color: #E6E6E6">' + esc(clip.campaign || '') + '</p>' +
              '</div>' +
              '<p style="margin: 28px 0 10px; font-size: 11px; font-weight: 600; letter-spacing: 2px; color: #6E6E6E">O QUE EU FIZ</p>' +
              '<div style="display: flex; flex-wrap: wrap; gap: 8px">' + services + '</div>' +
              '<div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px">' +
                '<a href="#orcamento" data-close style="padding: 16px 26px; border-radius: 999px; background: ' + RED + '; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 14px">Quero algo assim</a>' +
                '<a href="' + esc(c.insta) + '"' + (/^https?:/.test(c.insta) ? ' target="_blank" rel="noopener"' : ' data-close') + ' style="display: inline-flex; align-items: center; padding: 16px 26px; border-radius: 999px; background: #1A1A1A; color: #F5F5F5; text-decoration: none; font-weight: 600; font-size: 14px">' + esc(c.handle) + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
          thumbs +
        '</div>' +
      '</div>';
    document.body.classList.add('modal-open');
    cmBox.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeClient); });
    cmBox.querySelectorAll('[data-pick]').forEach(function (b) {
      b.addEventListener('click', function () { openClient(ci, +b.getAttribute('data-pick')); });
    });
    var btn = cmBox.querySelector('button[data-close]'); if (btn) btn.focus();
  }

  // ---------- Vídeo solto (sem pasta) ----------
  var vmBox = document.getElementById('video-modal');
  function closeVideo() { vmBox.innerHTML = ''; if (!document.getElementById('gallery-modal').innerHTML) document.body.classList.remove('modal-open'); }
  function openVideo(item) {
    var wide = item.ratio === '16 / 9';
    var vstyle = wide ? 'width: 100%; max-width: 1200px; max-height: 80vh; aspect-ratio: 16 / 9; border-radius: 12px; background: #000'
                      : 'height: 100%; max-width: 100%; aspect-ratio: 9 / 16; border-radius: 12px; background: #000';
    vmBox.innerHTML =
      '<div data-lenis-prevent role="dialog" aria-modal="true" style="position: fixed; inset: 0; z-index: 65; background: rgba(5,5,5,0.94); display: flex; align-items: center; justify-content: center; padding: 24px">' +
        '<button type="button" data-close aria-label="Fechar vídeo" style="position: absolute; top: 16px; right: 16px; width: 48px; height: 48px; border-radius: 999px; border: 1px solid #3A3A3A; background: #121212; color: #F5F5F5; cursor: pointer; display: flex; align-items: center; justify-content: center">' + CLOSE + '</button>' +
        '<div style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; width: 100%; height: 100%; max-height: 88vh">' +
          '<video src="' + esc(item.full) + '" poster="' + esc(item.poster) + '" controls autoplay playsinline style="' + vstyle + '"></video>' +
          '<div style="font-size: 14px; font-weight: 600; color: #F5F5F5">' + esc(item.client) + '</div>' +
        '</div>' +
      '</div>';
    document.body.classList.add('modal-open');
    vmBox.querySelector('[data-close]').addEventListener('click', closeVideo);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (vmBox.innerHTML) { closeVideo(); e.preventDefault(); }
    else if (cmBox.innerHTML) { closeClient(); e.preventDefault(); }
  });

  // ---------- Luz suave que acompanha o mouse ----------
  var glow = document.getElementById('glow');
  var calm = false;
  if (glow && window.matchMedia('(hover: hover)').matches && !calm) {
    var tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty, on = false, raf = 0;
    function tick() {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      glow.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-50%)';
      raf = (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) ? requestAnimationFrame(tick) : 0;
    }
    document.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!on) { on = true; glow.classList.add('on'); }
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.addEventListener('mouseleave', function () { on = false; glow.classList.remove('on'); });
  }

  // ---------- Entrada da página e aparições ligadas ao scroll ----------
  var still = false;
  var logo = document.querySelector('.pool-logo');
  if (logo && !still) {
    logo.setAttribute('aria-label', logo.textContent);
    logo.innerHTML = logo.textContent.split('').map(function (ch, i) {
      return '<span class="lt" aria-hidden="true" style="--i:' + i + '">' + ch + '</span>';
    }).join('');
  }
  if (!still) document.documentElement.classList.add('intro');

  var groups = [];
  function addGroup(list) { list = Array.prototype.slice.call(list).filter(Boolean); if (list.length) groups.push(list); }
  if (!still) {
    ['#clientes', '#reels', '#videos'].forEach(function (id) {
      var sec = document.querySelector(id); if (!sec) return;
      var head = sec.querySelector('.sh'); if (head) addGroup(head.children);
    });
    addGroup(document.querySelectorAll('#clients-grid > a'));
    addGroup(document.querySelectorAll('#reels-row > a'));
    addGroup(document.querySelectorAll('#longs-row > a'));
    var sb = document.querySelector('#sobre > div > div');
    if (sb) { addGroup(Array.prototype.filter.call(sb.children, function (c) { return c.tagName === 'P'; })); addGroup(sb.querySelectorAll(':scope > div > span')); }
    var cta = document.getElementById('orcamento'); if (cta) addGroup(cta.children);
  }
  var items = [];
  groups.forEach(function (g) { g.forEach(function (el, i) { items.push({ el: el, k: i, done: false, media: !!el.querySelector('img,video') }); el.classList.add('sx'); }); });
  var tick2 = false;
  function scrub() {
    tick2 = false;
    var vh = innerHeight, maxY = document.documentElement.scrollHeight - vh;
    items.forEach(function (it) {
      var top = it.el.getBoundingClientRect().top;
      var start = vh * 0.96 + it.k * 34, end = vh * 0.58 + it.k * 34;
      var lowest = top - (maxY - scrollY);
      if (lowest > end - 4) { end = lowest + 4; start = Math.max(end + 120, Math.min(start, end + vh * 0.38)); }
      var p = (start - top) / (start - end); p = p < 0 ? 0 : p > 1 ? 1 : p;
      var e = 1 - Math.pow(1 - p, 3);
      if (e >= 0.999) {
        if (!it.done) { it.done = true; it.el.style.opacity = ''; it.el.style.transform = ''; it.el.style.filter = ''; it.el.classList.remove('sx'); }
        return;
      }
      if (it.done) { it.done = false; it.el.classList.add('sx'); }
      it.el.style.opacity = e.toFixed(3);
      it.el.style.transform = 'translate3d(0,' + ((1 - e) * 30).toFixed(1) + 'px,0) scale(' + (0.96 + 0.04 * e).toFixed(4) + ')';
      it.el.style.filter = it.media ? '' : (e < 0.98 ? 'blur(' + ((1 - e) * 8).toFixed(1) + 'px)' : '');
    });
  }
  if (items.length) {
    addEventListener('scroll', function () { if (!tick2) { tick2 = true; requestAnimationFrame(scrub); } }, { passive: true });
    addEventListener('resize', scrub); scrub();
  }

  // ---------- Clique nos botões ----------
  document.querySelectorAll('.btn-fx').forEach(function (btn) {
    btn.addEventListener('pointerdown', function (e) {
      var r = btn.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.4;
      var rip = document.createElement('span');
      rip.className = 'rip';
      rip.style.width = rip.style.height = d + 'px';
      rip.style.left = (e.clientX - r.left) + 'px';
      rip.style.top = (e.clientY - r.top) + 'px';
      btn.appendChild(rip);
      setTimeout(function () { rip.remove(); }, 750);
    });
    btn.addEventListener('click', function () {
      btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');
      setTimeout(function () { btn.classList.remove('pop'); }, 520);
    });
  });

  // ---------- Galeria "Ver todos" ----------
  var gBox = document.getElementById('gallery-modal');
  function allItems(kind) {
    var out = [];
    S.clients.forEach(function (c, ci) {
      c.clips.forEach(function (k, j) {
        var wide = k.ratio === '16 / 9';
        if ((kind === 'longs') === wide && k.preview) out.push({ ci: ci, cl: j, client: c.name, title: k.title, poster: k.poster, preview: k.preview, wide: wide });
      });
    });
    if (kind === 'longs') {
      S.longs.forEach(function (v) {
        if (v.ci === undefined) out.push({ item: v, client: v.client, title: v.kind, poster: v.poster, preview: v.preview, wide: true });
      });
      var rank = S.longs.map(function (v) { return v.client; });
      out.forEach(function (it, i) { it._i = i; });
      out.sort(function (x, y) {
        var rx = rank.indexOf(x.client), ry = rank.indexOf(y.client);
        if (rx < 0) rx = 99; if (ry < 0) ry = 99;
        return rx - ry || x._i - y._i;
      });
    }
    return out;
  }
  function closeGallery() { gBox.innerHTML = ''; if (!cmBox.innerHTML && !vmBox.innerHTML) document.body.classList.remove('modal-open'); }
  function openGallery(kind) {
    var list = allItems(kind), wide = kind === 'longs';
    gBox.innerHTML =
      '<div data-lenis-prevent role="dialog" aria-modal="true" aria-label="Todos os vídeos" class="gal" style="position: fixed; inset: 0; z-index: 55; background: rgba(5,5,5,0.985); backdrop-filter: blur(8px); overflow-y: auto">' +
        '<button type="button" data-close aria-label="Fechar" style="position: fixed; top: 16px; right: 16px; z-index: 2; width: 48px; height: 48px; border-radius: 999px; border: 1px solid #3A3A3A; background: #121212; color: #F5F5F5; cursor: pointer; display: flex; align-items: center; justify-content: center">' + CLOSE + '</button>' +
        '<div style="max-width: 1360px; margin: 0 auto; padding: 72px 24px 80px">' +
          '<p style="margin: 0 0 12px; font-size: 12px; font-weight: 600; letter-spacing: 3px; color: #A6A6A6"><span style="color: ' + RED + '">▌</span> ' + list.length + ' VÍDEOS</p>' +
          '<h2 style="margin: 0 0 36px; font-family: Archivo, sans-serif; font-weight: 900; font-size: clamp(36px, 5vw, 64px); line-height: 0.95; text-transform: uppercase; color: #F5F5F5">' + (wide ? 'Outros formatos' : 'Reels') + '</h2>' +
          '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(' + (wide ? '320px' : '190px') + ', 1fr)); gap: 22px 18px">' +
          list.map(function (it, i) {
            return '<a href="#" data-i="' + i + '" class="v-card g-card" style="position: relative; z-index: 41; text-decoration: none; color: #E6E6E6; animation: gIn .6s cubic-bezier(.22,.61,.36,1) both; animation-delay: ' + Math.min(i, 14) * 45 + 'ms">' +
              '<div class="v-media" style="position: relative; aspect-ratio: ' + (wide ? '16 / 9' : '9 / 16') + '; border-radius: 12px; background: #1A1A1A; overflow: hidden; isolation: isolate; -webkit-mask-image: -webkit-radial-gradient(white, black)">' +
                (it.poster ? '<img src="' + esc(it.poster) + '" alt="" loading="lazy" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block">' : '') +
              '</div>' +
              '<div style="margin-top: 10px; font-size: 14px; font-weight: 600">' + esc(it.client) + '</div>' +
              '<div style="margin-top: 2px; font-size: 12px; color: #8A8A8A">' + esc(it.title || '') + '</div>' +
            '</a>';
          }).join('') +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.classList.add('modal-open');
    gBox.querySelector('[data-close]').addEventListener('click', closeGallery);
    gBox.querySelectorAll('.g-card').forEach(function (a) {
      var it = list[+a.getAttribute('data-i')];
      hoverPreview(a, a.querySelector('.v-media'), it.preview);
      a.addEventListener('click', function (e) {
        e.preventDefault();
        if (it.item) openVideo(it.item); else openClient(it.ci, it.cl);
      });
    });
    gBox.querySelector('[data-close]').focus();
  }
  document.querySelectorAll('[data-gallery]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); openGallery(a.getAttribute('data-gallery')); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !e.defaultPrevented && gBox.innerHTML) closeGallery();
  });

  // ---------- Vitrine: animação ligada ao scroll ----------
  var sc = document.getElementById('vitrine');
  if (sc && !false) {
    var st = sc.querySelector('.sc-stick'), pend = false;
    var ease = function (t) { return 1 - Math.pow(1 - t, 3); };
    var lerp = function (a, b, t) { return a + (b - a) * t; };
    function upd() {
      pend = false;
      var r = sc.getBoundingClientRect(), span = sc.offsetHeight - innerHeight;
      var p = Math.min(1, Math.max(0, -r.top / (span * 0.75)));
      var e = ease(p);
      st.style.setProperty('--rx', lerp(38, 0, e).toFixed(2));
      st.style.setProperty('--fs', lerp(0.84, 1, e).toFixed(3));
      st.style.setProperty('--fy', lerp(120, 0, e).toFixed(1));
      st.style.setProperty('--vb', lerp(0.35, 1, e).toFixed(3));
      st.style.setProperty('--vs', lerp(0.6, 1.05, e).toFixed(3));
      st.style.setProperty('--ao', lerp(0.35, 1, e).toFixed(3));
      st.style.setProperty('--as', lerp(0.8, 1.05, e).toFixed(3));
      st.style.setProperty('--sh', lerp(-100, 120, Math.min(1, p * 1.3)).toFixed(1));
      st.style.setProperty('--ho', lerp(1, 0.15, Math.max(0, (p - 0.55) / 0.45)).toFixed(3));
      st.style.setProperty('--hy', lerp(0, -40, e).toFixed(1));
    }
    addEventListener('scroll', function () { if (!pend) { pend = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener('resize', upd); upd();
  }

  // ---------- Scroll suave ----------
  if (window.Lenis) {
    var lenis = new Lenis({ lerp: 0.045, wheelMultiplier: 0.75, smoothWheel: true, syncTouch: true, syncTouchLerp: 0.06, touchInertiaExponent: 1.8 });
    window.__lenis = lenis;
    (function loop(t) { lenis.raf(t); requestAnimationFrame(loop); })(performance.now());
    new MutationObserver(function () {
      if (document.body.classList.contains('modal-open')) lenis.stop(); else lenis.start();
    }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || a.hasAttribute('data-gallery') || e.defaultPrevented) return;
      var id = a.getAttribute('href'); if (id.length < 2) return;
      var t = document.querySelector(id); if (!t) return;
      e.preventDefault(); lenis.scrollTo(t, { offset: -20, duration: 1.6 });
    });
  }

  // ---------- Prévias tocando sozinhas quando o card aparece ----------
  if ('IntersectionObserver' in window) {
    var playing = new Map();
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var card = en.target, media = card.querySelector('.v-media'), src = card.getAttribute('data-preview');
        if (!media || !src) return;
        if (en.isIntersecting && en.intersectionRatio > 0.6) {
          if (playing.has(card)) return;
          var v = document.createElement('video');
          v.src = src; v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
          v.className = 'auto-prev';
          media.appendChild(v); playing.set(card, v);
          v.addEventListener('playing', function () { v.classList.add('on'); });
          var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
        } else if (playing.has(card)) {
          var old = playing.get(card); playing.delete(card); old.classList.remove('on');
          setTimeout(function () { old.pause(); old.remove(); }, 500);
        }
      });
    }, { threshold: [0, 0.6, 1] });
    document.querySelectorAll('#reels-row > a, #longs-row > a').forEach(function (a) { vio.observe(a); });
  }
})();

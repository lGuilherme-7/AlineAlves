/* ============================================================
   SCRIPT.JS — Feliz Aniversário, Aline 💖
============================================================ */
(function () {
  'use strict';

  const TRACKS = [
    {
      artist: 'Lana Del Rey',
      song:   'Video Games',
      verses: [
        { en: "It's you, it's you, it's all for you, everything I do",        pt: 'É você, é você, é tudo por você, tudo o que faço' },
        { en: 'I tell you all the time, Heaven is a place on Earth with you',  pt: 'Eu te digo tempo todo, o paraíso é um lugar na Terra com você' },
        { en: 'Tell me all the things you wanna do',                           pt: 'Me diga todas as coisas que você quer fazer' },
        { en: "I heard that you like the bad girls, honey, is that true?",     pt: 'Ouvi dizer que você gosta de garotas más, meu bem, é verdade?' },
        { en: "It's better than I ever even knew",                             pt: 'É melhor do que eu imaginei' },
        { en: 'They say that the world was built for two',                     pt: 'Dizem que o mundo foi feito para dois' },
        { en: 'Only worth living if somebody is loving you',                   pt: 'Só vale a pena viver se alguém está te amando' },
      ],
    },
    {
      artist: 'Marvin Gaye',
      song:   'Distant Lover',
      verses: [
        { en: "Oh, baby, don't go",                               pt: 'Oh, meu bem, não vá' },
        { en: 'Please, come back, baby',                          pt: 'Por favor, volte meu bem' },
        { en: 'Something I want to say (lover, lover, lover)',    pt: 'Tenho algo que quero dizer' },
        { en: 'When you left, you took all of me with you',       pt: 'Quando você partiu, você levou tudo de mim com você' },
        { en: 'Oh please, baby (every moment)',                   pt: 'Por favor, meu bem (cada momento)' },
        { en: 'Come back home, little girl (every moment)',       pt: 'Volte para casa, meu bem (cada momento)' },
        { en: 'Oh, baby (every moment)',                          pt: 'Oh, meu bem (cada momento)' },
        { en: 'Please',                                           pt: 'Por favor' },
      ],
    },
    {
      artist: 'Brent Faiyaz',
      song:   'Target on My Chest',
      verses: [
        { en: "If you can be honest, then I'll do anything",  pt: 'Se você puder ser honesto, eu faria qualquer coisa' },
        { en: "I'll go all the way for you",                  pt: 'Eu iria até o fim por você' },
        { en: "I'll jump off a plane",                        pt: 'Pularia de um avião' },
        { en: "Target on my chest, for you",                  pt: 'Alvo no meu peito tudo por você' },
        { en: "I got a target on my chest but I don't mind",  pt: 'Tenho um alvo no peito mas não me importo' },
        { en: "Long as you're by my side",                    pt: 'Enquanto você estiver ao meu lado' },
        { en: "I put it all on the line for you",             pt: 'Coloco tudo em risco por você' },
        { en: "That's just what I do",                        pt: 'É só o que eu faço' },
      ],
    },
  ];

  const QUIZ = [
    { q: 'Quem convenceu quem a assistir Dexter?',            opts: ['Você me convenceu', 'Eu convenci', 'Foi mútuo'],                                         correct: 1, feedback: 'Claro que fui eu, mas valeu. ' },
    { q: 'O que eu fazia quando saía da minha aula?',         opts: ['Ia embora logo', 'Ficava esperando sua aula terminar', 'Mandava mensagem'],              correct: 1, feedback: 'Ficava esperando. Porque valia a pena esperar.❤️ ' },
    { q: 'Até qual temporada do Dexter a gente chegou?',      opts: ['3ª temporada', '5ª temporada', '8ª temporada'],                                         correct: 1, feedback: 'A 5ª e ainda falta terminar. não vejo a hora de terminar logooo. 📺' },
    { q: 'Como a gente se conheceu de verdade?',              opts: ['Diretamente na escola', 'Por uma amiga em comum...', 'Por acaso no corredor'],              correct: 1, feedback: 'é, Às vezes a vida usa atalhos kkk.' },
    { q: 'Quantas mensagens a gente já trocou?',              opts: ['Umas 5 mil', 'Umas 15 mil', 'Mais de 30 mil'],                                          correct: 2, feedback: 'Mais de 30 mil. e espero que continuemos trocando muitas maissss' },
    { q: 'O que somos um pro outro?',                         opts: ['Amigos da escola', 'Conhecidos', 'Família que a vida escolheu'],                         correct: 2, feedback: 'Família que a vida escolheu. Sem dúvida. te amo irmã❤️' },
  ];

  const FRIENDSHIP_START = new Date('2024-11-01');

  /* ── PARTÍCULAS ─────────────────────────────────────────── */
  function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, pts;
    function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
    function make() {
      pts = Array.from({ length: 100 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.4 + 0.3,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -(Math.random() * 0.35 + 0.08),
        a: Math.random() * 0.55 + 0.2,
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212,170,114,${p.a})`; ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; }
        if (p.x < -4) p.x = W + 4;
        if (p.x > W + 4) p.x = -4;
      });
      requestAnimationFrame(draw);
    }
    resize(); make(); draw();
    window.addEventListener('resize', () => { resize(); make(); });
  }

  /* ── INTRO ──────────────────────────────────────────────── */
  function initIntro() {
    const btn   = document.getElementById('btn-abrir');
    const intro = document.getElementById('intro');
    const main  = document.getElementById('main-site');
    btn.addEventListener('click', () => {
      intro.classList.add('fade-out');
      setTimeout(() => {
        intro.classList.add('hidden');
        main.classList.remove('hidden');
        initScrollReveal();
        initCounter();
        initFinaleObserver();
        initChatReveal();
      }, 1000);
    });
  }

  /* ── MÚSICAS ────────────────────────────────────────────── */
  let lyricTimer  = null;
  let activeAudio = null;
  let activeBtn   = null;

  function initMusicas() {
    document.querySelectorAll('.track-play').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx   = parseInt(btn.dataset.track);
        const audio = document.querySelector(`audio[data-audio="${idx}"]`);

        if (activeAudio && activeAudio !== audio) {
          activeAudio.pause();
          activeAudio.currentTime = 0;
          if (activeBtn) { activeBtn.classList.remove('playing'); activeBtn.textContent = '▶'; }
          stopLyrics();
        }

        if (!audio.paused) {
          audio.pause();
          btn.classList.remove('playing');
          btn.textContent = '▶';
          stopLyrics();
          activeAudio = null;
          activeBtn   = null;
        } else {
          audio.currentTime = 0;
          audio.volume = 0.4;
          activeAudio = audio;
          activeBtn   = btn;
          btn.classList.add('playing');
          btn.textContent = '⏸';
          audio.play().catch(() => {});
          startLyrics(idx);

          audio.addEventListener('ended', () => {
            btn.classList.remove('playing');
            btn.textContent = '▶';
            stopLyrics();
            activeAudio = null;
            activeBtn   = null;
          }, { once: true });
        }
      });
    });
  }

  function stopLyrics() {
    clearInterval(lyricTimer);
    const stage = document.getElementById('ly-stage');
    if (stage) stage.style.visibility = 'hidden';
  }

  function startLyrics(idx) {
    const stage   = document.getElementById('ly-stage');
    const verseEl = document.getElementById('ly-verse');
    const tlEl    = document.getElementById('ly-tl');
    if (!stage || !verseEl || !tlEl) return;

    stage.classList.remove('hidden');
    stage.style.visibility = 'visible';

    const verses = TRACKS[idx].verses;
    let i = 0;

    function show() {
      if (i >= verses.length) i = 0;
      verseEl.textContent = verses[i].en;
      tlEl.textContent    = verses[i].pt;
      i++;
    }

    show();
    clearInterval(lyricTimer);
    lyricTimer = setInterval(show, 5000);
  }

  /* ── SCROLL REVEAL ──────────────────────────────────────── */
  function initScrollReveal() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('in'), i * 70);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  }

  /* ── CHAT ───────────────────────────────────────────────── */
  function initChatReveal() {
    const section = document.getElementById('s-chat');
    if (!section) return;
    const obs = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      revealBubbles();
    }, { threshold: 0.15 });
    obs.observe(section);
  }

  function revealBubbles() {
    const bubbles = Array.from(document.querySelectorAll('.bubble'));
    const wrap    = document.querySelector('.chat-wrap');
    if (!wrap) return;
    const STEP = 800, TYPING = 700;
    let acc = 0;
    bubbles.forEach((bubble) => {
      const isMe  = bubble.classList.contains('bubble--me');
      const delay = acc;
      acc += STEP + TYPING;
      setTimeout(() => {
        const typing = document.createElement('div');
        typing.className = isMe ? 'typing typing--me' : 'typing typing--her';
        typing.innerHTML = '<span></span><span></span><span></span>';
        wrap.insertBefore(typing, bubble);
        setTimeout(() => { typing.remove(); bubble.classList.add('in'); }, TYPING);
      }, delay);
    });
  }

  /* ── ENVELOPE ───────────────────────────────────────────── */
  function initEnvelope() {
    const env      = document.getElementById('envelope');
    const letter   = document.getElementById('letter-content');
    const closeBtn = document.getElementById('letter-close');
    if (!env || !letter) return;
    env.addEventListener('click', () => {
      env.classList.add('open');
      setTimeout(() => letter.classList.remove('hidden'), 600);
    });
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        letter.classList.add('hidden');
        env.classList.remove('open');
      });
    }
  }

  /* ── QUIZ ───────────────────────────────────────────────── */
  function initQuiz() {
    const container = document.getElementById('quiz-container');
    const resultEl  = document.getElementById('quiz-result');
    const numEl     = document.getElementById('q-num');
    const totalEl   = document.getElementById('q-total');
    if (!container) return;
    totalEl.textContent = QUIZ.length;
    let cur = 0;
    function render(idx) {
      const q = QUIZ[idx];
      numEl.textContent = idx + 1;
      resultEl.classList.add('hidden');
      resultEl.innerHTML = '';
      container.innerHTML = `
        <p class="quiz-q">${q.q}</p>
        <div class="quiz-opts">
          ${q.opts.map((o, i) => `<button class="quiz-opt" data-i="${i}">${o}</button>`).join('')}
        </div>`;
      container.querySelectorAll('.quiz-opt').forEach(btn => {
        btn.addEventListener('click', function () {
          const chosen = parseInt(this.dataset.i);
          container.querySelectorAll('.quiz-opt').forEach(b => {
            b.disabled = true;
            if (parseInt(b.dataset.i) === q.correct) b.classList.add('correct');
          });
          if (chosen !== q.correct) this.classList.add('wrong');
          resultEl.innerHTML = `${q.feedback}<br><br><button class="quiz-next">${cur + 1 < QUIZ.length ? 'Próxima →' : 'Finalizar ✓'}</button>`;
          resultEl.classList.remove('hidden');
          resultEl.querySelector('.quiz-next').addEventListener('click', () => {
            cur++;
            if (cur < QUIZ.length) render(cur);
            else {
              container.innerHTML = '';
              resultEl.innerHTML = '<p class="quiz-end">Você me conhece bem. 💖<br>Ou pelo menos sabe que a gente tem uma história linda.</p>';
            }
          });
        });
      });
    }
    render(0);
  }

  /* ── CONTADOR ───────────────────────────────────────────── */
  function initCounter() {
    const now    = new Date();
    const diff   = now - FRIENDSHIP_START;
    const days   = Math.floor(diff / 86400000);
    const months = Math.floor(days / 30.44);
    const years  = Math.floor(days / 365.25);
    const nums    = document.querySelectorAll('.counter-n');
    const targets = [years, months, days, 30000];
    nums.forEach((el, i) => { el.dataset.target = targets[i]; });
    const sec = document.getElementById('s-counter');
    if (!sec) return;
    new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      nums.forEach((el, i) => {
        const target = parseInt(el.dataset.target);
        const step   = Math.ceil(target / (1800 / 16));
        let val = 0;
        setTimeout(() => {
          const t = setInterval(() => {
            val = Math.min(val + step, target);
            el.textContent = val.toLocaleString('pt-BR');
            if (val >= target) clearInterval(t);
          }, 16);
        }, i * 160);
      });
    }, { threshold: 0.4 }).observe(sec);
  }

  /* ── ESTRELAS ───────────────────────────────────────────── */
  function initStars() {
    // cria tooltip global
    const tooltip = document.createElement('div');
    tooltip.id = 'star-tooltip';
    document.body.appendChild(tooltip);
    let hideTimer = null;

    document.querySelectorAll('.star').forEach(star => {
      star.addEventListener('click', () => {
        star.classList.toggle('lit');

        // mostra tooltip com a qualidade
        clearTimeout(hideTimer);
        tooltip.textContent = star.dataset.q;
        tooltip.classList.add('visible');

        hideTimer = setTimeout(() => {
          tooltip.classList.remove('visible');
        }, 2000);
      });
    });
  }

  /* ── LIVRO ──────────────────────────────────────────────── */
  function initBook() {
    const pages = document.querySelectorAll('.book-page');
    const prev  = document.getElementById('book-prev');
    const next  = document.getElementById('book-next');
    const pgNum = document.getElementById('book-pg');
    let cur = 0;
    function update() {
      pages.forEach((p, i) => p.classList.toggle('active', i === cur));
      prev.disabled = cur === 0;
      next.disabled = cur === pages.length - 1;
      pgNum.textContent = `${cur + 1} / ${pages.length}`;
    }
    prev.addEventListener('click', () => { if (cur > 0)                { cur--; update(); } });
    next.addEventListener('click', () => { if (cur < pages.length - 1) { cur++; update(); } });
    update();
  }

  /* ── FINAL ──────────────────────────────────────────────── */
  function initFinaleObserver() {
    const sec = document.getElementById('s-finale');
    if (!sec) return;
    new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      document.querySelectorAll('.fin-line').forEach(line => {
        setTimeout(() => line.classList.add('in'), parseInt(line.dataset.d) || 0);
      });
      setTimeout(spawnHearts, 4500);
    }, { threshold: 0.4 }).observe(sec);
  }

  function spawnHearts() {
    const wrap = document.getElementById('fin-hearts');
    if (!wrap) return;
    const symbols = ['❤️', '✨', '💖', '🌟', '🤍'];
    let count = 0;
    const iv = setInterval(() => {
      if (count++ > 40) { clearInterval(iv); return; }
      const el = document.createElement('span');
      el.className    = 'heart-p';
      el.textContent  = symbols[Math.floor(Math.random() * symbols.length)];
      el.style.left   = Math.random() * 100 + 'vw';
      el.style.fontSize          = (Math.random() * 1 + 0.8) + 'rem';
      el.style.animationDuration = (Math.random() * 4 + 3) + 's';
      wrap.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }, 200);
  }

  /* ── SAUDADE ────────────────────────────────────────────── */
  function initSaudade() {
    const btn = document.getElementById('btn-saudade');
    const msg = document.getElementById('saudade-msg');
    if (!btn || !msg) return;
    btn.addEventListener('click', () => {
      btn.style.opacity = '0';
      btn.style.pointerEvents = 'none';
      setTimeout(() => {
        btn.classList.add('hidden');
        msg.classList.remove('hidden');
        spawnHearts();
      }, 400);
    });
  }

  /* ── INIT ───────────────────────────────────────────────── */
  function init() {
    initParticles();
    initIntro();
    initEnvelope();
    initQuiz();
    initStars();
    initBook();
    initSaudade();
    initMusicas();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
/* ============================================================
   SCRIPT.JS — Feliz Aniversário, Aline 💖
============================================================ */
(function () {
  'use strict';

  /* ============================================================
     DADOS — LETRAS
     Troque os versos à vontade. Máx. 6 por música.
  ============================================================ */
  const TRACKS = [
    {
      artist: 'Lana Del Rey',
      song:   'Video Games',
      verses: [
        { en: "It's you, it's you, it's all for you",                pt: 'É você, é você, é tudo por você' },
        { en: 'Everything I do',                                     pt: 'Tudo o que eu faço' },
        { en: 'Heaven is a place on earth with you',                 pt: 'O paraíso é um lugar na terra quando você está' },
        { en: 'They say that the world was built for two',           pt: 'Dizem que o mundo foi feito pra dois' },
        { en: 'Only worth living if somebody is loving you',         pt: 'Só vale a pena viver se alguém te ama' },
      ],
    },
    {
      artist: 'Marvin Gaye',
      song:   'Distant Lover',
      verses: [
        { en: 'Distant lover, so many miles away',  pt: 'Amor distante, tantas milhas entre nós' },
        { en: 'Heaven knows that I long for you',   pt: 'O céu sabe o quanto eu sinto sua falta' },
        { en: 'Every night I think about you',      pt: 'Toda noite eu penso em você' },
        { en: 'Loneliness has got the best of me',  pt: 'A saudade me alcançou' },
      ],
    },
    {
      artist: 'Brent Faiyaz',
      song:   'Target on My Chest',
      verses: [
        { en: "I got a target on my chest but I don't mind", pt: 'Tenho um alvo no peito — mas não me importo' },
        { en: "Long as you're by my side",                   pt: 'Enquanto você estiver ao meu lado' },
        { en: "I put it all on the line for you",            pt: 'Coloco tudo em risco por você' },
        { en: "That's just what I do",                       pt: 'É só o que eu faço' },
      ],
    },
  ];

  /* ============================================================
     DADOS — QUIZ
  ============================================================ */
  const QUIZ = [
    {
      q:       'Quem convenceu quem a assistir Dexter?',
      opts:    ['Ela me convenceu', 'Eu convenci', 'Foi mútuo'],
      correct: 1,
      feedback: 'Claro que fui eu. Você resistiu bastante, mas valeu. 😂',
    },
    {
      q:       'O que eu fazia quando saía da minha aula?',
      opts:    ['Ia embora logo', 'Ficava esperando sua aula terminar', 'Mandava mensagem'],
      correct: 1,
      feedback: 'Ficava esperando. Porque valia a pena esperar. 🥹',
    },
    {
      q:       'Até qual temporada do Dexter a gente chegou?',
      opts:    ['3ª temporada', '5ª temporada', '8ª temporada'],
      correct: 1,
      feedback: 'A 5ª — e ainda falta terminar. Um dia a gente termina. 📺',
    },
    {
      q:       'Como a gente se conheceu de verdade?',
      opts:    ['Diretamente na escola', 'Por uma amiga em comum', 'Por acaso no corredor'],
      correct: 1,
      feedback: 'Por uma amiga em comum. Às vezes a vida usa atalhos. ❤️',
    },
    {
      q:       'O que aconteceu depois do nosso afastamento?',
      opts:    ['Ficou estranho pra sempre', 'A gente voltou, como sempre', 'A gente nunca se afastou'],
      correct: 1,
      feedback: 'Voltamos. Porque algumas amizades não sabem ir embora de vez. 💖',
    },
    {
      q:       'Quantas mensagens a gente já trocou?',
      opts:    ['Umas 5 mil', 'Umas 15 mil', 'Mais de 30 mil'],
      correct: 2,
      feedback: 'Mais de 30 mil. E contando. 💬',
    },
    {
      q:       'O que somos um pro outro?',
      opts:    ['Amigos da escola', 'Conhecidos', 'Família que a vida escolheu'],
      correct: 2,
      feedback: 'Família que a vida escolheu. Sem dúvida. ❤️',
    },
  ];

  /* ============================================================
     CONTADOR — data de início
  ============================================================ */
  const FRIENDSHIP_START = new Date('2024-11-01');

  /* ============================================================
     PARTÍCULAS — tela inicial
  ============================================================ */
  function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, pts;

    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }

    function make() {
      pts = Array.from({ length: 100 }, () => ({
        x:  Math.random() * W,
        y:  Math.random() * H,
        r:  Math.random() * 1.4 + 0.3,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -(Math.random() * 0.35 + 0.08),
        a:  Math.random() * 0.55 + 0.2,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212,170,114,${p.a})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -4)  { p.y = H + 4; p.x = Math.random() * W; }
        if (p.x < -4)  p.x = W + 4;
        if (p.x > W+4) p.x = -4;
      });
      requestAnimationFrame(draw);
    }

    resize(); make(); draw();
    window.addEventListener('resize', () => { resize(); make(); });
  }

  /* ============================================================
     INTRO — botão abrir
  ============================================================ */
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

  /* ============================================================
     MÚSICAS — play/pause + letras
  ============================================================ */
  let lyricTimer  = null;
  let activeAudio = null;
  let activeBtn   = null;
  let activeIdx   = -1;

  function initMusicas() {
    document.querySelectorAll('.track-play').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx   = parseInt(btn.dataset.track);
        const audio = document.querySelector(`audio[data-audio="${idx}"]`);

        // pausa a faixa atual se for diferente
        if (activeAudio && activeAudio !== audio) {
          activeAudio.pause();
          activeAudio.currentTime = 0;
          if (activeBtn) activeBtn.classList.remove('playing');
          activeBtn.textContent = '▶';
          clearInterval(lyricTimer);
        }

        if (!audio.paused) {
          // pausar
          audio.pause();
          btn.classList.remove('playing');
          btn.textContent = '▶';
          clearInterval(lyricTimer);
          hideLyrics();
          activeAudio = null;
          activeBtn   = null;
          activeIdx   = -1;
        } else {
          // tocar
          audio.volume = 0.4;
          audio.play().catch(() => {});
          btn.classList.add('playing');
          btn.textContent = '⏸';
          activeAudio = audio;
          activeBtn   = btn;
          activeIdx   = idx;
          showLyrics(idx);
        }
      });
    });
  }

  function hideLyrics() {
    const stage = document.getElementById('ly-stage');
    if (stage) stage.classList.add('hidden');
  }

  function showLyrics(idx) {
    const stage   = document.getElementById('ly-stage');
    const verseEl = document.getElementById('ly-verse');
    const tlEl    = document.getElementById('ly-tl');
    if (!stage || !verseEl || !tlEl) return;

    stage.classList.remove('hidden');
    const track = TRACKS[idx];
    let   i     = 0;

    clearInterval(lyricTimer);

    function render() {
      verseEl.classList.remove('in');
      tlEl.classList.remove('in');

      setTimeout(() => {
        if (i >= track.verses.length) i = 0;
        const v = track.verses[i++];
        verseEl.textContent = v.en;
        tlEl.textContent    = v.pt;
        requestAnimationFrame(() => {
          verseEl.classList.add('in');
          tlEl.classList.add('in');
        });
      }, 400);
    }

    render();
    lyricTimer = setInterval(render, 4500);
  }

  /* ============================================================
     SCROLL REVEAL — .reveal
  ============================================================ */
  function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('in'), i * 70);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(el => obs.observe(el));
  }

  /* ============================================================
     CHAT — bolhas com "digitando..." para respostas dela
  ============================================================ */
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

    const STEP     = 800;
    const TYPING   = 700;
    let   accumulated = 0;

    bubbles.forEach((bubble) => {
      const isMe = bubble.classList.contains('bubble--me');

      // typing alinhado igual à bolha
      const typingDelay = accumulated;
      accumulated += STEP;

      setTimeout(() => {
        const typing = document.createElement('div');
        typing.className = isMe
          ? 'typing typing--me'
          : 'typing typing--her';
        typing.innerHTML = '<span></span><span></span><span></span>';
        wrap.insertBefore(typing, bubble);

        setTimeout(() => {
          typing.remove();
          bubble.classList.add('in');
        }, TYPING);
      }, typingDelay);
    });
  }

  /* ============================================================
     ENVELOPE / CARTA
  ============================================================ */
  function initEnvelope() {
    const env    = document.getElementById('envelope');
    const letter = document.getElementById('letter-content');
    if (!env || !letter) return;

    env.addEventListener('click', () => {
      env.classList.add('open');
      setTimeout(() => letter.classList.remove('hidden'), 600);
    });
  }

  /* ============================================================
     QUIZ
  ============================================================ */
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
        </div>
      `;

      container.querySelectorAll('.quiz-opt').forEach(btn => {
        btn.addEventListener('click', function () {
          const chosen = parseInt(this.dataset.i);
          container.querySelectorAll('.quiz-opt').forEach(b => {
            b.disabled = true;
            if (parseInt(b.dataset.i) === q.correct) b.classList.add('correct');
          });
          if (chosen !== q.correct) this.classList.add('wrong');

          resultEl.innerHTML = `
            ${q.feedback}
            <br><br>
            <button class="quiz-next">
              ${cur + 1 < QUIZ.length ? 'Próxima →' : 'Finalizar ✓'}
            </button>
          `;
          resultEl.classList.remove('hidden');

          resultEl.querySelector('.quiz-next').addEventListener('click', () => {
            cur++;
            if (cur < QUIZ.length) {
              render(cur);
            } else {
              container.innerHTML = '';
              resultEl.innerHTML = '<p class="quiz-end">Você me conhece bem. 💖<br>Ou pelo menos sabe que a gente tem uma história linda.</p>';
            }
          });
        });
      });
    }

    render(0);
  }

  /* ============================================================
     CONTADOR
  ============================================================ */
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
        let   val    = 0;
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

  /* ============================================================
     ESTRELAS
  ============================================================ */
  function initStars() {
    document.querySelectorAll('.star').forEach(star => {
      const lbl       = document.createElement('span');
      lbl.className   = 'star-lbl';
      lbl.textContent = star.dataset.q;
      star.appendChild(lbl);
      star.addEventListener('click', () => star.classList.toggle('lit'));
    });
  }

  /* ============================================================
     LIVRO
  ============================================================ */
  function initBook() {
    const pages = document.querySelectorAll('.book-page');
    const prev  = document.getElementById('book-prev');
    const next  = document.getElementById('book-next');
    const pgNum = document.getElementById('book-pg');
    let   cur   = 0;

    function update() {
      pages.forEach((p, i) => p.classList.toggle('active', i === cur));
      prev.disabled = cur === 0;
      next.disabled = cur === pages.length - 1;
      pgNum.textContent = `${cur + 1} / ${pages.length}`;
    }

    prev.addEventListener('click', () => { if (cur > 0)               { cur--; update(); } });
    next.addEventListener('click', () => { if (cur < pages.length - 1) { cur++; update(); } });
    update();
  }

  /* ============================================================
     FINAL CINEMATOGRÁFICO
  ============================================================ */
  function initFinaleObserver() {
    const sec = document.getElementById('s-finale');
    if (!sec) return;

    new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      triggerFinale();
    }, { threshold: 0.4 }).observe(sec);
  }

  function triggerFinale() {
    document.querySelectorAll('.fin-line').forEach(line => {
      const delay = parseInt(line.dataset.d) || 0;
      setTimeout(() => line.classList.add('in'), delay);
    });
    setTimeout(spawnHearts, 4500);
  }

  function spawnHearts() {
    const wrap    = document.getElementById('fin-hearts');
    if (!wrap) return;
    const symbols = ['❤️', '✨', '💖', '🌟', '🤍'];
    let   count   = 0;

    const iv = setInterval(() => {
      if (count++ > 40) { clearInterval(iv); return; }
      const el         = document.createElement('span');
      el.className     = 'heart-p';
      el.textContent   = symbols[Math.floor(Math.random() * symbols.length)];
      el.style.left    = Math.random() * 100 + 'vw';
      el.style.fontSize           = (Math.random() * 1 + 0.8) + 'rem';
      el.style.animationDuration  = (Math.random() * 4 + 3) + 's';
      wrap.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }, 200);
  }

  /* ============================================================
     BOTÃO SAUDADE
  ============================================================ */
  function initSaudade() {
    const btn = document.getElementById('btn-saudade');
    const msg = document.getElementById('saudade-msg');
    if (!btn || !msg) return;

    btn.addEventListener('click', () => {
      btn.style.opacity      = '0';
      btn.style.pointerEvents = 'none';
      setTimeout(() => {
        btn.classList.add('hidden');
        msg.classList.remove('hidden');
        spawnHearts();
      }, 400);
    });
  }

  /* ============================================================
     INIT
  ============================================================ */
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
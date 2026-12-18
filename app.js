/* ─────────────────────────────────────────────────
   clips.Revolution — Main Site JS
───────────────────────────────────────────────── */

/* ── 1. Background Grid Images (exact same logic as clips.Scribe) ── */
const IMAGE_SETS = [
  [
    'bg/cr1.jpg',
    'bg/cr2.jpg',
    'bg/cr3.jpg',
    'bg/cr4.jpg',
    'bg/cr5.jpg',
    'bg/cr6.jpg',
    'bg/cr7.jpg',
    'bg/cr8.jpg',
    'bg/cr9.jpg',
    'bg/cr10.jpg',
    'bg/cr11.jpg',
    'bg/cr12.jpg',
    'bg/cr13.jpg',
    'bg/cr14.jpg',
    'bg/cr15.jpg',
    'bg/cr16.jpg',
  ],
  [
    'bg/rev1.jpg',
    'bg/rev2.jpg',
    'bg/rev3.jpg',
    'bg/rev4.jpg',
    'bg/rev5.jpg',
    'bg/rev6.jpg',
    'bg/rev7.jpg',
    'bg/rev8.jpg',
    'bg/rev9.jpg',
    'bg/rev10.jpg',
    'bg/rev11.jpg',
    'bg/rev12.jpg',
    'bg/rev13.jpg',
    'bg/rev14.jpg',
    'bg/rev15.jpg',
    'bg/rev16.jpg',
  ],
  [
    'bg/vid1.jpg',
    'bg/vid2.jpg',
    'bg/vid3.jpg',
    'bg/vid4.jpg',
    'bg/vid5.jpg',
    'bg/vid6.jpg',
    'bg/vid7.jpg',
    'bg/vid8.jpg',
    'bg/vid9.jpg',
    'bg/vid10.jpg',
    'bg/vid11.jpg',
    'bg/vid12.jpg',
    'bg/vid13.jpg',
    'bg/vid14.jpg',
    'bg/vid15.jpg',
    'bg/vid16.jpg',
  ]
];

const bgGrid = document.getElementById('bg-grid');
if (bgGrid) {
  const bgImages = bgGrid.querySelectorAll('.grid-image-wrapper img');
  let currentSetIndex = 0;

  function loadGridImages(setIndex) {
    const set = IMAGE_SETS[setIndex];
    bgImages.forEach((img, i) => {
      if (set[i]) img.src = set[i];
    });
  }

  // Load first set immediately
  loadGridImages(currentSetIndex);
  bgGrid.style.opacity = '0.38';

  // Rotate every 5 seconds with fade — identical to clips.Scribe
  setInterval(() => {
    bgGrid.style.opacity = '0.1';
    bgGrid.style.transition = 'opacity 0.8s ease';

    setTimeout(() => {
      currentSetIndex = (currentSetIndex + 1) % IMAGE_SETS.length;
      loadGridImages(currentSetIndex);
      bgGrid.style.opacity = '0.38';
    }, 800);
  }, 5000);
}


/* ── 3. Mobile Menu ── */
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobile-menu');
const mobileClose = document.getElementById('mobile-close');
const backdrop    = document.getElementById('mobile-menu-backdrop');
let menuTouchStartY = 0;

function onMenuTouchStart(e) {
  if (e.touches && e.touches.length === 1) {
    menuTouchStartY = e.touches[0].clientY;
  }
}

function onMenuTouchMove(e) {
  if (!mobileMenu || !mobileMenu.classList.contains('open')) return;
  if (!mobileMenu.contains(e.target)) {
    e.preventDefault();
    return;
  }
  const maxScroll = mobileMenu.scrollHeight - mobileMenu.clientHeight;
  if (maxScroll <= 1) {
    e.preventDefault();
    return;
  }
  const currentY = e.touches && e.touches.length ? e.touches[0].clientY : menuTouchStartY;
  const deltaY = currentY - menuTouchStartY;
  menuTouchStartY = currentY;
  const atTop = mobileMenu.scrollTop <= 0;
  const atBottom = mobileMenu.scrollTop >= maxScroll - 1;
  if ((atTop && deltaY > 0) || (atBottom && deltaY < 0)) {
    e.preventDefault();
  }
}

function onBackdropWheel(e) {
  if (mobileMenu && mobileMenu.classList.contains('open')) {
    e.preventDefault();
  }
}

function openMobileMenu() {
  if (!mobileMenu || !backdrop || !hamburger) return;
  mobileMenu.scrollTop = 0;
  mobileMenu.classList.add('open');
  backdrop.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  document.addEventListener('touchstart', onMenuTouchStart, { passive: true });
  document.addEventListener('touchmove', onMenuTouchMove, { passive: false });
}

function closeMobileMenu() {
  if (!mobileMenu || !backdrop || !hamburger) return;
  mobileMenu.classList.remove('open');
  backdrop.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.removeEventListener('touchstart', onMenuTouchStart);
  document.removeEventListener('touchmove', onMenuTouchMove);
}

if (hamburger) hamburger.addEventListener('click', openMobileMenu);
if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
if (backdrop) {
  backdrop.addEventListener('click', closeMobileMenu);
  backdrop.addEventListener('wheel', onBackdropWheel, { passive: false });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMobileMenu();
});

/* ── 4. Smooth anchor scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - 80,
      behavior: 'smooth'
    });
  });
});

/* ── 5. Scroll Reveal ── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

/* ── 6. Tool card mouse-follow glow ── */
document.querySelectorAll('.tool-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width)  * 100;
    const y = ((e.clientY - rect.top)  / rect.height) * 100;
    const glow = card.querySelector('.preview-glow');
    if (glow) glow.style.background =
      `radial-gradient(circle at ${x}% ${y}%, rgba(168,85,247,0.1) 0%, transparent 65%)`;
  });
  card.addEventListener('mouseleave', () => {
    const glow = card.querySelector('.preview-glow');
    if (glow) glow.style.background =
      'radial-gradient(circle at center, rgba(168,85,247,0.06) 0%, transparent 70%)';
  });
});

/* ── 7. Hero logo hover glow ── */
const heroLogo = document.getElementById('hero-logo');
if (heroLogo) {
  heroLogo.addEventListener('mouseenter', () => {
    heroLogo.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
    heroLogo.style.transform = 'scale(1.07)';
    heroLogo.style.boxShadow = '0 0 70px rgba(168,85,247,0.65), 0 0 130px rgba(168,85,247,0.25)';
  });
  heroLogo.addEventListener('mouseleave', () => {
    heroLogo.style.transform = 'scale(1)';
    heroLogo.style.boxShadow = '0 0 50px rgba(168,85,247,0.5), 0 0 100px rgba(168,85,247,0.18)';
  });
}

/* ── 8. Active nav highlight on scroll ── */
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        if (!a.classList.contains('nav-cta')) {
          a.style.color = a.getAttribute('href') === `#${entry.target.id}`
            ? 'var(--foreground)' : '';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ── 9. Instagram phone tiles hover ── */
document.querySelectorAll('.phone-tile').forEach(tile => {
  tile.addEventListener('mouseenter', () => {
    tile.style.filter = 'brightness(1.3)';
    tile.style.transform = 'scale(1.06)';
    tile.style.zIndex = '2';
    tile.style.transition = 'filter 0.22s ease, transform 0.22s ease';
  });
  tile.addEventListener('mouseleave', () => {
    tile.style.filter = '';
    tile.style.transform = '';
    tile.style.zIndex = '';
  });
});

/* ── 10. 3D CoverFlow Carousel ── */
(function () {
  const scenes = document.querySelectorAll('.coverflow-scene');
  
  scenes.forEach(scene => {
    const track = scene.querySelector('.coverflow-track');
    if (!track) return;

    const cards  = Array.from(track.querySelectorAll('.cf-card'));
    const dots   = Array.from(scene.querySelectorAll('.cf-dot'));
    const btnPrev = scene.querySelector('.cf-prev');
    const btnNext = scene.querySelector('.cf-next');
    const total  = cards.length;
    let   active = 0;

    const POS = ['cf-far-left', 'cf-prev', 'cf-active', 'cf-next', 'cf-far-right'];

    function posClass(offset) {
      if (offset === 0)  return 'cf-active';
      if (offset === -1) return 'cf-prev';
      if (offset === 1)  return 'cf-next';
      return offset < 0  ? 'cf-far-left' : 'cf-far-right';
    }

    function normalizeOffset(raw) {
      let o = raw % total;
      if (o > Math.floor(total / 2))  o -= total;
      if (o < -Math.ceil(total / 2))  o += total;
      return o;
    }

    function update(instant) {
      if (instant) cards.forEach(c => (c.style.transition = 'none'));

      cards.forEach((card, i) => {
        POS.forEach(cls => card.classList.remove(cls));
        card.classList.add(posClass(normalizeOffset(i - active)));
      });

      dots.forEach((dot, i) => dot.classList.toggle('cf-dot-active', i === active));

      if (instant) requestAnimationFrame(() => cards.forEach(c => (c.style.transition = '')));
    }

    function goTo(index) {
      active = ((index % total) + total) % total;
      update(false);
    }

    cards.forEach((card, i) => {
      card.addEventListener('click', e => {
        if (!card.classList.contains('cf-active')) {
          e.preventDefault();
          goTo(i);
        }
      });
    });

    btnPrev?.addEventListener('click', () => goTo(active - 1));
    btnNext?.addEventListener('click', () => goTo(active + 1));
    dots.forEach((dot, i) => {
      const targetIndex = dot.hasAttribute('data-goto') ? parseInt(dot.getAttribute('data-goto')) : i;
      dot.addEventListener('click', () => goTo(targetIndex));
    });

    // Touch swipe
    let touchX = 0;
    scene.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    scene.addEventListener('touchend',   e => {
      const dx = touchX - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 48) goTo(active + (dx > 0 ? 1 : -1));
    }, { passive: true });

    update(true);
  });
})();

/* ── 11. Video CoverFlow (supports multiple .vcf-scene instances) ── */
(function () {
  const mutedSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:17px;height:17px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';

  document.querySelectorAll('.vcf-scene').forEach(scene => {
    const track = scene.querySelector('.vcf-track');
    if (!track) return;

    const cards   = Array.from(track.querySelectorAll('.vcf-card'));
    const dots    = Array.from(scene.querySelectorAll('.vcf-dot'));
    const btnPrev = scene.querySelector('.vcf-prev');
    const btnNext = scene.querySelector('.vcf-next');
    const total   = cards.length;
    if (!total) return;
    let   active  = Math.min(1, total - 1);

    const POS = ['vcf-far-left', 'vcf-prev', 'vcf-active', 'vcf-next', 'vcf-far-right'];

    function posClass(offset) {
      if (offset === 0)  return 'vcf-active';
      if (offset === -1) return 'vcf-prev';
      if (offset === 1)  return 'vcf-next';
      return offset < 0 ? 'vcf-far-left' : 'vcf-far-right';
    }

    function normalizeOffset(raw) {
      let o = raw % total;
      if (o > Math.floor(total / 2))  o -= total;
      if (o < -Math.floor(total / 2))  o += total;
      return o;
    }

    function update(instant) {
      if (instant) cards.forEach(c => (c.style.transition = 'none'));
      cards.forEach((card, i) => {
        POS.forEach(cls => card.classList.remove(cls));
        card.classList.add(posClass(normalizeOffset(i - active)));
        if (i !== active) {
          const v = card.querySelector('video');
          if (v && !v.muted) {
            v.muted = true;
            const btn = card.querySelector('.tiktok-sound-btn, .wedding-sound-pill, .sound-toggle-btn');
            if (btn) btn.innerHTML = mutedSvg;
          }
        }
      });
      dots.forEach((dot, i) => dot.classList.toggle('vcf-dot-active', i === active));
      if (instant) requestAnimationFrame(() => cards.forEach(c => (c.style.transition = '')));
    }

    function goTo(index) {
      active = ((index % total) + total) % total;
      update(false);
    }

    cards.forEach((card, i) => {
      card.addEventListener('click', e => {
        if (!card.classList.contains('vcf-active')) {
          e.preventDefault();
          e.stopPropagation();
          goTo(i);
        }
      });
    });

    btnPrev?.addEventListener('click', () => goTo(active - 1));
    btnNext?.addEventListener('click', () => goTo(active + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

    let touchX = 0;
    scene.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    scene.addEventListener('touchend', e => {
      const dx = touchX - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 48) goTo(active + (dx > 0 ? 1 : -1));
    }, { passive: true });

    // מניעת מסך שחור בין לופים — מאפס 0.3 שניות לפני הסוף
    cards.forEach(card => {
      const video = card.querySelector('video');
      if (!video) return;
      video.addEventListener('timeupdate', () => {
        if (!isNaN(video.duration) && video.currentTime >= video.duration - 0.3) {
          video.currentTime = 0;
        }
      });
    });

    update(true);
  });
})();

/* ── 12. Video placeholder — ready for embed ── */
// To activate: replace the placeholder div with an iframe
// Example YouTube embed:
//   <iframe src="https://www.youtube.com/embed/YOUR_ID?autoplay=1" ...></iframe>
const playBtn = document.getElementById('play-btn');
if (playBtn) {
  playBtn.addEventListener('click', () => {
    // Pulse animation on click (until real video is added)
    playBtn.style.transform = 'scale(0.92)';
    setTimeout(() => { playBtn.style.transform = ''; }, 200);
  });
}

/* ── 13. Lazy Load Background Videos (Coverflow & Showreel) on Interaction ── */
let videosLoaded = false;
function loadVideos() {
  if (videosLoaded) return;
  videosLoaded = true;
  document.querySelectorAll('video[data-src]').forEach(video => {
    video.src = video.getAttribute('data-src');
    video.removeAttribute('data-src');
    video.load();
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {});
    }
  });
  ['scroll', 'mousemove', 'touchstart', 'click'].forEach(evt => {
    window.removeEventListener(evt, loadVideos);
  });
}
['scroll', 'mousemove', 'touchstart', 'click'].forEach(evt => {
  window.addEventListener(evt, loadVideos, { passive: true, once: true });
});

/* ── 13b. Lazy-load heavy below-the-fold videos shortly before they enter the viewport ── */
(function () {
  const lazyVideos = document.querySelectorAll('video[data-lazy-src]');

  if (!lazyVideos.length) return;

  function startVideo(video) {
    video.src = video.getAttribute('data-lazy-src');
    video.removeAttribute('data-lazy-src');
    video.load();
    const p = video.play();
    if (p !== undefined) p.catch(() => {});
  }

  if (!('IntersectionObserver' in window)) {
    lazyVideos.forEach(startVideo);
    return;
  }

  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        obs.unobserve(entry.target);
        startVideo(entry.target);
      }
    });
  }, { rootMargin: '400px 0px' });
  lazyVideos.forEach(v => io.observe(v));
})();

/* ── Video Mute/Unmute Helper ── */
function toggleMute(videoId, btn) {
  const video = document.getElementById(videoId);
  if (!video) return;

  const mutedSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
  const unmutedSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>';

  // Ensure lazy source is loaded if user clicks before observer fires
  const lazySrc = video.getAttribute('data-lazy-src') || video.getAttribute('data-src');
  if (lazySrc) {
    video.src = lazySrc;
    video.removeAttribute('data-lazy-src');
    video.removeAttribute('data-src');
    video.load();
  }

  // If unmuting this video, mute any other unmuted videos on the page
  if (video.muted) {
    document.querySelectorAll('video').forEach(other => {
      if (other !== video && !other.muted) {
        other.muted = true;
        const otherBtn = other.parentElement?.querySelector('.sound-toggle-btn, .tiktok-sound-btn, .wedding-sound-pill');
        if (otherBtn) otherBtn.innerHTML = mutedSvg;
      }
    });
  }

  video.muted = !video.muted;
  const p = video.play();
  if (p !== undefined) p.catch(() => {});

  if (btn) {
    btn.innerHTML = video.muted ? mutedSvg : unmutedSvg;
  }
}

/* ── Mac Download Modal Logic ── */
let macDownloadUrl = '';

function openMacDownloadModal(downloadUrl) {
  macDownloadUrl = downloadUrl;
  const modal = document.getElementById('mac-dl-modal');
  if (modal) {
    modal.classList.add('show');
    // Start the download automatically in the background
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = downloadUrl;
    document.body.appendChild(iframe);
    
    // Clean up iframe after a while
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 10000);
  }
}

function closeMacDownloadModal() {
  const modal = document.getElementById('mac-dl-modal');
  if (modal) {
    modal.classList.remove('show');
  }
}

function copyMacDlCode(triggerBtn) {
  const code = 'xattr -cr /Applications/clips.Draft.app && codesign --force --deep --sign - /Applications/clips.Draft.app';
  navigator.clipboard.writeText(code).then(() => {
    const btn = triggerBtn || document.getElementById('mac-dl-copy-btn');
    if (btn) {
      const originalText = btn.innerText;
      btn.innerText = 'הועתק!';
      btn.style.background = '#4ade80';
      btn.style.color = '#000';
      setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = 'rgba(255,255,255,0.1)';
        btn.style.color = '#fff';
      }, 2000);
    }
  }).catch(err => {
    console.error('Failed to copy text: ', err);
  });
}

/* ── Windows Download Modal Logic ── */
let winDownloadUrl = '';

function openWinDownloadModal(downloadUrl) {
  winDownloadUrl = downloadUrl;
  const modal = document.getElementById('win-dl-modal');
  if (modal) {
    modal.classList.add('show');
    // Start the download automatically in the background
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = downloadUrl;
    document.body.appendChild(iframe);
    
    // Clean up iframe after a while
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 10000);
  }
}

function closeWinDownloadModal() {
  const modal = document.getElementById('win-dl-modal');
  if (modal) {
    modal.classList.remove('show');
  }
}

/* ── Live TikTok Stats Sync (Real-time views, likes, comments, shares) ── */
(function () {
  const ttCards = document.querySelectorAll('.tiktok-card[data-tiktok-id]');
  if (!ttCards.length) return;

  function formatCompact(n) {
    if (typeof n !== 'number' || isNaN(n)) return null;
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(n);
  }

  let fetched = false;
  function syncTikTokStats() {
    if (fetched) return;
    fetched = true;
    ttCards.forEach((card, idx) => {
      const vidId = card.getAttribute('data-tiktok-id');
      if (!vidId) return;
      setTimeout(() => {
        fetch('https://www.tikwm.com/api/?url=https://www.tiktok.com/@clipsrevolution1/video/' + vidId)
          .then(r => r.json())
          .then(res => {
            const d = res && res.data;
            if (!d) return;
            const viewsEl = card.querySelector('.tt-views');
            const likesEl = card.querySelector('.tt-likes');
            const commentsEl = card.querySelector('.tt-comments');
            const sharesEl = card.querySelector('.tt-shares');
            if (viewsEl && d.play_count) viewsEl.textContent = formatCompact(d.play_count);
            if (likesEl && d.digg_count) likesEl.textContent = formatCompact(d.digg_count);
            if (commentsEl && d.comment_count !== undefined) commentsEl.textContent = formatCompact(d.comment_count);
            if (sharesEl && d.share_count !== undefined) sharesEl.textContent = formatCompact(d.share_count);
          })
          .catch(() => {});
      }, idx * 1100);
    });
  }

  const section = document.getElementById('tiktok');
  if (section && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        obs.disconnect();
        syncTikTokStats();
      }
    }, { rootMargin: '600px 0px' });
    obs.observe(section);
  } else {
    window.addEventListener('load', () => setTimeout(syncTikTokStats, 1500), { once: true });
  }
})();

/* ── Private Lessons Email Dialog ── */
(function () {
  function initPrivateLessonsDialog() {
    const openBtn = document.getElementById('open-private-lessons-btn');
    const dlg = document.getElementById('private-lessons-dialog');
    if (!openBtn || !dlg) return;

    const TO_EMAIL = '1clipsrevolution1@gmail.com';
    const SUBJECT = 'פנייה לשיעורים פרטיים - clips.Revolution';
    const form = document.getElementById('cr-lessons-form');
    const mailtoBtn = document.getElementById('cr-lessons-mailto');
    const copyBtn = document.getElementById('cr-lessons-copy');

    function buildBody() {
      const name = (form?.querySelector('input[name="name"]')?.value || '').trim();
      const phone = (form?.querySelector('input[name="phone"]')?.value || '').trim();
      const msg = (form?.querySelector('textarea[name="message"]')?.value || '').trim();
      const lines = ['היי צוות clips.Revolution,', ''];
      lines.push(msg || 'אשמח לקבל פרטים על שיעורים פרטיים 1 על 1 ביצירת סרטוני AI.');
      if (name || phone) lines.push('');
      if (name) lines.push('שם: ' + name);
      if (phone) lines.push('טלפון: ' + phone);
      return lines.join('\n');
    }

    openBtn.addEventListener('click', () => {
      if (!dlg.open) dlg.showModal();
    });

    // Safari fallback for closedby="any"
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      dlg.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e); });
      dlg.addEventListener('pointerup', (e) => { if (pressedOutside && isOutside(e)) dlg.close(); });
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const body = buildBody();
        const gmailUrl =
          'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(TO_EMAIL) +
          '&su=' + encodeURIComponent(SUBJECT) +
          '&body=' + encodeURIComponent(body);
        window.open(gmailUrl, '_blank', 'noopener,noreferrer');
        dlg.close();
      });
    }

    if (mailtoBtn) {
      mailtoBtn.addEventListener('click', () => {
        const body = buildBody();
        const mailtoUrl =
          'mailto:' + TO_EMAIL +
          '?subject=' + encodeURIComponent(SUBJECT) +
          '&body=' + encodeURIComponent(body);
        window.location.href = mailtoUrl;
        dlg.close();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const markCopied = () => {
          copyBtn.textContent = 'הועתק ✓';
          copyBtn.classList.add('is-copied');
          setTimeout(() => {
            copyBtn.textContent = 'העתק';
            copyBtn.classList.remove('is-copied');
          }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(TO_EMAIL).then(markCopied).catch(() => {});
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPrivateLessonsDialog);
  } else {
    initPrivateLessonsDialog();
  }
})();

/* ── Desktop Header Active Link Highlight ── */
(function () {
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav-link'));
  if (!navLinks.length) return;

  function setActive(id) {
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('data-section') === id);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const id = link.getAttribute('data-section');
      if (id) setActive(id);
    });
  });

  if ('IntersectionObserver' in window) {
    const sections = navLinks
      .map((l) => document.getElementById(l.getAttribute('data-section')))
      .filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => obs.observe(sec));
  }
})();

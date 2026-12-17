// Draw the line field only when its size or palette changes.
const canvas = document.querySelector('#about canvas');
const theme = document.querySelector('.theme');
const root = document.documentElement;

function drawWaves() {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {width, height, top} = canvas.getBoundingClientRect();
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.scale(scale, scale);

  const mobile = width <= 760;
  const anchor = document.querySelector('.portrait').getBoundingClientRect();
  // Align the mobile waves with the center of the responsive portrait.
  if (mobile) ctx.translate(0, anchor.top - top + anchor.height / 2 - 97);
  const center = anchor.left + anchor.width / 2;
  const start = mobile ? 0 : center - 610;
  const end = width + 1;
  const h = mobile ? 194 : height;
  const color = root.dataset.theme === 'dark' ? '110,174,255' : '52,119,237';
  const grad = ctx.createLinearGradient(start, 0, center, 0);
  grad.addColorStop(0, 'rgba(' + color + ',' + (mobile ? .28 : 0) + ')');
  grad.addColorStop(.43, 'rgba(' + color + ',.15)');
  grad.addColorStop(1, 'rgba(' + color + ',.40)');
  ctx.strokeStyle = grad;
  ctx.lineWidth = .82;

  // A pair of crossing ribbons sweeps through the portrait at any screen width.
  const span = mobile ? center : 400;
  const length = Math.max(end - center, span * .85);
  for (let i = 0; i <= 46; i++) {
    const t = i / 46;
    const y = h * (.50 + t * .25);
    ctx.beginPath();
    ctx.moveTo(start, h * (mobile ? .35 + t * .46 : 1.08 - t * .2));
    ctx.bezierCurveTo(center - span * .72, h * (mobile ? .8 : 1 - t * .1),
                      center - span * .53, h * (.56 + .59 * t), center, y);
    ctx.bezierCurveTo(center + length * .45, y - h * (.34 * t + .06),
                      center + length * .55, h * (1.05 - 1.18 * t),
                      center + length, h * (.32 + .22 * t));
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(start, h * (mobile ? .74 - .48 * t : .96 + .27 * t));
    ctx.bezierCurveTo(center - span * .56, h * 1.07, center - span * .33,
                      h * (.95 - .45 * t), center, h * (.61 - .23 * t));
    ctx.bezierCurveTo(center + length * .46, h * (.27 - .01 * t),
                      center + length * .68, h * (.18 + .86 * t),
                      center + length, h * (.82 - .24 * t));
    ctx.globalAlpha = .52;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

const language = document.querySelector('.language');
const viewer = document.querySelector('.viewer');
const preview = viewer.querySelector('.preview');
const topLink = document.querySelector('.to-top');
const progress = document.querySelector('.progress');
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
const isChinese = () => root.lang === 'zh-CN';
const translate = (en, zh) => isChinese() ? zh : en;

function save(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

function setTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
  theme.setAttribute('aria-label', translate('Dark mode', '深色模式'));
  theme.title = dark ? translate('Switch to light mode', '切换到浅色模式')
                     : translate('Switch to dark mode', '切换到深色模式');
  drawWaves();
}

function setLanguage(lang) {
  root.lang = lang;
  document.title = translate('Jihong Li · Nankai University', '李季鸿 · 南开大学');
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[name="description"]').content = translate(
    'Jihong Li (李季鸿), Ph.D. student at Nankai University. Research on visual generative models, multimodal large language models (MLLMs), and computational photography.',
    '李季鸿（Jihong Li），南开大学博士研究生，研究方向包括视觉生成模型、多模态大语言模型（MLLM）和计算摄影。'
  );
  document.querySelector('meta[property="og:description"]').content = translate(
    'Visual generative models, multimodal large language models (MLLMs), and computational photography at the π Research Group.',
    'π 研究组 · 视觉生成模型、多模态大语言模型（MLLM）与计算摄影'
  );
  document.querySelectorAll('[data-zh]').forEach(el => {
    el.dataset.en ??= el.textContent;
    el.textContent = translate(el.dataset.en, el.dataset.zh);
  });
  language.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.lang === lang));
  });
  document.querySelectorAll('a[title][href^="https://scholar.google.com/"]').forEach(link => {
    link.title = translate('Google Scholar', '谷歌学术');
  });
  document.querySelector('.brand').setAttribute('aria-label', translate('Jihong Li, home', '李季鸿，首页'));
  document.querySelector('nav').setAttribute('aria-label', translate('Main', '主导航'));
  document.querySelector('.portrait img').alt = translate('Jihong Li by the Shanghai waterfront', '李季鸿在上海外滩');
  document.querySelector('meta[property="og:image:alt"]').content = document.querySelector('.portrait img').alt;
  document.querySelector('.figure img').alt = translate('Examples of grounding, perception and reasoning annotations from ViDA-UGC', 'ViDA-UGC 中的区域定位、感知与推理标注示例');
  document.querySelector('.comparison img').alt = translate('Enhanced coral reef rendered by 3D-USE', '3D-USE 增强后的珊瑚礁');
  document.querySelector('.before').alt = translate('Stage 1 reconstruction of the same coral reef', '第一阶段重建的同一处珊瑚礁');
  document.querySelector('.expand').setAttribute('aria-label', translate('Enlarge comparison', '放大对比图'));
  topLink.setAttribute('aria-label', translate('Back to top', '返回顶部'));
  topLink.title = topLink.getAttribute('aria-label');
  viewer.setAttribute('aria-label', translate('Image preview', '图片预览'));
  viewer.querySelector('.close').setAttribute('aria-label', translate('Close', '关闭'));
  updateComparison(slider);
  updatePlaybackButton();
  setTheme(root.dataset.theme === 'dark');
  markSection();
}

function markSection() {
  const limit = root.scrollHeight - innerHeight;
  const fraction = limit > 0 ? Math.max(0, Math.min(scrollY / limit, 1)) : 0;
  progress.style.transform = 'scaleX(' + fraction + ')';
  topLink.hidden = scrollY < 60;
  const threshold = document.querySelector('header').offsetHeight + 65;
  let active = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= threshold) active = i;
  });
  if (limit > 0 && scrollY >= limit - 2) {
    // Several sections can share the final scroll position on a tall display.
    const requested = links.findIndex(link => link.hash === location.hash);
    active = requested >= active ? requested : links.length - 1;
  }
  links.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

const slider = document.querySelector('.comparison input');
const expand = document.querySelector('.expand');
const comparison = slider.parentElement;
const video = document.createElement('video');
video.muted = video.loop = video.playsInline = true;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let playbackEnabled = !reducedMotion.matches && !navigator.connection?.saveData;
let visible = false;
let display = comparison;

// Both views are encoded side by side so even a paused frame stays aligned.
function drawComparison() {
  if (video.readyState < 2 || video.error) return;
  const surface = display.querySelector('canvas');
  const w = video.videoWidth / 2;
  const h = video.videoHeight;
  if (surface.width !== w || surface.height !== h) {
    surface.width = w;
    surface.height = h;
  }
  const ctx = surface.getContext('2d');
  const split = Math.round(w * slider.valueAsNumber / 100);
  if (split) ctx.drawImage(video, 0, 0, split, h, 0, 0, split, h);
  if (split < w) ctx.drawImage(video, w + split, 0, w - split, h, split, 0, w - split, h);
  surface.hidden = false;
}

function updatePlaybackButton() {
  const button = display.querySelector('.playback');
  button.hidden = !!video.error || !video.canPlayType('video/mp4');
  button.classList.toggle('playing', !video.paused);
  button.title = video.paused ? translate('Play comparison', '播放对比视频')
                              : translate('Pause comparison', '暂停对比视频');
  button.setAttribute('aria-label', button.title);
}

function syncPlayback() {
  const inView = viewer.open ? display !== comparison : visible;
  if (playbackEnabled && inView && !document.hidden && !video.error) {
    if (!video.src) video.src = comparison.dataset.video;
    video.play().catch(updatePlaybackButton);
  } else {
    video.pause();
  }
  updatePlaybackButton();
}

let frameId;
function renderFrame() {
  drawComparison();
  if (video.paused || video.error) return;
  frameId = video.requestVideoFrameCallback?.(renderFrame) ?? requestAnimationFrame(renderFrame);
}
video.addEventListener('playing', updatePlaybackButton);
video.addEventListener('play', renderFrame);
video.addEventListener('pause', () => {
  if (video.cancelVideoFrameCallback) video.cancelVideoFrameCallback(frameId);
  else cancelAnimationFrame(frameId);
  updatePlaybackButton();
});
video.addEventListener('error', () => {
  document.querySelectorAll('.comparison canvas').forEach(el => { el.hidden = true; });
  updatePlaybackButton();
});
document.addEventListener('click', event => {
  if (!event.target.closest('.playback')) return;
  playbackEnabled = video.paused;
  syncPlayback();
});
new IntersectionObserver(([entry]) => {
  visible = entry.intersectionRatio >= 0.2;
  syncPlayback();
}, {threshold: 0.2}).observe(comparison);
document.addEventListener('visibilitychange', syncPlayback);
reducedMotion.addEventListener('change', () => {
  playbackEnabled = !reducedMotion.matches && !navigator.connection?.saveData;
  syncPlayback();
});

function updateComparison(input) {
  input.parentElement.style.setProperty('--split', input.value + '%');
  input.setAttribute('aria-label', translate('Compare Stage 1 on the left with 3D-USE on the right', '左侧为第一阶段，右侧为 3D-USE'));
  const left = input.valueAsNumber;
  if (input === slider) {
    drawComparison();
  } else {
    // Hide a method label before the divider crosses it.
    const width = input.parentElement.clientWidth;
    const split = width * left / 100;
    input.parentElement.dataset.edge = split < 90 ? 'left' : width - split < 90 ? 'right' : '';
  }
  input.setAttribute('aria-valuetext', translate(
    `Stage 1: ${left}%, 3D-USE: ${100 - left}%`,
    `第一阶段占 ${left}%，3D-USE 占 ${100 - left}%`
  ));
}
slider.addEventListener('input', () => updateComparison(slider));
new ResizeObserver(() => {
  if (display !== comparison) updateComparison(display.querySelector('input'));
}).observe(preview);

function showPreview(content) {
  preview.replaceChildren(content);
  viewer.showModal();
  syncPlayback();
}
for (const link of document.querySelectorAll('.portrait, .figure')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const img = link.querySelector('img').cloneNode();
    img.loading = 'eager';
    img.src = link.href;
    img.removeAttribute('width');
    img.removeAttribute('height');
    showPreview(img);
  });
}
viewer.addEventListener('click', event => {
  if (event.target === viewer || event.target.closest('.close')) viewer.close();
});
viewer.addEventListener('close', () => {
  if (viewer.open) return;
  display = comparison;
  preview.replaceChildren();
  drawComparison();
  syncPlayback();
});

// A tap opens the viewer. A horizontal drag adjusts the comparison in place.
let dragStart = null;
let dragged = false;
expand.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  dragged = false;
  dragStart = event.clientX;
  expand.setPointerCapture(event.pointerId);
});
expand.addEventListener('pointermove', event => {
  if (dragStart === null || !expand.hasPointerCapture(event.pointerId)) return;
  if (!dragged && Math.abs(event.clientX - dragStart) < 5) return;
  dragged = true;
  const box = expand.getBoundingClientRect();
  slider.value = (event.clientX - box.left) * 100 / box.width;
  updateComparison(slider);
});
expand.addEventListener('lostpointercapture', () => { dragStart = null; });
expand.addEventListener('click', event => {
  if (dragged && event.detail > 0) return;
  const enlarged = slider.parentElement.cloneNode(true);
  enlarged.querySelector('.expand').remove();
  display = enlarged;
  drawComparison();
  enlarged.querySelectorAll('img[data-full]').forEach(img => {
    if (!enlarged.querySelector('canvas').hidden) return;
    img.loading = 'eager';
    img.src = img.dataset.full;
  });
  const control = enlarged.querySelector('input');
  control.value = slider.value;
  control.addEventListener('input', () => {
    slider.value = control.value;
    updateComparison(slider);
    updateComparison(control);
  });
  showPreview(enlarged);
});

// Only offer first-author sorting when both authorship groups are represented.
const papers = [...document.querySelectorAll('.publication')];
const first = paper => paper.dataset.firstAuthor === 'Jihong Li';
if (papers.some(first) && papers.some(paper => !first(paper))) {
  const sort = document.createElement('button');
  sort.textContent = 'Show my first-author papers first';
  sort.dataset.zh = '优先显示我作为第一作者的论文';
  sort.setAttribute('aria-pressed', 'false');
  document.querySelector('#publications h2').after(sort);
  sort.addEventListener('click', () => {
    const prioritize = sort.getAttribute('aria-pressed') === 'false';
    sort.setAttribute('aria-pressed', String(prioritize));
    papers.sort((a, b) => (prioritize && first(b) - first(a)) || b.dataset.date.localeCompare(a.dataset.date));
    document.querySelector('#publications').append(...papers);
  });
}

let initialLanguage = 'en';
try {
  if (localStorage.getItem('language') === 'zh-CN') initialLanguage = 'zh-CN';
  root.dataset.theme = localStorage.getItem('theme') || 'light';
} catch {}
language.hidden = theme.hidden = expand.hidden = slider.hidden = false;
setLanguage(initialLanguage);
language.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  setLanguage(button.lang);
  save('language', root.lang);
});
theme.addEventListener('click', () => {
  setTheme(root.dataset.theme !== 'dark');
  save('theme', root.dataset.theme);
});
new ResizeObserver(drawWaves).observe(canvas);
new ResizeObserver(markSection).observe(document.body);
window.addEventListener('scroll', markSection, {passive: true});
window.addEventListener('hashchange', markSection);
window.addEventListener('resize', markSection);
window.addEventListener('pageshow', markSection);

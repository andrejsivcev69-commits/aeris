const $ = selector => document.querySelector(selector);
const cards = [...document.querySelectorAll('.project')];
const caption = $('.caption');
const project = $('#case');
const brief = $('#brief');
const menu = $('.menu');
const stories = [
  [
    'На лесном склоне сохранили взрослые сосны. Путь к дому разбили на широкие ступени из известняка. В просветах между деревьями устроили площадки, где можно остановиться с чашкой кофе.',
    'В тени под кронами посадили хосты и папоротники. Вдоль лестницы оставили место для щучки дернистой. К вечеру её метёлки ловят последние лучи солнца.'
  ],
  [
    'От террасы к берёзовой роще протянули узкий прямоугольный пруд. Деревянный настил огибает ствол дерева, а из шезлонгов видны отражения крон в воде.',
    'Берег со стороны дома оставили открытым. На дальнем краю высадили ирисы и осоки, а белые гортензии вдоль границы участка прикрывают соседский забор.'
  ],
  [
    'Через открытый солнечный участок проложили извилистую гравийную дорожку. Она ведёт к каменной скамье под берёзами. Из-за поворота каждый раз видна новая часть цветника.',
    'В начале лета цветёт шалфей, в июле к нему присоединяется эхинацея. Сухие соцветия злаков оставляем до весны, чтобы сад сохранял силуэт и под снегом.'
  ]
];
// Reveal content once, keeping the page visible without motion or JS.
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
if ('IntersectionObserver' in window && motion.matches) {
  const reveals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('waiting');
      entry.target.classList.add('arriving');
      reveals.unobserve(entry.target);
    }
  }, {rootMargin:'0px 0px -3% 0px'});
  document.querySelectorAll('#projects h2, .project, #services h2, details, #studio > *, footer .split').forEach(item => {
    if (item.getBoundingClientRect().top < innerHeight) return;
    item.classList.add('waiting');
    reveals.observe(item);
  });
  motion.addEventListener('change', () => {
    reveals.disconnect();
    document.querySelectorAll('.waiting, .arriving').forEach(item => item.classList.remove('waiting', 'arriving'));
  }, {once:true});
}

function showProject(index) {
  const card = cards[index];
  const img = card.querySelector('img');
  $('.case-img').src = img.src;
  $('.case-img').alt = img.alt;
  $('#case .meta').textContent = card.querySelector('.meta').textContent;
  $('#case-name').textContent = card.querySelector('.name').textContent;
  $('.idea').textContent = stories[index][0];
  $('.plants').textContent = stories[index][1];
  project.showModal();
  project.scrollTop = 0;
}
cards.forEach((card, i) => card.onclick = () => showProject(i));
caption.onclick = () => showProject(0);

function toggleMenu(open) { menu.setAttribute('aria-expanded', String(open)); }
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
$('header').addEventListener('focusout', e => {
  if (!$('header').contains(e.relatedTarget)) toggleMenu(false);
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
});
const form = $('form');
const result = $('.result');
const output = $('.result textarea');
const statusText = $('.result [role=status]');
let inspiration = '';
function edit() {
  form.hidden = false;
  result.hidden = true;
  statusText.textContent = '';
  brief.scrollTop = 0;
}
document.querySelectorAll('[data-brief]').forEach(button => {
  button.onclick = () => {
    inspiration = project.open ? $('#case-name').textContent : '';
    if (project.open) project.close();
    edit();
    brief.showModal();
  };
});
form.onsubmit = e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  output.value = [
    'Здравствуйте! Хочу обсудить проект сада.',
    'Место: ' + data.location.trim(),
    'Площадь участка в сотках: ' + data.size,
    'Услуга: ' + data.service,
    inspiration && 'Ориентир — проект «' + inspiration + '».',
    data.wishes.trim() && 'Пожелания: ' + data.wishes.trim()
  ].filter(Boolean).join('\n');
  $('.result a').href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(output.value);
  form.hidden = true;
  result.hidden = false;
  brief.scrollTop = 0;
  $('.copy').focus();
};
$('.edit').onclick = () => { edit(); form.elements.location.focus(); };
$('.copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    statusText.textContent = 'Текст скопирован';
  } catch {
    output.focus();
    output.select();
    statusText.textContent = 'Скопируйте выделенный текст';
  }
};

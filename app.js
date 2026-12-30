"use strict";

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const profile = window.portfolio;

document.title = profile.name + " — веб-дизайнер и разработчик";
$$("[data-name]").forEach(node => node.textContent = profile.name);
$("[data-status]").textContent = profile.status;
$("[data-intro]").textContent = profile.intro;
$$(".bio p").forEach((node, index) => node.textContent = profile.about[index]);

const menu = $(".menu");
function toggleMenu(show) {
  menu.setAttribute("aria-expanded", String(show));
  $("#nav").classList.toggle("shown", show);
  if (show) $("#nav a").focus({preventScroll: true});
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("#nav").classList.contains("shown")) {
    toggleMenu(false);
    menu.focus();
  }
});
$("header").addEventListener("focusout", event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) toggleMenu(false);
});
matchMedia("(min-width:961px)").addEventListener("change", () => toggleMenu(false));
function markSection() {
  const section = ["#services", "#about", "#work"].find(id => $(id).getBoundingClientRect().top <= 90) || "#top";
  for (const link of $$("#nav a")) {
    if (link.hash === section) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", markSection, {passive: true});

const still = matchMedia("(prefers-reduced-motion: reduce)");
const observer = "IntersectionObserver" in window && new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.replace("waiting", "arriving");
    observer.unobserve(entry.target);
  });
}, {rootMargin: "0px 0px 24px"});
function reveal(node) {
  if (still.matches || !observer || node.hidden) return;
  if (node.getBoundingClientRect().top < innerHeight) node.classList.add("arriving");
  else {
    node.classList.add("waiting");
    observer.observe(node);
  }
}
still.addEventListener("change", () => {
  if (observer) observer.disconnect();
  $$(".waiting,.arriving").forEach(node => node.classList.remove("waiting", "arriving"));
});

const viewer = $("#viewer");
const stage = $(".stage");
const switchers = $$(".switch button");
function changeSize(mobile) {
  stage.classList.toggle("mobile", mobile);
  switchers.forEach((button, i) => button.setAttribute("aria-pressed", String(i === Number(mobile))));
}
switchers.forEach((button, index) => button.onclick = () => changeSize(index === 1));
matchMedia("(max-width:740px)").addEventListener("change", () => changeSize(false));
function showProject(project) {
  $("#project-title").textContent = project.title;
  $(".toolbar a").href = project.src;
  const frame = document.createElement("iframe");
  frame.src = project.src;
  frame.title = project.title + " — " + project.type;
  changeSize(false);
  stage.replaceChildren(frame);
  viewer.showModal();
}
viewer.addEventListener("close", () => stage.replaceChildren());
window.addEventListener("message", event => {
  if (viewer.open && event.source === stage.firstElementChild?.contentWindow && event.data === "back-to-work") viewer.close();
});

const featured = 3;
const cards = profile.projects.map((project, index) => {
  const card = $("#card").content.firstElementChild.cloneNode(true);
  card.href = project.src;
  card.querySelector("h3").textContent = project.title;
  card.querySelector("p").textContent = project.type;
  const img = card.querySelector("img");
  img.src = project.image;
  if (index < featured) img.loading = "eager";
  card.hidden = index >= featured;
  card.style.setProperty("--delay", (index % 3) * .065 + "s");
  card.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showProject(project);
  });
  $("#projects").append(card);
  return card;
});
const all = $(".all");
all.hidden = cards.length <= featured;
function displayAll(show) {
  all.setAttribute("aria-expanded", String(show));
  all.querySelector("span").textContent = show ? "Свернуть" : "Все работы";
  $("#work h2").textContent = show ? "Все работы" : "Избранные работы";
  cards.slice(featured).forEach(card => {
    card.hidden = !show;
    if (show) reveal(card);
  });
}
all.onclick = () => {
  const show = all.getAttribute("aria-expanded") !== "true";
  displayAll(show);
  if (show && cards[featured].getBoundingClientRect().top > innerHeight - 80) {
    const mobile = matchMedia("(max-width:740px)").matches;
    (mobile ? cards[featured] : $("#work")).scrollIntoView({block: "start"});
    if (mobile) cards[featured].focus({preventScroll: true});
  }
};
[...cards, ...$$(".split>*,.call")].forEach(reveal);
markSection();

const film = $("#film");
const video = $("video");
$(".reel-button").onclick = () => {
  film.showModal();
  video.currentTime = 0;
  video.play().catch(() => video.focus());
};
film.addEventListener("close", () => video.pause());

for (const modal of $$("dialog")) {
  modal.querySelector(".close").onclick = () => modal.close();
  modal.addEventListener("click", event => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  });
}

const brief = $("#brief");
const form = $("#brief form");
const output = $(".result");
const email = profile.email.trim();
if (email) {
  $("#email").hidden = false;
  $("#email").textContent = email;
  $("#email").href = "mailto:" + email;
  $(".hint").textContent = "Готовый бриф можно открыть в почтовом приложении, скопировать или скачать.";
}
function edit() {
  $("#brief-name").textContent = "Обсудить проект";
  form.hidden = false;
  output.hidden = true;
  $(".feedback").textContent = "";
  brief.scrollTop = 0;
}
for (const button of $$("[data-brief]")) {
  button.setAttribute("aria-haspopup", "dialog");
  button.onclick = () => {
    edit();
    brief.showModal();
  };
}
$("#back").onclick = () => {
  edit();
  form.elements.task.focus();
};
for (const field of [form.elements.contact, form.elements.task]) {
  field.oninput = () => field.setCustomValidity(field.value.trim() ? "" : "Заполни это поле.");
}
form.onsubmit = event => {
  event.preventDefault();
  const data = new FormData(form);
  const title = data.get("service");
  const text = [title, data.get("task").trim(), "Для связи — " + data.get("contact").trim()].join("\n\n");
  $("pre").textContent = text;
  $("#save").href = "data:text/plain;charset=utf-8," + encodeURIComponent("\uFEFF" + text);
  if (email) {
    $("#send").hidden = false;
    $("#send").href = "mailto:" + email + "?subject=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(text);
  }
  $("#brief-name").textContent = "Бриф готов";
  form.hidden = true;
  output.hidden = false;
  brief.scrollTop = 0;
  $("pre").focus();
};
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("pre").textContent);
    $(".feedback").textContent = "Бриф скопирован.";
  } catch {
    const selection = getSelection();
    selection.selectAllChildren($("pre"));
    $(".feedback").textContent = document.execCommand("copy") ? "Бриф скопирован." : "Текст выделен. Выбери «Копировать» в меню.";
  }
};

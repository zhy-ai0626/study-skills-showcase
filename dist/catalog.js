const icons = {
  file: '<path d="M7 3h7l4 4v14H6V3h1Z"/><path d="M14 3v5h5M9 12h6m-6 4h6"/>',
  notebook: '<rect x="6" y="3" width="14" height="18" rx="2"/><path d="M4 7h4m-4 5h4m-4 5h4m4-9h5m-5 4h5"/>',
  network: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4m-6 4v-4h12v4"/>',
  cards: '<rect x="7" y="6" width="14" height="13" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2h10v1m-4 7h6m-6 4h4"/>',
  pencil: '<path d="M4 20h4L20 8l-4-4L4 16zM13.5 6.5l4 4M4 16l4 4"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.3 5.7L8 16l2.3-5.7L16 8Z"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
};

const grid = document.querySelector("#skill-grid");
const template = document.querySelector("#skill-card");
const search = document.querySelector("#search");
const filters = [...document.querySelectorAll("[data-filter]")];
const dialog = document.querySelector("#quick-dialog");
const platforms = [...dialog.querySelectorAll(".quick-platform")];
const showInstallGuide = mountInstallGuide(dialog.querySelector("#quick-install-guide"));
let category = "all";
let activeSkill;

function makeCard(skill) {
  const card = template.content.cloneNode(true);
  card.querySelector(".skill-card").classList.add(`theme-${skill.category}`);
  card.querySelector(".card-icon").innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[skill.icon]}</svg>`;
  card.querySelector(".card-category").textContent = categories[skill.category];
  card.querySelector(".card-name").textContent = skill.name;
  card.querySelector(".card-id").textContent = skill.id;
  card.querySelector(".card-description").textContent = skill.description;
  const quickStart = card.querySelector(".card-quick");
  quickStart.setAttribute("aria-label", `${skill.name} · 快速上手`);
  quickStart.addEventListener("click", () => openQuickStart(skill));
  const details = card.querySelector(".card-view");
  details.href = skillDetailUrl(skill);
  details.setAttribute("aria-label", `${skill.name} · 查看详情`);
  const source = card.querySelector(".github-link");
  source.href = githubUrl(skill);
  source.setAttribute("aria-label", `在 GitHub 查看${skill.name}`);
  return card;
}

function renderCatalog() {
  const tokens = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = skills.filter((skill) => {
    const canShow = category === "all" || skill.category === category;
    const text = [
      skill.id, skill.name, categories[skill.category], skill.description,
      skill.use, skill.input, skill.output, skill.keywords,
    ].join(" ").toLowerCase();
    return canShow && tokens.every((token) => text.includes(token));
  });
  grid.replaceChildren(...matches.map(makeCard));
  document.querySelector("#result-count").textContent = `${matches.length} 个 Skill`;
  document.querySelector("#empty").hidden = matches.length > 0;
}

function setCategory(nextCategory) {
  category = nextCategory;
  for (const button of filters) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  }
  const url = new URL(location.href);
  if (category === "all") url.searchParams.delete("category");
  else url.searchParams.set("category", category);
  if (url.href !== location.href) history.replaceState(null, "", url);
  renderCatalog();
}

function openQuickStart(skill) {
  activeSkill = skill;
  document.querySelector("#quick-title").textContent = skill.name;
  document.querySelector("#quick-id").textContent = skill.id;
  showInstallGuide(skill);
  document.querySelector("#quick-install-page").href = `install.html?skill=${encodeURIComponent(skill.id)}#skill-install`;
  const archiveUrl = skillArchiveUrl(skill);
  const { pluginFolder } = sources[skill.source];
  for (const platform of platforms) {
    platform.open = false;
    platform.querySelector(".quick-archive").href = archiveUrl;
    platform.querySelector(".quick-source-path").textContent = extractedSkillFolder(skill);
    platform.querySelector(".quick-manual-install").hidden = Boolean(pluginFolder);
    const pluginInstall = platform.querySelector(".quick-plugin-install");
    pluginInstall.hidden = !pluginFolder;
    pluginInstall.textContent = pluginFolder
      ? `保留整个 ${pluginFolder} 目录及共享脚本。Claude Code 使用上方插件安装命令。`
      : "";
  }
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

for (const button of filters) {
  button.addEventListener("click", () => setCategory(button.dataset.filter));
}
search.addEventListener("input", renderCatalog);
document.querySelector("#reset").addEventListener("click", () => {
  search.value = "";
  setCategory("all");
  search.focus();
});

dialog.addEventListener("close", () => {
  const url = new URL(location.href);
  if (activeSkill && findSkill(url.searchParams.get("start")) === activeSkill) {
    url.searchParams.delete("start");
    history.replaceState(null, "", url);
  }
});

const params = new URLSearchParams(location.search);
const previousDetail = findSkill(params.get("skill"));
if (previousDetail) {
  location.replace(skillDetailUrl(previousDetail));
} else {
  const requestedCategory = params.get("category");
  setCategory(Object.hasOwn(categories, requestedCategory) ? requestedCategory : "all");
  const linkedQuickStart = findSkill(params.get("start"));
  if (linkedQuickStart) openQuickStart(linkedQuickStart);
}

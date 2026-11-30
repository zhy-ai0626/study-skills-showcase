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
const agentOptions = [...dialog.querySelectorAll('input[name="quick-agent"]')];
const osOptions = [...dialog.querySelectorAll('input[name="quick-os"]')];
const manualInstall = dialog.querySelector("#quick-manual");
const copyResets = [...dialog.querySelectorAll("[data-copy-target]")].map(bindQuickCopy);
const manualPaths = {
  "claude-code": { windows: "%USERPROFILE%\\.claude\\skills\\", macos: "~/.claude/skills/" },
  codex: { windows: "%USERPROFILE%\\.agents\\skills\\", macos: "~/.agents/skills/" },
  dsh: { windows: ".dsh/skills/", macos: ".dsh/skills/" },
};
let category = "all";
let activeSkill;

function makeCard(skill) {
  const card = template.content.cloneNode(true);
  const article = card.querySelector(".skill-card");
  article.classList.add(`theme-${skill.category}`);
  if (skill.featured) {
    article.id = "flow";
    article.classList.add("featured-skill");
  }
  card.querySelector(".card-icon").innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[skill.icon]}</svg>`;
  card.querySelector(".card-category").textContent = skill.featured ? "整套流程" : categories[skill.category];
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
  source.href = skillSourceUrl(skill);
  if (sources[skill.source].archive) {
    source.textContent = "下载 Skill ZIP";
    source.removeAttribute("target");
    source.download = "";
  } else {
    source.setAttribute("aria-label", `在 GitHub 查看${skill.name}`);
  }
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

function bindQuickCopy(button) {
  const target = dialog.querySelector(`#${button.dataset.copyTarget}`);
  const status = button.closest(".quick-copy-panel").querySelector(".copy-status");
  const label = button.getAttribute("aria-label");
  let timer;
  let attempt = 0;

  function reset() {
    attempt += 1;
    clearTimeout(timer);
    button.textContent = "复制";
    button.setAttribute("aria-label", label);
    status.textContent = "";
  }

  button.addEventListener("click", async () => {
    reset();
    const currentAttempt = attempt;
    try {
      await navigator.clipboard.writeText(target.textContent);
      if (!dialog.open || currentAttempt !== attempt) return;
      button.textContent = "已复制";
      button.setAttribute("aria-label", `已${label}`);
      timer = setTimeout(reset, 1800);
    } catch {
      if (!dialog.open || currentAttempt !== attempt) return;
      target.focus();
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(target);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "无法自动复制，已选中文字，请手动复制。";
    }
  });
  return reset;
}

function quickTerminalCommand(template, skillId, agent) {
  const command = template.replace("{skill}", skillId);
  if (command.startsWith("npx skills add ")) {
    const selectSkill = template.includes("{skill}") ? "" : ` --skill ${skillId}`;
    return `${command}${selectSkill} -a ${agent}`;
  }
  if (command.startsWith("gh skill install ")) return `${command} --agent ${agent}`;
  return command;
}

function renderQuickManualPath() {
  const agent = agentOptions.find((option) => option.checked).value;
  const os = osOptions.find((option) => option.checked).value;
  dialog.querySelector("#quick-destination-prefix").textContent = agent === "dsh" ? "当前项目根目录下的" : "";
  dialog.querySelector("#quick-destination").textContent = manualPaths[agent]?.[os] ?? "";
}

function renderQuickInstall(skill) {
  const selected = agentOptions.find((option) => option.checked);
  const agent = selected.value;
  const isWorkBuddy = agent === "workbuddy";
  const source = sources[skill.source];
  const assisted = dialog.querySelector("#quick-assisted");
  const terminal = dialog.querySelector("#quick-terminal");
  assisted.hidden = isWorkBuddy;
  manualInstall.hidden = isWorkBuddy;
  dialog.querySelector("#quick-workbuddy").hidden = !isWorkBuddy;
  dialog.querySelector("#quick-prompt-label").textContent = `复制这句话，发给 ${selected.labels[0].textContent}`;
  const url = document.createElement("code");
  url.textContent = skillInstallSource(skill);
  const keepPlugin = source.pluginFolder
    ? `它属于 ${source.repo} 插件，请一并保留 ${source.pluginFolder} 和共享脚本。`
    : "";
  dialog.querySelector("#quick-install-prompt").replaceChildren(
    `帮我安装 ${skill.id} 这个 Skill：`, url,
    `。请保留整个文件夹（SKILL.md 和随附文件），装好后告诉我怎么用。${keepPlugin}`,
  );

  const entry = isWorkBuddy ? undefined : source.installCommands.find(({ agents }) => agents.includes(agent));
  terminal.hidden = !entry;
  terminal.querySelector("code").textContent = entry ? quickTerminalCommand(entry.command, skill.id, agent) : "";
  const note = terminal.querySelector("#quick-command-note");
  const detail = entry?.agents.length === 1 ? entry.detail : "";
  note.textContent = detail ?? "";
  note.hidden = !detail;
  renderQuickManualPath();
  copyResets.forEach((reset) => reset());
}

function openQuickStart(skill) {
  activeSkill = skill;
  dialog.querySelector("#quick-title").textContent = skill.name;
  dialog.querySelector("#quick-description").textContent = skill.description;
  dialog.querySelector("#quick-example").textContent = skill.prompt;
  dialog.querySelector("#quick-install-page").href = `install.html?skill=${encodeURIComponent(skill.id)}#skill-install`;
  dialog.querySelector("#quick-detail-page").href = skillDetailUrl(skill);

  const { archive, pluginFolder } = sources[skill.source];
  const archiveUrl = skillArchiveUrl(skill);
  const folder = extractedSkillFolder(skill);
  const packageNote = dialog.querySelector("#quick-package-note");
  packageNote.hidden = !archive;
  packageNote.textContent = archive ? sources[skill.source].installNote : "";
  dialog.querySelector("#quick-workbuddy-repack").hidden = Boolean(archive);
  dialog.querySelector("#quick-workbuddy-direct").hidden = !archive;
  for (const link of dialog.querySelectorAll(".quick-archive")) {
    link.href = archiveUrl;
    link.textContent = archive ? "下载 Skill ZIP" : "下载仓库 ZIP";
    link.toggleAttribute("download", Boolean(archive));
  }
  for (const path of dialog.querySelectorAll(".quick-source-path")) path.textContent = folder;
  for (const rename of dialog.querySelectorAll(".quick-rename")) {
    rename.hidden = Boolean(skillFolder(skill));
    rename.textContent = `将文件夹名改为 ${skill.id}。`;
  }
  for (const note of dialog.querySelectorAll(".quick-plugin-note")) {
    note.hidden = !pluginFolder;
    const inWorkBuddy = Boolean(note.closest("#quick-workbuddy"));
    note.textContent = !pluginFolder ? ""
      : inWorkBuddy
        ? `注意：这个 Skill 要用 ${pluginFolder} 里的共享脚本，单独上传后部分功能可能用不了。更稳妥的是在 Claude Code 里用插件命令安装。`
        : `请同时保留完整的 ${pluginFolder} 插件目录和共享脚本。`;
  }
  manualInstall.open = false;
  renderQuickInstall(skill);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

let savedAgent;
try {
  savedAgent = localStorage.getItem("quickstart_agent");
} catch {
  // The picker still works when browser storage is blocked.
}
(agentOptions.find((option) => option.value === savedAgent) ?? agentOptions[0]).checked = true;
const initialOS = /Windows/i.test(navigator.userAgent) ? "windows" : "macos";
osOptions.find((option) => option.value === initialOS).checked = true;
for (const option of agentOptions) {
  option.addEventListener("change", () => {
    try {
      localStorage.setItem("quickstart_agent", option.value);
    } catch {
      // Keep the selection for the current page even without storage.
    }
    renderQuickInstall(activeSkill);
  });
}
for (const option of osOptions) option.addEventListener("change", renderQuickManualPath);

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

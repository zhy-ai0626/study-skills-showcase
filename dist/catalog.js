const grid = document.querySelector("#skill-grid");
const template = document.querySelector("#skill-card");
const search = document.querySelector("#search");
const filters = [...document.querySelectorAll("[data-filter]")];
const dialog = document.querySelector("#quick-dialog");
const agentOptions = [...dialog.querySelectorAll('input[name="quick-agent"]')];
const osOptions = [...dialog.querySelectorAll('input[name="quick-os"]')];
const manualInstall = dialog.querySelector("#quick-manual");
const workBuddyImport = dialog.querySelector("#quick-workbuddy");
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
  const icon = skill.featured ? "flow" : skill.category === "translate" ? "translate" : skill.icon;
  card.querySelector(".skill-icon use").setAttribute("href", `assets/study-icons.svg#${icon}`);
  const trial = card.querySelector(".card-try");
  if (skill.online && trial) {
    trial.hidden = false;
    trial.href += `?skill=${encodeURIComponent(skill.id)}`;
    trial.setAttribute("aria-label", `${skill.name} · 在线使用`);
  }
  if (skill.featured) {
    article.id = "flow";
    article.classList.add("featured-skill");
  }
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
  const terminal = dialog.querySelector("#quick-terminal");
  manualInstall.hidden = isWorkBuddy;
  workBuddyImport.hidden = !isWorkBuddy;
  dialog.querySelector("#quick-workbuddy-verify").hidden = !isWorkBuddy;
  const guideSection = isWorkBuddy ? "workbuddy" : "skill-install";
  dialog.querySelector("#quick-install-page").href = `install.html?skill=${encodeURIComponent(skill.id)}#${guideSection}`;
  dialog.querySelector("#quick-prompt-label").textContent = `复制这句话，发给 ${selected.labels[0].textContent}`;
  const url = document.createElement("code");
  const layout = skillLayoutNote(skill);
  const prompt = dialog.querySelector("#quick-install-prompt");
  if (isWorkBuddy) {
    url.textContent = source.archive ? skillInstallSource(skill) : `https://github.com/${source.repo}.git`;
    const fetchSource = source.archive ? "下载并解压技能 ZIP" : "克隆仓库";
    const folder = skillFolder(skill);
    const checkout = source.archive ? "" : `请检出提交 ${source.ref}，技能目录为${folder ? ` ${folder}/` : "仓库根目录"}。`;
    prompt.replaceChildren(
      `请帮我在 WorkBuddy 安装 ${skill.id}。${fetchSource} `, url,
      `。${checkout}将含 SKILL.md 和随附文件的完整技能目录装到 WorkBuddy 用户级技能目录（macOS 为 ~/.workbuddy-ai/skills/）。${layout}已有同名技能时先备份，按 README 或 SKILL.md 补齐依赖。装好后确认 WorkBuddy 已识别，并告诉我怎么调用。`,
    );
  } else {
    url.textContent = skillInstallSource(skill);
    prompt.replaceChildren(
      `帮我安装 ${skill.id} 这个 Skill：`, url,
      `。请安装 SKILL.md 和随附文件，已有安装时先备份。${layout}装好后告诉我怎么用。`,
    );
  }

  const packageNote = dialog.querySelector("#quick-package-note");
  const installNote = source.archive || source.pluginFolder || isWorkBuddy ? source.installNote : "";
  packageNote.hidden = !installNote;
  packageNote.textContent = installNote ?? "";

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
  dialog.querySelector("#quick-detail-page").href = skillDetailUrl(skill);

  const { archive, pluginFolder } = sources[skill.source];
  const layout = skillLayoutNote(skill);
  const archiveUrl = skillArchiveUrl(skill);
  const folder = extractedSkillFolder(skill);
  dialog.querySelector("#quick-workbuddy-repack").hidden = Boolean(archive || pluginFolder);
  dialog.querySelector("#quick-workbuddy-plugin").hidden = !pluginFolder;
  workBuddyImport.querySelector("summary").textContent = pluginFolder ? "手动安装（含共享脚本）" : "手动安装（上传 ZIP）";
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
    note.hidden = !layout;
    note.textContent = layout;
  }
  manualInstall.open = false;
  workBuddyImport.open = false;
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
  const count = document.createElement("span");
  count.className = "filter-count";
  count.textContent = skills.filter((item) => button.dataset.filter === "all" || item.category === button.dataset.filter).length;
  button.append(count);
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
    url.searchParams.delete("agent");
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
  if (linkedQuickStart) {
    const linkedAgent = agentOptions.find((option) => option.value === params.get("agent"));
    if (linkedAgent) linkedAgent.checked = true;
    openQuickStart(linkedQuickStart);
  }
}

const slideButtons = document.querySelectorAll(".slide-switch button");
for (const button of slideButtons) {
  button.addEventListener("click", () => {
    for (const choice of slideButtons) {
      choice.setAttribute("aria-pressed", String(choice === button));
      document.getElementById(choice.getAttribute("aria-controls")).hidden = choice !== button;
    }
  });
}

const flipCard = document.getElementById("flip-card");
flipCard?.addEventListener("click", () => {
  const back = flipCard.getAttribute("aria-pressed") !== "true";
  flipCard.setAttribute("aria-pressed", String(back));
  flipCard.children[0].hidden = back;
  flipCard.children[1].hidden = !back;
});

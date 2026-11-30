function mountInstallGuide(container) {
  container.innerHTML = `
    <div class="prompt install-prompt">
      <p>一句话安装参考</p>
      <blockquote data-install-prompt tabindex="-1"></blockquote>
    </div>
    <div class="guide-actions">
      <button class="button button-primary" type="button">复制安装提示</button>
      <p class="copy-status" role="status"></p>
    </div>
    <div class="github-install">
      <p class="guide-label">GitHub 安装方法</p>
      <div class="install-commands"></div>
      <p class="guide-detail" data-install-note></p>
      <div class="guide-links">
        <a data-install-docs target="_blank" rel="noopener noreferrer">查看 GitHub 安装说明</a>
        <a data-install-archive>下载仓库 ZIP</a>
      </div>
      <p class="guide-detail">在解压后的目录中找到 <code data-install-folder></code><span data-install-folder-note></span></p>
    </div>`;

  const prompt = container.querySelector("[data-install-prompt]");
  const status = container.querySelector("[role=status]");
  const commands = container.querySelector(".install-commands");
  const note = container.querySelector("[data-install-note]");
  const method = container.querySelector(".guide-label");
  const docs = container.querySelector("[data-install-docs]");
  const archive = container.querySelector("[data-install-archive]");
  const folder = container.querySelector("[data-install-folder]");
  const folderNote = container.querySelector("[data-install-folder-note]");

  container.querySelector("button").addEventListener("click", async () => {
    const text = prompt.textContent;
    try {
      await navigator.clipboard.writeText(text);
      if (prompt.textContent === text) status.textContent = "已复制，可粘贴到 Agent 的对话框。";
    } catch {
      if (prompt.textContent !== text) return;
      status.textContent = "无法自动复制，已选中提示，请手动复制。";
      prompt.focus();
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(prompt);
      selection.removeAllRanges();
      selection.addRange(range);
    }
  });

  return (skill) => {
    const source = sources[skill.source];
    const packaging = source.pluginFolder
      ? `请保留 ${source.pluginFolder} 和共享脚本，并按 README 配置插件及依赖。`
      : "如果需要手动上传，请准备只包含该 Skill 的 ZIP。";
    prompt.textContent = `请从 ${skillInstallSource(skill)} 把 ${skill.id} 安装到我当前使用的 Agent，保留 SKILL.md 和随附文件，并告诉我怎么调用。${packaging}`;
    status.textContent = "";

    commands.replaceChildren(...(source.installCommands ?? []).map(({ label, command, detail }) => {
      const entry = document.createElement("div");
      const title = document.createElement("span");
      title.textContent = label;
      const pre = document.createElement("pre");
      const code = document.createElement("code");
      code.textContent = command.replace("{skill}", skill.id);
      pre.append(code);
      entry.append(title, pre);
      if (detail) {
        const description = document.createElement("p");
        description.className = "guide-detail";
        description.textContent = detail.replace("{skill}", skill.id);
        entry.append(description);
      }
      return entry;
    }));

    note.hidden = !source.installNote;
    note.textContent = source.installNote ?? "";
    method.textContent = source.archive ? "安装 Skill ZIP" : "GitHub 安装方法";
    const installDocument = source.installDocument ?? (source.installAnchor ? "README.md" : null);
    const anchor = source.installAnchor ? `#${encodeURIComponent(source.installAnchor)}` : "";
    docs.href = source.archive ? skillDetailUrl(skill) : installDocument
      ? `https://github.com/${source.repo}/blob/${source.ref}/${installDocument}${anchor}`
      : skillSourceUrl(skill);
    docs.textContent = source.archive ? "查看流程说明"
      : installDocument ? `查看 GitHub ${installDocument}` : "查看 GitHub 原始目录";
    archive.href = skillArchiveUrl(skill);
    archive.textContent = source.archive ? "下载 Skill ZIP" : "下载仓库 ZIP";
    archive.toggleAttribute("download", Boolean(source.archive));
    folder.textContent = extractedSkillFolder(skill);
    folderNote.textContent = source.pluginFolder
      ? `，同时保留完整的 ${source.pluginFolder} 插件目录和共享脚本。`
      : `，保留整个文件夹，并确认文件夹名为 ${skill.id}。`;
  };
}

const skillSelect = document.querySelector("#install-skill-select");
if (skillSelect) {
  const showSkill = mountInstallGuide(document.querySelector("#install-page-guide"));
  skillSelect.replaceChildren(...skills.map((skill) => new Option(skill.name, skill.id)));
  const requestedSkill = findSkill(new URLSearchParams(location.search).get("skill"));
  skillSelect.value = (requestedSkill ?? skills[0]).id;
  showSkill(findSkill(skillSelect.value));
  skillSelect.addEventListener("change", () => showSkill(findSkill(skillSelect.value)));
  document.querySelector(".skill-install-panel").hidden = false;
}

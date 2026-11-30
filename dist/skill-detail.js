function detailElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function detailExternalLink(label, url) {
  const link = detailElement("a", label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

const exampleSteps = [
  { id: "pptx-add-zh-translation", label: "把英文课件翻译成双语" },
  { id: "ingest-lecture", label: "把双语课件整理成讲义" },
  { id: "create-flash-cards", label: "把讲义笔记做成闪卡自测" },
];

function exampleStepNav(step, direction, className) {
  const nav = detailElement("nav", undefined, className);
  nav.setAttribute("aria-label", `学习流程${direction}`);
  const link = detailElement("a", `${direction}：${step.label}`, "button button-plain");
  link.href = `${skillDetailUrl(step)}#courseware`;
  nav.append(link);
  return nav;
}

function renderExampleSteps(skill, example) {
  const index = exampleSteps.findIndex(({ id }) => id === skill.id);
  if (index === -1) return;

  const previous = exampleSteps[index - 1];
  if (previous) example.before(exampleStepNav(previous, "上一步", "example-prev"));
  example.before(detailElement("p", `学习流程 · 第 ${index + 1} 步 / 共 ${exampleSteps.length} 步`, "example-step"));

  const next = exampleSteps[index + 1];
  if (!next) return;
  const nav = exampleStepNav(next, "下一步", "example-next");
  const secondaryCase = example.querySelector(".pdf-case");
  if (secondaryCase) secondaryCase.before(nav);
  else example.after(nav);
}

function renderHighlights(skill) {
  const { strengths, compare, fit, unfit, license, author } = skill.highlights;
  const cards = document.querySelector("#detail-strength-cards");
  for (const { title, detail, evidence } of strengths) {
    const card = detailElement("div", undefined, "strength-card");
    const link = detailExternalLink(`${evidence.label} ↗`, evidence.url);
    card.append(detailElement("h3", title), detailElement("p", detail), link);
    cards.append(card);
  }

  const pairs = document.querySelector("#detail-compare-pairs");
  const labels = ["直接问 AI", "用这个 Skill"];
  const headings = detailElement("div", undefined, "detail-compare-headings");
  headings.setAttribute("aria-hidden", "true");
  headings.append(...labels.map((label) => detailElement("span", label)));
  pairs.append(headings);
  compare.plain.forEach((plain, index) => {
    const pair = detailElement("dl", undefined, "detail-compare-pair");
    [plain, compare.skill[index]].forEach((value, column) => {
      const cell = document.createElement("div");
      cell.append(detailElement("dt", labels[column]), detailElement("dd", value));
      pair.append(cell);
    });
    pairs.append(pair);
  });

  document.querySelector("#detail-fit-list").append(...fit.map((item) => detailElement("li", item)));
  document.querySelector("#detail-unfit-list").append(...unfit.map((item) => detailElement("li", item)));

  const { repo, ref } = sources[skill.source];
  const repository = `https://github.com/${repo}`;
  const commit = detailExternalLink(ref.slice(0, 7), `${repository}/commit/${ref}`);
  commit.title = ref;
  document.querySelector("#detail-source-repo").append(detailExternalLink(repo, repository));
  document.querySelector("#detail-source-ref").append(commit);
  document.querySelector("#detail-source-license").textContent = license;
  document.querySelector("#detail-source-author").textContent = author;

  for (const id of ["detail-strengths", "detail-compare", "detail-fit", "detail-source"]) {
    document.getElementById(id).hidden = false;
  }
}

const skillId = new URLSearchParams(location.search).get("skill");
const skill = findSkill(skillId);

if (skill) {
  document.title = `${skill.name} · 留学工具箱`;
  const summary = skill.highlights?.tagline ?? skill.description;
  document.querySelector('meta[name="description"]').content = summary;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = summary;
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.href = new URL(skillDetailUrl(skill), canonical.href).href;
    document.querySelector('meta[property="og:url"]').content = canonical.href;
  }
  document.querySelector("#detail-category").textContent = categories[skill.category];
  document.querySelector("#detail-title").textContent = skill.name;
  document.querySelector("#detail-id").textContent = skill.id;
  const description = document.querySelector("#detail-description");
  description.textContent = summary;
  if (skill.highlights) {
    description.classList.add("detail-tagline");
    renderHighlights(skill);
  }
  document.querySelector("#detail-use").textContent = skill.use;
  document.querySelector("#detail-input").textContent = skill.input;
  document.querySelector("#detail-output").textContent = skill.output;
  document.querySelector("#detail-prompt").textContent = skill.prompt;
  document.querySelector("#detail-quick-start").href = `./?start=${skill.id}#catalog`;
  const onlineTry = document.querySelector("#detail-online-try");
  if (onlineTry && skill.online === true) {
    const destination = new URL(onlineTry.href);
    destination.searchParams.set("skill", skill.id);
    onlineTry.href = destination.href;
    onlineTry.hidden = false;
  }
  const sourceLink = document.querySelector("#detail-github");
  sourceLink.href = skillSourceUrl(skill);
  if (sources[skill.source].archive) {
    sourceLink.textContent = "下载 Skill ZIP";
    sourceLink.removeAttribute("target");
    sourceLink.download = "";
  }
  const example = document.getElementById(`example-${skill.id}`);
  const exampleSection = document.querySelector("#courseware");
  if (example) {
    const exampleHeadings = { modeling: "自编建模案例", research: "实测检索案例" };
    const heading = document.querySelector("#detail-example-heading");
    heading.textContent = example.dataset.exampleLabel ?? exampleHeadings[skill.category] ?? heading.textContent;
    const content = document.querySelector("#detail-example");
    content.replaceChildren(example.content.cloneNode(true));
    renderExampleSteps(skill, content);
    exampleSection.hidden = false;
  }
  document.querySelector("#skill-content").hidden = false;
  if (example && location.hash === "#courseware") {
    exampleSection.scrollIntoView({ behavior: "instant" });
  }
} else {
  document.querySelector("#missing-skill").hidden = false;
}

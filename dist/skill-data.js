const categories = {
  translate: "课件翻译",
  notes: "笔记整理",
  review: "主动复习",
  research: "论文研究",
  modeling: "数学建模",
  explore: "课外拓展",
};

const sources = {
  workflow: {
    archive: "assets/skills/courseware-learning-flow.zip",
    folder: "",
    installCommands: [],
    installNote: "解压并安装一个文件夹即可。ZIP 已包含同页翻译脚本、讲义和出题流程。翻译 PDF 需要 PyMuPDF，翻译 PPTX 需要 lxml，包内附有 requirements.txt。",
  },
  translation: {
    repo: "zhy-ai0626/pdf_translate",
    ref: "f64d3d8927022a0605ccd43806ba975115ccfd10",
    folder: "",
    installDocument: "README.zh-CN.md",
    installAnchor: "安装",
    installCommands: [
      {
        label: "用 Git 下载",
        agents: [],
        command: "git clone https://github.com/zhy-ai0626/pdf_translate.git\ngit -C pdf_translate checkout --detach f64d3d8927022a0605ccd43806ba975115ccfd10",
        detail: "复制整个 pptx-add-zh-translation 文件夹。仓库推荐 Codex 和 DeepSeek Harness 放到 ~/.agents/skills/，Claude Code 放到 ~/.claude/skills/。WorkBuddy 也可在客户端上传单个 Skill 的 ZIP。",
      },
    ],
    installNote: "PPTX 和 Word 模式需要 Python 3 与 lxml，PDF 模式需要 PyMuPDF。各格式的渲染要求见 README。",
  },
  obsidian: {
    repo: "obsidianmd/obsidian-skills",
    ref: "9c9560a870fd490b0e1a847f2c8401a50e2d931d",
    folder: "plugins/obsidian/skills",
    installAnchor: "installation",
    installCommands: [
      {
        label: "Codex CLI",
        agents: ["codex"],
        command: "codex plugin marketplace add obsidianmd/obsidian-skills",
        detail: "添加后，在 Codex 或 ChatGPT 桌面端的插件目录安装 Obsidian。",
      },
      {
        label: "Claude Code CLI",
        agents: ["claude-code"],
        command: "claude plugin marketplace add obsidianmd/obsidian-skills\nclaude plugin install obsidian@obsidian-skills",
      },
      {
        label: "其他兼容 Agent",
        agents: ["claude-code", "codex"],
        command: "npx skills add https://github.com/obsidianmd/obsidian-skills --skill {skill}",
        detail: "用 Node.js 22.20 或更新版本在终端运行，按提示选择目标 Agent。",
      },
    ],
  },
  learning: {
    repo: "gdellis/Agent-Skills",
    ref: "70ee68a1eff4b7942da1b6f4ef320eb1a7ec9b09",
    folder: "skills/learning",
    installAnchor: "installing-into-a-coding-agent",
    installCommands: [
      {
        label: "用 Skills CLI 安装",
        agents: ["claude-code", "codex"],
        command: "npx skills add gdellis/Agent-Skills --skill {skill}",
        detail: "在当前项目的终端运行，再按提示选择 Agent。仓库说明要求 Node.js 22.20 或更新版本。",
      },
    ],
  },
  cumcm: {
    skipNestedSkills: true,
    repo: "zhy-ai0626/shumoskill",
    ref: "0947526da184fecea9b1345507c226f54193ed71",
    folder: null,
    installDocument: "SKILL.md",
    installCommands: [
      {
        label: "用 Git 下载",
        agents: [],
        command: "git clone https://github.com/zhy-ai0626/shumoskill.git cumcm-abc\ngit -C cumcm-abc checkout --detach 0947526da184fecea9b1345507c226f54193ed71",
        detail: "按下方说明复制仓库到技能目录。",
      },
    ],
    installNote: "安装及调用名称以仓库根目录的 SKILL.md 为准。渲染论文时再按仓库说明配置 Pandoc 和 TeX。",
  },
  mcm: {
    skipNestedSkills: true,
    repo: "zhy-ai0626/meisai_skill",
    ref: "5057ad820b3e76a61ddfd97cd1073de4c0131367",
    folder: null,
    installDocument: "README.zh-CN.md",
    installAnchor: "快速开始",
    installCommands: [
      {
        label: "用 Git 下载",
        agents: [],
        command: "git clone https://github.com/zhy-ai0626/meisai_skill.git mcm-icm\ngit -C mcm-icm checkout --detach 5057ad820b3e76a61ddfd97cd1073de4c0131367",
        detail: "把整个 mcm-icm 文件夹放到你使用的 Agent 的技能目录。",
      },
    ],
    installNote: "运行仓库脚本需要 Python 3.10 或更新版本。生成和检查论文时按 README 配置 Pandoc 和 TeX。",
  },
  courseNotes: {
    repo: "zhy-ai0626/class_obsidian",
    linkToRepository: true,
    ref: "634320a41735512a3d4d08c8a1f157219027f6a5",
    folder: "plugins/claudesidian-notes/skills",
    pluginFolder: "plugins/claudesidian-notes/",
    installDocument: "README.zh-CN.md",
    installAnchor: "安装",
    installCommands: [
      {
        label: "Claude Code CLI",
        agents: ["claude-code"],
        command: "claude plugin marketplace add zhy-ai0626/class_obsidian\nclaude plugin install claudesidian-notes@class-obsidian --scope user",
        detail: "安装后重启 Claude Code，再从 Obsidian 知识库根目录启动。"
      }
    ],
    installNote: "Claude Code 可直接安装整个插件。手动安装时还要复制共享文件，处理课件前按 README 的 Script dependencies 安装依赖。"
  },
  scientific: {
    repo: "K-Dense-AI/scientific-agent-skills",
    ref: "c21d13b3cc2894680229ba9959a53281acb9200e",
    folder: "skills",
    installAnchor: "-getting-started",
    installCommands: [
      {
        label: "用 npx skills 安装",
        agents: ["claude-code", "codex"],
        command: "npx skills add K-Dense-AI/scientific-agent-skills",
        detail: "按提示选择 {skill} 和要使用的 Agent。"
      },
      {
        label: "用 GitHub CLI 安装",
        agents: ["claude-code", "codex"],
        command: "gh skill install K-Dense-AI/scientific-agent-skills {skill}",
        detail: "需要 GitHub CLI 2.90.0 或更新版本。"
      }
    ],
    installNote: "下方 ZIP 对应页面标注的固定提交。运行随附脚本前，按各 Skill 的 SKILL.md 检查依赖。"
  },
};

const skills = [
  {
    id: "courseware-learning-flow",
    category: "notes",
    source: "workflow",
    featured: true,
    icon: "network",
    name: "一份课件走完学习流程",
    description: "一次安装。给一份英文课件，拿到同页双语版、Obsidian 讲义和带解析的模拟题。",
    use: "刚学完一讲，想把翻译、整理和自测放在同一次任务里完成。",
    input: "英文 PDF 或 PPTX 课件，可指定页码与模拟题难度。",
    output: "同页双语课件、按知识点组织的 Obsidian Markdown 讲义，以及一份带答案解析的模拟题。",
    prompt: "用 courseware-learning-flow 处理这份英文课件。生成同页双语版、Obsidian 讲义和 6 道带答案解析的模拟题。",
    keywords: "学习流程 一份课件 一次安装 中文版 双语 PDF PPTX 笔记 Obsidian 模拟题 自测",
  },
  {
    id: "pptx-add-zh-translation",
    online: true,
    category: "translate",
    source: "translation",
    icon: "file",
    name: "课件同页双语翻译",
    description: "在英文课件原页逐条补中文，保留原文、图表和页码。",
    use: "学习英文课件时，想在同一页对照英文术语、公式和中文译文。",
    input: "优先提供原始 PPTX。只有 PDF 时也能处理，同样可用于 Word 和 Markdown。",
    output: "另存同页双语 PPTX 或 PDF，保留原文件，并检查出界和重叠。Word 或 Markdown 会在英文段落后补中文。",
    prompt: "请用 pptx-add-zh-translation 给【英文课件文件名】逐条补上简体中文。在原页保留英文、图表和页码，另存为双语样稿。",
    keywords: "pdf pptx 讲义 双语 英译中 英文 docx markdown",
    highlights: {
      tagline: "在原课件上加中文，翻到同一页就能对照",
      strengths: [
        {
          title: "同页逐条对照",
          detail: "逐条补译标题、要点、表格单元格和图中重要标注，另存为双语课件。",
          evidence: {
            label: "SKILL.md · 不可违反的规则",
            url: "https://github.com/zhy-ai0626/pdf_translate/blob/f64d3d8927022a0605ccd43806ba975115ccfd10/pptx-add-zh-translation/SKILL.md#不可违反的规则",
            quote: "中文与英文在同一页。",
          },
        },
        {
          title: "仅有 PDF 也能用",
          detail: "用原页片段重排来给中文腾位置，PDF 中原本可选中的英文仍可选中。",
          evidence: {
            label: "pdf-mode.md · 原理",
            url: "https://github.com/zhy-ai0626/pdf_translate/blob/f64d3d8927022a0605ccd43806ba975115ccfd10/pptx-add-zh-translation/references/pdf-mode.md#原理写计划前要知道",
            quote: "英文保持矢量、可选中，不会被转成图片。",
          },
        },
        {
          title: "渲染后检查版面",
          detail: "输出前检查文字越界、重叠、压图和中文字号，再逐页看图确认译文位置。",
          evidence: {
            label: "SKILL.md · 流程",
            url: "https://github.com/zhy-ai0626/pdf_translate/blob/f64d3d8927022a0605ccd43806ba975115ccfd10/pptx-add-zh-translation/SKILL.md#流程",
            quote: "然后**打开每个改动过的页的 PNG 亲眼看**（检查器只管几何，不管\"中文是不是对着正确的英文\"\"公式是否和要点对齐\"）。",
          },
        },
      ],
      compare: {
        plain: [
          "把英文贴进对话，拿到中文译文后再对照课件。",
          "从 PDF 复制文字来译，回到原页找对应位置。",
          "把译文贴回课件后，自己逐页检查版面。",
        ],
        skill: [
          "在英文旁边或下方补中文，另存同页双语课件。",
          "按原页排成双语 PDF，保留原有英文文字层。",
          "先用脚本检查越界、重叠和字号，再逐页看图核对。",
        ],
      },
      fit: ["复习英文课件时，需要在原页逐条对照中英术语。", "只有英文 PDF 课件，也想沿用原页排版。"],
      unfit: ["想把整份课件改成纯中文版。", "要翻译普通 PDF 论文或文章。"],
      license: "MIT",
      author: "zhy-ai0626",
    },
  },
  {
    id: "ingest-lecture",
    online: true,
    category: "notes",
    source: "courseNotes",
    icon: "notebook",
    name: "课程讲义整理",
    description: "把 PPT 或 PDF 课件整理成按知识块组织的 Obsidian 笔记。",
    use: "上完课后，想把英文课件整理成能看懂、带推导与原图的中文系统笔记。",
    input: "课程 PPTX 或 PDF，可提供英文原稿或 pptx-add-zh-translation 产出的双语版。推荐双语版，方便沿用课件的术语译法。请注明课程代码、周次与讲次。",
    output: "一份结构化的 L## 笔记，含知识结构图、公式代入、常见坑与重命名课件插图，并同步更新课程索引。",
    prompt: "用 ingest-lecture 整理【双语课件文件名】，课程 NET101 第 1 周 L01。术语沿用课件里的中文译法，保留子网掩码计算图，更新课程索引。",
    keywords: "lecture 讲义 课件 pptx pdf mineru 课程笔记 网络",
    highlights: {
      tagline: "把课件转为讲透优先的知识块笔记，保留原图",
      strengths: [
        {
          title: "按知识块重组课件",
          detail: "按概念组织讲义，并补充直觉、推导、代入和常见错误。",
          evidence: {
            label: "SKILL.md · Role",
            url: "https://github.com/zhy-ai0626/class_obsidian/blob/634320a41735512a3d4d08c8a1f157219027f6a5/plugins/claudesidian-notes/skills/ingest-lecture/SKILL.md#role",
            quote: "目标：笔记能替代一次补课。"
          }
        },
        {
          title: "抽取文字并核对原图",
          detail: "PDF 可用 MinerU 抽取底稿，再对照逐页渲染图补漏。",
          evidence: {
            label: "SKILL.md · Step 2: PDF/PPT 处理(MinerU 优先 + vision 兜底)",
            url: "https://github.com/zhy-ai0626/class_obsidian/blob/634320a41735512a3d4d08c8a1f157219027f6a5/plugins/claudesidian-notes/skills/ingest-lecture/SKILL.md#step-2-pdfppt-处理mineru-优先--vision-兜底",
            quote: "供 vision 对照 MinerU 结果,补 MinerU 漏抽的内容"
          }
        },
        {
          title: "多维覆盖与讲解核查",
          detail: "自动核查课件幻灯片覆盖率，并派只读 Agent 逐段核对原图纠正笔误。",
          evidence: {
            label: "SKILL.md · Step 5: 自检",
            url: "https://github.com/zhy-ai0626/class_obsidian/blob/634320a41735512a3d4d08c8a1f157219027f6a5/plugins/claudesidian-notes/skills/ingest-lecture/SKILL.md#step-5-自检",
            quote: "对照该段 `_pages/` 里的 PNG 原图逐条核两类问题"
          }
        }
      ],
      compare: {
        plain: [
          "直接让 AI 总结 PPT 往往输出高度精炼但干瘪的摘要，缺失推导细节与计算实例。",
          "容易丢失课件中的公式排版、关键图表和坐标标注，公式经常出现 OCR 识别错误。"
        ],
        skill: [
          "以「替代补课」为目标，重构为带直觉、动机、数值代入和常见坑的完整知识块。",
          "结合 MinerU 结构化提取与逐页高精截图比对，原图按编号规范重命名并嵌入。"
        ]
      },
      fit: [
        "手握整学期英文 PPT/PDF 课件，需要整理出期末能直接复习的中文讲义笔记",
        "课件公式密集、图表多，需要保留高清图并补充推导过程的工科课程"
      ],
      unfit: [
        "习题集或历年考卷的做题推导（请使用 ingest-tutorial）",
        "学术论文整理（请使用 ingest-paper）"
      ],
      license: "原插件 MIT，修改版仓库未声明",
      author: "zhy-ai0626（基于 iZHENGjy 的 claudesidian-notes）"
    }
  },
  {
    id: "ingest-tutorial",
    category: "review",
    source: "courseNotes",
    icon: "pencil",
    name: "习题与考卷解答",
    description: "把习题集或往年考卷整理成固定教学版式解答，带原题图与验算。",
    use: "做习题或刷往年卷时，希望看到规范的分步推导、核对官方答案并查漏补缺。",
    input: "习题 PDF、Word（.doc/.docx）或图片，附课程代码与相关讲次。",
    output: "一份 T## 笔记，含公式速查、原题截图、逐题推导、验算和知识盲区。",
    prompt: "用 ingest-tutorial 解这份 IPv4 练习里的子网划分与分片题。每题附原题、中文翻译、分步计算和最后一步验算，折叠易错点。",
    keywords: "tutorial 习题 考卷 题解 subnetting 子网划分 验算",
    highlights: {
      tagline: "解习题与考卷，按固定版式输出教学解答与验算",
      strengths: [
        {
          title: "固定的逐题讲解顺序",
          detail: "从中文翻译和原题图讲起，列出关键规则和已知条件，分步求解并验算。",
          evidence: {
            label: "SKILL.md · Role",
            url: "https://github.com/zhy-ai0626/class_obsidian/blob/634320a41735512a3d4d08c8a1f157219027f6a5/plugins/claudesidian-notes/skills/ingest-tutorial/SKILL.md#role",
            quote: "每题按固定版式:先中文翻译,再放原题截图"
          }
        },
        {
          title: "公式速查与知识盲区",
          detail: "文首汇总公式与数据，文末标出可以回头复习的知识点。",
          evidence: {
            label: "SKILL.md · Role",
            url: "https://github.com/zhy-ai0626/class_obsidian/blob/634320a41735512a3d4d08c8a1f157219027f6a5/plugins/claudesidian-notes/skills/ingest-tutorial/SKILL.md#role",
            quote: "列知识盲区(用户该复习哪些)"
          }
        },
        {
          title: "严守学术诚信边界",
          detail: "明确区分自测学习与计分作业，拒绝为计分作业提供代写解答。",
          evidence: {
            label: "SKILL.md · Ethical boundary",
            url: "https://github.com/zhy-ai0626/class_obsidian/blob/634320a41735512a3d4d08c8a1f157219027f6a5/plugins/claudesidian-notes/skills/ingest-tutorial/SKILL.md#ethical-boundary",
            quote: "如果用户说\"这是要交的成绩作业\",拒绝并改为:"
          }
        }
      ],
      compare: {
        plain: [
          "直接让 AI 解题往往只给出一个最终数字或跳步推导，没有对齐原题截图和已知条件。",
          "解答中经常捏造未注明的物理常数或经验值，且容易直接代写应交的计分作业引发诚信风险。"
        ],
        skill: [
          "严格执行标准教学版式：翻译、截原题图、列已知、分步推演并在末步严格验算。",
          "自动对齐课程原理公式编号，列出知识盲区报告，并拒绝代做计分作业。"
        ]
      },
      fit: [
        "期末复习刷课后练习、往年考卷或 Tutorial 练习题单",
        "需要清晰看懂每一步计算为什么这么列、常数从哪张附表查的学生"
      ],
      unfit: [
        "代做需提交并计入平时成绩的正式课后作业（触发学术诚信拦截）",
        "纯课件讲义整理（请使用 ingest-lecture）"
      ],
      license: "原插件 MIT，修改版仓库未声明",
      author: "zhy-ai0626（基于 iZHENGjy 的 claudesidian-notes）"
    }
  },
  {
    id: "distill-principles",
    category: "notes",
    source: "courseNotes",
    icon: "network",
    name: "课程第一原理蒸馏",
    description: "把一门课的全部讲义蒸馏成第一原理、推导树与公式索引大纲。",
    use: "结课或期末总复习时，想把几十个零散公式按公理与推导关系串成一张知识图谱。",
    input: "课程全部 L## 笔记及相关 Tutorial，说明课程代码。",
    output: "一份 _principles.md，含根本起点、推导树、双语符号表和带编号的公式索引。",
    prompt: "用 distill-principles 把 NET101 计算机网络全部讲义读薄。提炼根本公理、绘制推导树，并生成带编号的公式索引总览。",
    keywords: "principles 第一原理 推导树 公式索引 复习 读薄 网络",
    highlights: {
      tagline: "把课程讲义浓缩为第一原理、推导树与公式索引",
      strengths: [
        {
          title: "第一原理推导树",
          detail: "提炼 3–5 条守恒或公理作为根本起点，按假设与化简组织成完整推导图谱。",
          evidence: {
            label: "SKILL.md · Step 3 · 构建推导树",
            url: "https://github.com/zhy-ai0626/class_obsidian/blob/634320a41735512a3d4d08c8a1f157219027f6a5/plugins/claudesidian-notes/skills/distill-principles/SKILL.md#step-3-构建推导树--线性化成-1--n",
            quote: "把所有公式按\"原理 → 假设 → 派生\"组织成树"
          }
        },
        {
          title: "扫描讲义和习题公式",
          detail: "用脚本提取各讲的公式块和习题速查表，再判断哪些公式应纳入总览。",
          evidence: {
            label: "SKILL.md · Step 1.5: 全 lecture 强制扫公式 — 关键步骤",
            url: "https://github.com/zhy-ai0626/class_obsidian/blob/634320a41735512a3d4d08c8a1f157219027f6a5/plugins/claudesidian-notes/skills/distill-principles/SKILL.md#step-15-全-lecture-强制扫公式--关键步骤",
            quote: "跑脚本自动提取所有公式 + tutorial 速查表"
          }
        },
        {
          title: "校验公式编号与引用",
          detail: "脚本检查编号连续性、跨节引用及篇幅。",
          evidence: {
            label: "SKILL.md · Step 6: 自检（跑脚本自动校验）",
            url: "https://github.com/zhy-ai0626/class_obsidian/blob/634320a41735512a3d4d08c8a1f157219027f6a5/plugins/claudesidian-notes/skills/distill-principles/SKILL.md#step-6-自检跑脚本自动校验",
            quote: "跨节引用 `(X.Y)` 都对应已定义的公式"
          }
        }
      ],
      compare: {
        plain: [
          "直接让 AI 做全课程总结通常是把各章节目录和概念机械拼接，缺乏推导逻辑主线。",
          "各讲次中相同的物理量符号前后冲突，公式只有孤立结论，考场上一旦忘记无法还原。"
        ],
        skill: [
          "以公理和守恒为起点，通过清晰的假设展开推导链，建立整门课的双语统一符号表。",
          "输出带连续编号的公式索引和推导树，严格控制在 200–400 行干货。"
        ]
      },
      fit: [
        "学完全学期课程，期末冲刺需要一份串联所有公式的极简「读薄」手册",
        "需要厘清知识前置后置依赖、搭建宏观概念推导图谱的理工科学生"
      ],
      unfit: [
        "刚学第 1 讲、缺乏全课程素材时的单节课笔记整理",
        "需要详尽背景故事或大量例题推演的长篇教材"
      ],
      license: "原插件 MIT，修改版仓库未声明",
      author: "zhy-ai0626（基于 iZHENGjy 的 claudesidian-notes）"
    }
  },
  {
    id: "obsidian-markdown",
    category: "notes",
    source: "obsidian",
    icon: "notebook",
    name: "Obsidian 课程笔记",
    description: "把自己的课堂速记、讲义摘录或已有的 .md 整理成带标签、双链和提示块的 Obsidian 笔记。",
    use: "手头已有课堂速记、讲义摘录或旧笔记，想把它们放进知识库，方便查找和复习。",
    input: "课后笔记、讲义摘录或已有的 .md 文件。要链接现有页面时，附上相关页名。",
    output: "一份可编辑的 .md 文件，可在 Obsidian 中查看属性、内部链接、公式和提示块。",
    prompt: "用 obsidian-markdown 整理【我的课堂速记、讲义摘录或 .md 文件】。保留我记下的例子，加上标签、章节双链和一道折叠自测题。",
    keywords: "lecture 课程 讲义 知识库 callout wikilink md 双链 sql 子网掩码",
    highlights: {
      tagline: "规范生成 Obsidian 双链、提示块与属性笔记",
      strengths: [
        {
          title: "原生双链嵌入",
          detail: "规范使用双链与嵌入语法，支持标题锚点与表格别名转义。",
          evidence: {
            label: "SKILL.md · Internal Links (Wikilinks)",
            url: "https://github.com/obsidianmd/obsidian-skills/blob/9c9560a870fd490b0e1a847f2c8401a50e2d931d/plugins/obsidian/skills/obsidian-markdown/SKILL.md#internal-links-wikilinks",
            quote: "use [[wikilinks]] for notes within the vault (Obsidian tracks renames automatically)"
          }
        },
        {
          title: "丰富提示块语法",
          detail: "支持 note、warning、faq 等折叠与展开提示块，重点突出。",
          evidence: {
            label: "SKILL.md · Callouts",
            url: "https://github.com/obsidianmd/obsidian-skills/blob/9c9560a870fd490b0e1a847f2c8401a50e2d931d/plugins/obsidian/skills/obsidian-markdown/SKILL.md#callouts",
            quote: "Foldable callout (- collapsed, + expanded)."
          }
        },
        {
          title: "结构化元数据",
          detail: "按规范在文档顶部配置 YAML 属性，包括标签、别名与样式类。",
          evidence: {
            label: "SKILL.md · Properties (Frontmatter)",
            url: "https://github.com/obsidianmd/obsidian-skills/blob/9c9560a870fd490b0e1a847f2c8401a50e2d931d/plugins/obsidian/skills/obsidian-markdown/SKILL.md#properties-frontmatter",
            quote: "Default properties: tags (searchable labels), aliases"
          }
        }
      ],
      compare: {
        plain: [
          "直接让 AI 输出 Markdown 时通常只会写通用标准语法，不会生成 Obsidian 专用的折叠 callout。",
          "链接容易写成网页超链接或普通路径，在 Obsidian 里无法自动追踪文件名变更或形成关系图谱。"
        ],
        skill: [
          "规范生成可折叠 callout、YAML properties 属性与行内高亮标记。",
          "严格按规范输出 [[页面#小节|显示名]] 双链，表格内自动转义管道符。"
        ]
      },
      fit: [
        "使用 Obsidian 管理个人知识库、课堂笔记的学生",
        "需要构建卡片盒双链或双向引用的笔记结构"
      ],
      unfit: [
        "发布到不支持 Obsidian 特殊语法的静态博客（纯 CommonMark 环境）",
        "简单的纯文本临时记事",
        "要把整份课件整理成系统讲义（用「课程讲义整理」ingest-lecture）。"
      ],
      license: "MIT",
      author: "obsidianmd"
    },
  },
  {
    id: "json-canvas",
    category: "notes",
    source: "obsidian",
    icon: "network",
    name: "可视化知识图",
    description: "用节点和带标签的连线，把一章知识整理成可编辑的概念图。",
    use: "能说出各个定义，却说不清哪个概念依赖哪个，或想把一章的例子串起来。",
    input: "概念清单及你已知的关系。要修改现有地图时，附上原 .canvas 文件。",
    output: "可用 Obsidian 等兼容应用打开的 .canvas 文件。打开后可以拖动节点、分组及修改连线。",
    prompt: "用 json-canvas 把我附上的网络封装图画成 .canvas。用节点表示报文、报文段、数据报和帧，在线上标出各层添加或移除的首部。",
    keywords: "思维导图 关系图 白板 知识地图 graph concept 库存 网络封装",
    highlights: {
      tagline: "生成符合官方标准的可编辑概念关系画布",
      strengths: [
        {
          title: "遵循官方标准规范",
          detail: "严格依照 JSON Canvas Spec 1.0 生成包含 nodes 与 edges 的合法 JSON 文件。",
          evidence: {
            label: "SKILL.md · File structure",
            url: "https://github.com/obsidianmd/obsidian-skills/blob/9c9560a870fd490b0e1a847f2c8401a50e2d931d/plugins/obsidian/skills/json-canvas/SKILL.md#file-structure",
            quote: "A canvas file (`.canvas`) contains two top-level arrays"
          }
        },
        {
          title: "中文排版防溢出",
          detail: "专为中日韩文字设置 1.5 倍宽度适配规则，避免文本拥挤或换行截断。",
          evidence: {
            label: "SKILL.md · Layout Guidelines",
            url: "https://github.com/obsidianmd/obsidian-skills/blob/9c9560a870fd490b0e1a847f2c8401a50e2d931d/plugins/obsidian/skills/json-canvas/SKILL.md#layout-guidelines",
            quote: "multiply the suggested width by ~1.5× to avoid cramped layouts"
          }
        },
        {
          title: "九项完整性自检",
          detail: "具备涵盖 16 位哈希唯一 ID、悬空连线检测与引号换行转义的校验清单。",
          evidence: {
            label: "SKILL.md · Validation Checklist",
            url: "https://github.com/obsidianmd/obsidian-skills/blob/9c9560a870fd490b0e1a847f2c8401a50e2d931d/plugins/obsidian/skills/json-canvas/SKILL.md#validation-checklist",
            quote: "check for duplicate IDs, dangling edge references, or malformed JSON strings"
          }
        }
      ],
      compare: {
        plain: [
          "直接让 AI 写 .canvas 容易手写出非法 JSON（如换行符未转义、双引号冲突），导致 Obsidian 打开报错。",
          "节点坐标常堆叠在一起，连线引用不存在的 ID，或者连线方向与锚点混乱。"
        ],
        skill: [
          "自动计算无重叠坐标与边距，边连接时校验 fromNode 与 toNode 真实存在。",
          "针对中文内容自动扩宽节点，避免文字换行出界。"
        ]
      },
      fit: [
        "梳理一章概念之间的前置、包含和演进关系，制作知识全景图",
        "需要把文本、笔记文件或网页外链整合在白板中自由拖拽"
      ],
      unfit: [
        "线性展开的长篇详细笔记",
        "无法打开 .canvas 格式的纯文本编辑器"
      ],
      license: "MIT",
      author: "obsidianmd"
    },
  },
  {
    id: "create-flash-cards",
    online: true,
    category: "review",
    source: "learning",
    icon: "cards",
    name: "复习闪卡",
    description: "把讲义或笔记拆成短问答，每张卡只练一个知识点。",
    use: "要记定义、公式的适用条件，或容易混用的概念，适合隔几天再测一次。",
    input: "一小段笔记、讲义或指定术语。用 Anki 复习时，在请求里写明需要 CSV。",
    output: "默认生成 Markdown 闪卡。指定 Anki 时，输出无表头的两列 CSV，左列是问题，右列是答案。",
    prompt: "用 create-flash-cards 把【课件文件名】做成三张中文 Anki 闪卡。每张只问一个知识点，输出无表头的问答两列 CSV。",
    keywords: "生词 间隔复习 spaced repetition flashcards 记忆 卡片 anki 降噪 分组交换",
    highlights: {
      tagline: "按最小信息原则生成 Markdown 或 Anki 闪卡",
      strengths: [
        {
          title: "最小信息原则",
          detail: "严格践行 Anki 制卡原则，单张卡片表述精简，不丢失核心信息。",
          evidence: {
            label: "SKILL.md · Mode 2 · Anki cards",
            url: "https://github.com/gdellis/Agent-Skills/blob/70ee68a1eff4b7942da1b6f4ef320eb1a7ec9b09/skills/learning/create-flash-cards/SKILL.md#mode-2--anki-cards-when-the-user-wants-ankicsv",
            quote: "Minimum information principle"
          }
        },
        {
          title: "无外部语境依赖",
          detail: "卡片不出现「根据本文」等依赖前置材料的表述，脱离原文也能清晰回忆。",
          evidence: {
            label: "SKILL.md · Mode 2 — Anki Cards",
            url: "https://github.com/gdellis/Agent-Skills/blob/70ee68a1eff4b7942da1b6f4ef320eb1a7ec9b09/skills/learning/create-flash-cards/SKILL.md#mode-2--anki-cards-when-the-user-wants-ankicsv",
            quote: "No external context — no wording like \"according to the text\""
          }
        },
        {
          title: "严格字数控制",
          detail: "问题限定 8–16 词、答案限定 32 词以内，避免卡片臃肿影响复习效率。",
          evidence: {
            label: "SKILL.md · Mode 1 — Markdown Flashcards",
            url: "https://github.com/gdellis/Agent-Skills/blob/70ee68a1eff4b7942da1b6f4ef320eb1a7ec9b09/skills/learning/create-flash-cards/SKILL.md#mode-1--markdown-flashcards-default",
            quote: "a question of 8–16 words and an answer of up to 32 words."
          }
        }
      ],
      compare: {
        plain: [
          "直接让 AI 制作卡片常把整段原文复制为答案，字数冗长，复习时很难抓到关键记忆点。",
          "习惯带上「根据讲义第三页提到」等无用语境，导出 Anki 无法直接使用。"
        ],
        skill: [
          "严格遵循最小信息原则，一卡一问，答案干练直接。",
          "支持直接输出无表头纯净 CSV，可无缝导入 Anki。"
        ]
      },
      fit: [
        "需要背诵专业课核心概念、术语定义与公式适用条件",
        "使用 Anki 进行间隔重复（spaced repetition）记忆"
      ],
      unfit: [
        "需要大段综合推导的复杂开放式大题",
        "纯代码重构或语法纠错"
      ],
      license: "MIT",
      author: "gdellis"
    },
  },
  {
    id: "create-quiz",
    online: true,
    category: "review",
    source: "learning",
    icon: "pencil",
    name: "课程自测题",
    description: "按学习目标和你的基础出自测题，每个目标最多三题，附参考答案。",
    use: "学完一节后，想检查自己能否解释原因，或把概念用到新情境。",
    input: "主题、具体学习目标和你的学习阶段。可附讲义片段来限定出题范围。",
    output: "一份按学习目标分组的 Markdown 练习，题目和答案一一对应。",
    prompt: "用 create-quiz 根据【课件文件名】出两道自测题，目标是能把前缀换成掩码并算出网络地址。难度为本科入门，附参考答案。",
    keywords: "练习 考试 quiz test recall 题库 主动回忆 cidr",
    highlights: {
      tagline: "围绕学习目标分层出自测题，每目标最多三题",
      strengths: [
        {
          title: "锚定学习目标",
          detail: "先提取核心主题与目标，针对每个目标有针对性地生成检验题目。",
          evidence: {
            label: "SKILL.md · Steps",
            url: "https://github.com/gdellis/Agent-Skills/blob/70ee68a1eff4b7942da1b6f4ef320eb1a7ec9b09/skills/learning/create-quiz/SKILL.md#steps",
            quote: "Generate at most three review questions for each learning objective"
          }
        },
        {
          title: "动态适配水平",
          detail: "根据用户指定的学习阶段调整难度，默认按大学高年级或专业水准严格要求。",
          evidence: {
            label: "SKILL.md · Identity and Purpose",
            url: "https://github.com/gdellis/Agent-Skills/blob/70ee68a1eff4b7942da1b6f4ef320eb1a7ec9b09/skills/learning/create-quiz/SKILL.md#identity-and-purpose",
            quote: "If the input defines the student level, adapt the questions to that level."
          }
        },
        {
          title: "问答配对不答偏",
          detail: "明确约束只生成测试题及其对应参考答案，不输出无关的客套话或多余提示。",
          evidence: {
            label: "SKILL.md · Identity and Purpose",
            url: "https://github.com/gdellis/Agent-Skills/blob/70ee68a1eff4b7942da1b6f4ef320eb1a7ec9b09/skills/learning/create-quiz/SKILL.md#identity-and-purpose",
            quote: "Do not answer the questions — only generate them with their answers"
          }
        }
      ],
      compare: {
        plain: [
          "直接让 AI 出题往往偏向死记硬背的名词解释，缺乏对知识点应用与综合推演的考查。",
          "容易生成泛泛而谈的数十道题，没有结构分类，也没有锚定教学目标。"
        ],
        skill: [
          "按目标严格限制出题数量（最多三题），结构清晰、难度对标大学水平。",
          "题目与参考答案清晰配对，即练即测。"
        ]
      },
      fit: [
        "学完章节后检验自己能否独立解释机制或推演计算",
        "准备期中、期末考试前的针对性主动回忆（active recall）练习"
      ],
      unfit: [
        "生成几十道题的大规模客观选择题库",
        "代做并直接提交有学术诚信要求的作业"
      ],
      license: "MIT",
      author: "gdellis"
    },
  },
  {
    id: "create-reading-plan",
    category: "explore",
    source: "learning",
    icon: "compass",
    name: "主题阅读路线",
    description: "围绕一个主题或作者，按核心、延伸和探索三个阶段安排阅读。",
    use: "刚对一个课外主题产生兴趣，想知道先读什么、再往哪个方向深入。",
    input: "一个主题或作者。可补充读过的书、目前的基础、感兴趣的问题和可用时间。",
    output: "一份 Markdown 阅读清单，先列核心书籍，再拓展到相关书籍或文章，每项附选择理由。",
    prompt: "用 create-reading-plan 从【课件文件名】出发，给刚学完子网掩码的学生安排三阶段阅读路线。目标是理解路由汇总与最长前缀匹配，每阶段选一项并附来源。",
    keywords: "书单 阅读计划 自学 roadmap literature 拓展 课外",
    highlights: {
      tagline: "围绕主题分核心、延伸与探索三阶段规划阅读",
      strengths: [
        {
          title: "三阶段阶梯规划",
          detail: "按核心（≤3本）、延伸（≤5本）和探索（≤7本）层层递进，构建系统化认知。",
          evidence: {
            label: "SKILL.md · Output sections",
            url: "https://github.com/gdellis/Agent-Skills/blob/70ee68a1eff4b7942da1b6f4ef320eb1a7ec9b09/skills/learning/create-reading-plan/SKILL.md#output-sections",
            quote: "up to 3 essential books"
          }
        },
        {
          title: "每项附入选理由",
          detail: "每本推荐书目均用不超过 16 词说明入选理由，明确其在学习路线中的作用。",
          evidence: {
            label: "SKILL.md · Output Sections",
            url: "https://github.com/gdellis/Agent-Skills/blob/70ee68a1eff4b7942da1b6f4ef320eb1a7ec9b09/skills/learning/create-reading-plan/SKILL.md#output-sections",
            quote: "This book was chosen because _________. (reason, no more than 16 words)"
          }
        },
        {
          title: "严禁虚构文献",
          detail: "严格限定仅推荐真实存在的权威书目、经典论文或高价值长文，拒绝幻觉。",
          evidence: {
            label: "SKILL.md · Output Instructions",
            url: "https://github.com/gdellis/Agent-Skills/blob/70ee68a1eff4b7942da1b6f4ef320eb1a7ec9b09/skills/learning/create-reading-plan/SKILL.md#output-instructions",
            quote: "DO NOT hallucinate or make up any recommendations. Only use real content."
          }
        }
      ],
      compare: {
        plain: [
          "直接让 AI 推荐书单常给出热门畅销书大杂烩，缺乏难度分级与阅读先后逻辑。",
          "容易编造不存在的合著者、出版年份甚至虚构的书名与文章。"
        ],
        skill: [
          "严格按核心、延伸、探索三阶段分级，并为每本书给出精简的选书依据。",
          "强约束只推荐真实存在的学术著作与经典论文。"
        ]
      },
      fit: [
        "对某一学科分支或学者理论刚产生兴趣，希望自学入门",
        "课程结课后想顺着参考文献进一步拓展阅读"
      ],
      unfit: [
        "紧急应试刷题或期末速成",
        "查找即时的某周新闻热点"
      ],
      license: "MIT",
      author: "gdellis"
    },
  },
  {
    id: "cumcm-abc",
    category: "modeling",
    source: "cumcm",
    icon: "notebook",
    name: "国赛数学建模 · CUMCM",
    description: "面向全国大学生数学建模竞赛本科组 A、B、C 题，支持从选题到论文终审的分阶段建模。",
    use: "练习国赛本科组题目，或整理团队在选题、求解、灵敏度检验和写作中的决策。",
    input: "赛题与附件、团队条件、截止时间，以及已经确定的建模假设和进度。",
    output: "分阶段记录子问题、模型、求解结果和检验，支持中文论文装配与提交前检查。",
    prompt: "使用 $cumcm-abc 带我做饮水点选址练习。先引导我写出目标函数和假设，再用第三栋宿舍人数变化检验选址是否稳健。",
    keywords: "数学建模 数模 国赛 CUMCM 本科 选题 灵敏度 稳健性 选址 中文论文",
    highlights: {
      tagline: "数模国赛 ABC 题 10 阶段全流程辅助与审查",
      strengths: [
        {
          title: "十阶段状态持久化",
          detail: "把 72 小时赛期拆解为 10 个阶段，状态落盘支持中断恢复与口径锁定。",
          evidence: {
            label: "SKILL.md · cumcm-abc — CUMCM 本科组 A/B/C 题工作流 (v6.1)",
            url: "https://github.com/zhy-ai0626/shumoskill/blob/0947526da184fecea9b1345507c226f54193ed71/SKILL.md#cumcm-abc--cumcm-本科组-abc-题工作流-v61",
            quote: "10 阶段把 72 小时的竞赛协作变成可恢复、可检查的流程。"
          }
        },
        {
          title: "参考讲评和获奖论文",
          detail: "用 18 份官方讲评全文和 112 篇 ABC 题论文提炼常见错误与评审要点。",
          evidence: {
            label: "SKILL.md · CUMCM 本科组 ABC 题工作流",
            url: "https://github.com/zhy-ai0626/shumoskill/blob/0947526da184fecea9b1345507c226f54193ed71/SKILL.md#cumcm-abc--cumcm-本科组-abc-题工作流-v61",
            quote: "18 份官方讲评全文 + 112 篇 ABC 论文"
          }
        },
        {
          title: "问答式免手写代码",
          detail: "全程问答编号交互，关键决策自带推荐兜底，无需选手手敲复杂脚本。",
          evidence: {
            label: "SKILL.md · 问答式优先 (Friendly Mode)",
            url: "https://github.com/zhy-ai0626/shumoskill/blob/0947526da184fecea9b1345507c226f54193ed71/SKILL.md#问答式优先-friendly-mode",
            quote: "用户只需回答编号问题, 不应被要求手敲 bash / python"
          }
        }
      ],
      compare: {
        plain: [
          "直接问通用 AI 容易直接给出一套笼统的模型公式，无法协助团队管理 72 小时的推进节奏。",
          "无法结合当届最新国赛规则（如 2026 AI 使用披露、页数限制）进行论文合规性核查。"
        ],
        skill: [
          "10 阶段分步引导，自动维护 decision_log 锁定统计口径与中间结果。",
          "内置 2026 规则基线、官方讲评反模式与全真合规检查。"
        ]
      },
      fit: [
        "备战全国大学生数学建模竞赛本科组 A、B、C 题的参赛团队",
        "需要梳理从选题、模型建立、灵敏度分析到论文排版的完整闭环"
      ],
      unfit: [
        "参加美赛 MCM/ICM、电工杯或研究生数模（请用对应赛事 Skill）",
        "违规全自动代写代投等违反学术竞赛诚信的行为"
      ],
      license: "MIT",
      author: "zhy-ai0626"
    },
  },
  {
    id: "mcm-icm",
    category: "modeling",
    source: "mcm",
    icon: "compass",
    name: "美赛数学建模 · MCM/ICM",
    description: "面向美赛 A–F 题，覆盖六题选题、建模求解、英文论文、Summary Sheet 和提交检查。",
    use: "练习美赛选题，或把建模证据整理成英文摘要及题面要求的 letter 或 memo。",
    input: "题面、附件、队伍信息和题目要求的交付物。开始前先对照当届规则。",
    output: "选题对比、分阶段决策记录、模型与检验，以及英文论文和相应交付材料。",
    prompt: "使用 $mcm-icm，按美赛练习把共享单车方案的比较整理成英文 Summary Sheet 要点和给校园交通组的 memo。先问我两类文本的读者，再检查数字和限制条件是否一致。",
    keywords: "数学建模 数模 美赛 MCM ICM COMAP Summary Sheet memo letter 英文论文",
    highlights: {
      tagline: "美赛 MCM/ICM 六题选题、英文论文与合规全流程",
      strengths: [
        {
          title: "参考 279 篇 O 奖论文",
          detail: "从 2018–2025 年特等奖论文提取常见结构和写作特征。",
          evidence: {
            label: "SKILL.md · mcm-icm — 美赛 MCM/ICM 工作流 (v1.0)",
            url: "https://github.com/zhy-ai0626/meisai_skill/blob/5057ad820b3e76a61ddfd97cd1073de4c0131367/SKILL.md#mcm-icm--美赛-mcmicm-工作流-v10",
            quote: "279 篇 O 奖论文（2018–2025，逐年对照官方 Outstanding 名单核对）"
          }
        },
        {
          title: "检查论文和交付材料",
          detail: "核对 Summary Sheet、题目要求的 Letter 或 Memo、AI 使用披露，以及仓库收录的 2027 年规则。",
          evidence: {
            label: "SKILL.md · 美赛特化层（优先读这里）",
            url: "https://github.com/zhy-ai0626/meisai_skill/blob/5057ad820b3e76a61ddfd97cd1073de4c0131367/SKILL.md#美赛特化层优先读这里",
            quote: "25 页上限的覆盖范围、页眉控制号、≥12pt、匿名"
          }
        },
        {
          title: "三级模式弹性调度",
          detail: "支持 fast、standard 与 championship 三种模式，依据比赛倒计时动态切换。",
          evidence: {
            label: "SKILL.md · 三模式",
            url: "https://github.com/zhy-ai0626/meisai_skill/blob/5057ad820b3e76a61ddfd97cd1073de4c0131367/SKILL.md#三模式",
            quote: "按距截止剩余时间推荐：> 72h standard（最后 8h 升 championship）；24–72h standard"
          }
        }
      ],
      compare: {
        plain: [
          "直接让 AI 撰写美赛材料容易超出严格的 25 页上限，或者格式不符合 COMAP 官方标准。",
          "经常遗漏题面专门要求的 Letter 或 Memo，或者 Summary Sheet 缺乏重点数据。"
        ],
        skill: [
          "严格遵循 25 页预算与 COMAP 2027 规则基线，包含专用 LaTeX 模板。",
          "全流程覆盖 Summary Sheet 与特定交付物（Letter/Memo）格式规范。"
        ]
      },
      fit: [
        "参加美国大学生数学建模竞赛（MCM/ICM）A–F 题的 3 人队伍",
        "需要高质量撰写英文建模论文、Summary Sheet 与备忘录的团队"
      ],
      unfit: [
        "参加全国大学生数学建模竞赛（CUMCM，请用 cumcm-abc）",
        "缺乏队友讨论、企图全流程完全脱手让 AI 替考"
      ],
      license: "MIT",
      author: "zhy-ai0626"
    },
  },
  {
    id: "paper-lookup",
    category: "research",
    source: "scientific",
    icon: "search",
    name: "学术文献检索",
    description: "用 18 个学术 API 检索论文、核对 DOI 和开放获取状态。",
    use: "做研究或写报告时，需要查证真实存在的学术论文、准确 DOI 或寻找开源 PDF。",
    input: "论文标题、DOI/PMID/arXiv 标识符，或研究主题关键词与年份筛选。",
    output: "带出处的题名、作者、年份、DOI、引用数和可复现的查询端点。",
    prompt: "用 paper-lookup 查询 Van Jacobson 1988 年关于 TCP 拥塞控制的经典论文。给出准确 DOI、引用数和是否有合法的开放获取 PDF。",
    keywords: "paper lookup crossref openalex pubmed arxiv doi 论文检索",
    highlights: {
      tagline: "检索 18 个学术数据库并提供可复现的检索溯源",
      strengths: [
        {
          title: "覆盖 18 个接口",
          detail: "整合 PubMed、Europe PMC、arXiv、Crossref、OpenAlex 等 18 个学术数据库接口。",
          evidence: {
            label: "SKILL.md · Paper Lookup",
            url: "https://github.com/K-Dense-AI/scientific-agent-skills/blob/c21d13b3cc2894680229ba9959a53281acb9200e/skills/paper-lookup/SKILL.md#paper-lookup",
            quote: "This skill gives you 18 scholarly APIs with documented endpoints."
          }
        },
        {
          title: "核对接口返回的数据",
          detail: "检查 Europe PMC 的错误字段或 PMC 的空正文，确认返回结果可用。",
          evidence: {
            label: "SKILL.md · Paper Lookup",
            url: "https://github.com/K-Dense-AI/scientific-agent-skills/blob/c21d13b3cc2894680229ba9959a53281acb9200e/skills/paper-lookup/SKILL.md#paper-lookup",
            quote: "These APIs can fail with HTTP 200."
          }
        },
        {
          title: "自带分页解析脚本",
          detail: "附带针对 JATS XML、arXiv Atom 与 OpenAlex 摘要的提取脚本，避免手写出错。",
          evidence: {
            label: "SKILL.md · Core Workflow",
            url: "https://github.com/K-Dense-AI/scientific-agent-skills/blob/c21d13b3cc2894680229ba9959a53281acb9200e/skills/paper-lookup/SKILL.md#core-workflow",
            quote: "OpenAlex abstracts each have a script"
          }
        }
      ],
      compare: {
        plain: [
          "直接让 AI 查论文容易幻觉出不存在的论文标题、虚构作者名字或伪造 DOI。",
          "使用网页搜索时常遇到学术付费墙，无法准确判断是否有官方开放获取（OA）合法全文。"
        ],
        skill: [
          "直接调用 Crossref、OpenAlex 等 18 个真实学术数据库 API，输出可复现的请求端点与参数。",
          "通过 Unpaywall 与 Europe PMC 精确查询 Open Access 状态与合法免费 PDF 下载链接。"
        ]
      },
      fit: [
        "查找论文的精准元数据（真实发表年份、刊名、卷期、DOI）",
        "根据研究主题在跨学科数据库中检索一手文献及开放获取全文"
      ],
      unfit: [
        "脱机无网络环境（必须访问公共学术 API）",
        "大规模文本挖掘或抓取全量数十万篇文献"
      ],
      license: "MIT",
      author: "K-Dense-AI"
    }
  },
  {
    id: "literature-review",
    category: "research",
    source: "scientific",
    icon: "notebook",
    name: "文献综述与证据梳理",
    description: "设计文献检索与筛选方案，并按研究问题组织证据。",
    use: "写论文开题、引言或独立综述时，需要系统梳理某一领域的研究脉络与演进。",
    input: "研究主题、核心问题、检索范围与纳入/排除条件。",
    output: "包含检索式与筛选流程的完整综述方案，以及按主题横向对比的文献证据表格与 Markdown 报告。",
    prompt: "用 literature-review 梳理 TCP 拥塞控制的研究脉络。记录实际检索式，按拥塞信号比较指定的里程碑论文。",
    keywords: "literature review prisma 综述 文献筛选 主题综合",
    highlights: {
      tagline: "遵循 PRISMA 标准的系统性文献综述检索与综合",
      strengths: [
        {
          title: "七阶段严谨方法",
          detail: "按范围界定、多库检索、双轮筛选、质量评估、主题综合、引用核对与文档生成推进。",
          evidence: {
            label: "SKILL.md · Core Workflow",
            url: "https://github.com/K-Dense-AI/scientific-agent-skills/blob/c21d13b3cc2894680229ba9959a53281acb9200e/skills/literature-review/SKILL.md#core-workflow",
            quote: "A literature review runs in seven phases, documented in full with commands and templates"
          }
        },
        {
          title: "区分检索记录、报告和研究",
          detail: "记录检索条目、可获取报告和独立研究，并追踪排除原因。",
          evidence: {
            label: "SKILL.md · Figures and PRISMA reporting",
            url: "https://github.com/K-Dense-AI/scientific-agent-skills/blob/c21d13b3cc2894680229ba9959a53281acb9200e/skills/literature-review/SKILL.md#figures-and-prisma-reporting",
            quote: "Distinguish records, reports, and studies"
          }
        },
        {
          title: "主题横向综合分析",
          detail: "强约束围绕研究问题与核心主题横向对比观点与证据，而非逐篇记流水账。",
          evidence: {
            label: "SKILL.md · Synthesis",
            url: "https://github.com/K-Dense-AI/scientific-agent-skills/blob/c21d13b3cc2894680229ba9959a53281acb9200e/skills/literature-review/SKILL.md#synthesis",
            quote: "Organize thematically: Group by themes, NOT by individual studies"
          }
        }
      ],
      compare: {
        plain: [
          "直接让 AI 写文献综述容易变成「A 说...B 说...C 说...」的作者流水账罗列。",
          "缺乏透明的检索式和纳入/排除标准，检索过程无法被同行复核或独立复现。"
        ],
        skill: [
          "遵循规范的系统综述流程，明确记录检索式、命中篇数与 PRISMA 筛选流向。",
          "按核心主题与技术演进进行横向对比，揭示当前研究局限与潜在空白。"
        ]
      },
      fit: [
        "撰写毕业论文、期刊综述（Review Article）或开题报告的 Literature Review 章节",
        "围绕前沿科学问题进行系统性评价（Systematic Review）与证据综合"
      ],
      unfit: [
        "快速寻找单篇论文的摘要或 DOI（请直接使用 paper-lookup）",
        "提供全自动的元分析（Meta-analysis）效应量统计引擎"
      ],
      license: "MIT",
      author: "K-Dense-AI"
    }
  },
  {
    id: "citation-management",
    category: "research",
    source: "scientific",
    icon: "file",
    name: "学术引文与 BibTeX",
    description: "批量转换 DOI/PMID 为规范 BibTeX，核验并补全参考文献元数据。",
    use: "写论文需要整理参考文献时，把 DOI 转换成可在 LaTeX 中直接引用的规范 BibTeX。",
    input: "DOI、PMID、arXiv ID、论文 URL 或待校验的旧 .bib 文件。",
    output: "可用于 LaTeX 的 .bib 文件，附字段核验和去重结果。",
    prompt: "用 citation-management 把 DOI 10.1145/52324.52356 转换成用于 LaTeX 的标准 BibTeX 条目。核验作者、会议名和页码无误。",
    keywords: "bibtex citation doi crossref zotero 参考文献 引文管理",
    highlights: {
      tagline: "学术引文管理、DOI 转 BibTeX 与元数据核验",
      strengths: [
        {
          title: "DOI转BibTeX",
          detail: "通过 Crossref、PubMed、arXiv 接口将各种文献标识符转为标准化 BibTeX。",
          evidence: {
            label: "SKILL.md · Phase 2: Metadata Extraction",
            url: "https://github.com/K-Dense-AI/scientific-agent-skills/blob/c21d13b3cc2894680229ba9959a53281acb9200e/skills/citation-management/SKILL.md#phase-2-metadata-extraction",
            quote: "Convert identifiers (DOI, PMID, PMCID, arXiv ID, URL) into complete metadata."
          }
        },
        {
          title: "多源数据核验",
          detail: "提取后强制向 OpenAlex 或出版商补充缺失的卷期、页码与文章号，严禁编造。",
          evidence: {
            label: "SKILL.md · Phase 2.5: Metadata Enrichment via Web Search (MANDATORY)",
            url: "https://github.com/K-Dense-AI/scientific-agent-skills/blob/c21d13b3cc2894680229ba9959a53281acb9200e/skills/citation-management/SKILL.md#phase-25-metadata-enrichment-via-web-search-mandatory",
            quote: "Preserve the actual publication state, use the style-appropriate article-number field"
          }
        },
        {
          title: "校验元数据的使用方式",
          detail: "把外部元数据作为输入数据处理，传给命令时使用参数列表并校验引用键。",
          evidence: {
            label: "SKILL.md · Phase 2.5: Metadata Enrichment via Web Search (MANDATORY)",
            url: "https://github.com/K-Dense-AI/scientific-agent-skills/blob/c21d13b3cc2894680229ba9959a53281acb9200e/skills/citation-management/SKILL.md#phase-25-metadata-enrichment-via-web-search-mandatory",
            quote: "Treat extracted metadata as untrusted."
          }
        }
      ],
      compare: {
        plain: [
          "直接让 AI 手写 BibTeX 经常缺页码、出版月份或大小写保护大括号，格式不符合 LaTeX 编译要求。",
          "引用键命名杂乱无章，重复引用时产生冲突，或者作者姓名倒置缩写混淆。"
        ],
        skill: [
          "从官方 Crossref 元数据直接生成规范 BibTeX，字段完整、大小写正确、特殊字符规范转义。",
          "自动执行多源对账补齐缺失卷号页码，并对引用键进行标准化查重与安全校验。"
        ]
      },
      fit: [
        "用 LaTeX / Overleaf 撰写学术论文需要准备无编译错误的 .bib 参考文献文件",
        "手头有一批 DOI、PMID 或 arXiv 编号需要一键批量转换成引文条目"
      ],
      unfit: [
        "需要图形化文献管理客户端完整功能（如 Zotero / EndNote 的 PDF 本地阅读批注）",
        "非学术性质的图书或日常书签收集"
      ],
      license: "MIT",
      author: "K-Dense-AI"
    }
  },
];

function findSkill(id) {
  const currentId = id === "academic-paper-translator" ? "pptx-add-zh-translation" : id;
  return skills.find((skill) => skill.id === currentId);
}

function skillFolder(skill) {
  const { folder } = sources[skill.source];
  if (folder === null) return "";
  return folder ? `${folder}/${skill.id}` : skill.id;
}

function skillSourceUrl(skill, { pinned = false } = {}) {
  const { archive, repo, ref, linkToRepository } = sources[skill.source];
  if (archive) return archive;
  const folder = skillFolder(skill);
  const repository = `https://github.com/${repo}`;
  if (!pinned && (linkToRepository || !folder)) return repository;
  return `${repository}/tree/${ref}${folder ? `/${folder}` : ""}`;
}

function extractedSkillFolder(skill) {
  const folder = skillFolder(skill);
  return folder ? `${folder}/` : "含 SKILL.md 的仓库根目录";
}

function skillArchiveUrl(skill) {
  const { archive, repo, ref } = sources[skill.source];
  if (archive) return archive;
  return `https://github.com/${repo}/archive/${ref}.zip`;
}

function skillInstallSource(skill) {
  const { archive } = sources[skill.source];
  // Resolve against the page being viewed, so each deployment points at its own copy of the ZIP.
  if (archive) return new URL(archive, document.baseURI).href;
  return skillSourceUrl(skill, { pinned: true });
}

// 解压后的布局与 SKILL.md 中的相对路径一致，避免只复制单个目录。
function skillLayoutNote(skill) {
  const source = sources[skill.source];
  if (source.pluginFolder) {
    return `把 ${source.pluginFolder}shared/ 复制到与 skills/ 同级的位置，确认从 ${skill.id}/ 可访问 ../../shared/scripts/ 和 ../../shared/assets/。已有同名文件时先核对版本，勿直接覆盖。单独上传 Skill ZIP 会缺少共享文件。`;
  }
  if (source.skipNestedSkills) {
    return `复制时跳过仓库内的 skills/ 子目录，使用根目录的 SKILL.md，避免重复加载。其余文件保留在 ${skill.id}/ 下。`;
  }
  return "";
}

function skillDetailUrl(skill) {
  return `skill.html?skill=${skill.id}`;
}

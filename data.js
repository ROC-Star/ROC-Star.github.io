/**
 * ============================================================
 *  个人学术主页数据配置文件 (唯一需要经常修改的文件)
 *  只需替换下方示例内容，刷新页面即可看到效果。
 *  支持中英文双语切换 (zh / en)。
 * ============================================================
 */

window.SITE_DATA = {
  // 默认语言: "zh" 或 "en"
  defaultLang: "zh",

  // 头像路径（将你的照片放到 assets/ 目录并修改文件名即可）
  avatar: "assets/avatar.jpg",

  // 个人基本信息
  profile: {
    zh: {
      name: "Peng Ren",
      nameSub: "",
      role: "计算机专业博士研究生",
      affiliation: "吉林大学 · 计算机学院",
      location: "",
      office: "",
      email: "",
      cvLabel: "下载个人简历 (PDF)",
      cvUrl: "",
      // 左侧名片社交链接（请将下方链接替换为你的个人主页地址）
      socials: [
        { icon: "github", label: "GitHub", url: "https://github.com/ROC-Star" },
        { icon: "scholar", label: "谷歌学术", url: "https://scholar.google.com/citations?user=YOUR_ID" },
        { icon: "orcid", label: "ORCID", url: "https://orcid.org/0000-0000-0000-0000" }
      ]
    },
    en: {
      name: "Peng Ren",
      nameSub: "",
      role: "Ph.D. Student in Computer Science",
      affiliation: "College of Computer Science and Technology, Jilin University",
      location: "",
      office: "",
      email: "",
      cvLabel: "Download CV (PDF)",
      cvUrl: "",
      socials: [
        { icon: "github", label: "GitHub", url: "https://github.com/ROC-Star" },
        { icon: "scholar", label: "Google Scholar", url: "https://scholar.google.com/citations?user=YOUR_ID" },
        { icon: "orcid", label: "ORCID", url: "https://orcid.org/0000-0000-0000-0000" }
      ]
    }
  },

  // 页面导航与模块标题
  ui: {
    zh: {
      brand: "任鹏",
      pageTitle: "任鹏 | 个人学术主页",
      nav: [
        { id: "about", label: "关于我" },
        { id: "news", label: "动态" },
        { id: "publications", label: "发表论文" },
        { id: "experience", label: "教育与经历" },
        { id: "awards", label: "荣誉奖项" },
        { id: "service", label: "学术服务" }
      ],
      titles: {
        about: "关于我",
        interests: "研究方向",
        news: "最新动态",
        publications: "发表论文",
        experience: "教育与经历",
        awards: "荣誉奖项",
        service: "学术服务"
      },
      pubNote: "已发表 8 篇论文，以下列出全部 8 篇。",
      filters: [
        { key: "all", label: "全部" },
        { key: "selected", label: "代表作" },
        { key: "conference", label: "会议" },
        { key: "journal", label: "期刊" },
        { key: "preprint", label: "预印本" }
      ],
      copyBtn: "复制 BibTeX",
      copiedHint: "已复制到剪贴板！",
      footer: "最后更新：2026年12月 · 基于 GitHub Pages 构建"
    },
    en: {
      brand: "Peng Ren",
      pageTitle: "Peng Ren | Academic Homepage",
      nav: [
        { id: "about", label: "About" },
        { id: "news", label: "News" },
        { id: "publications", label: "Publications" },
        { id: "experience", label: "Experience" },
        { id: "awards", label: "Awards" },
        { id: "service", label: "Service" }
      ],
      titles: {
        about: "About Me",
        interests: "Research Interests",
        news: "News",
        publications: "Publications",
        experience: "Education & Experience",
        awards: "Honors & Awards",
        service: "Academic Service"
      },
      pubNote: "All 8 published papers are listed below.",
      filters: [
        { key: "all", label: "All" },
        { key: "selected", label: "Selected" },
        { key: "conference", label: "Conference" },
        { key: "journal", label: "Journal" },
        { key: "preprint", label: "Preprint" }
      ],
      copyBtn: "Copy BibTeX",
      copiedHint: "Copied to clipboard!",
      footer: "Last updated: December 2026 · Hosted on GitHub Pages"
    }
  },

  // 个人简介
  about: {
    zh: [
      "我是任鹏，现为吉林大学计算机学院计算机专业博士研究生。我的研究方向是<strong>显著性目标检测</strong>、<strong>伪装目标分割</strong>和<strong>开放词汇视觉感知</strong>。",
      "目前，我已在 CVPR、ICCV、IEEE TMM 等会议和期刊上发表了 <strong>8 篇论文</strong>。"
    ],
    en: [
      "I am Peng Ren, a Ph.D. student in computer science at the College of Computer Science and Technology, Jilin University. My research focuses on <strong>salient object detection</strong>, <strong>camouflaged object segmentation</strong>, and <strong>open-vocabulary visual perception</strong>.",
      "I have published <strong>8 papers</strong> in venues including CVPR, ICCV, and IEEE Transactions on Multimedia (TMM)."
    ]
  },

  interests: {
    zh: ["显著性目标检测", "伪装目标分割", "开放词汇视觉感知"],
    en: ["Salient Object Detection", "Camouflaged Object Segmentation", "Open-Vocabulary Visual Perception"]
  },

  news: {
    zh: [
      { date: "2026", text: "关于免训练开放词汇伪装目标分割的论文发表于 <strong>CVPR</strong>。" },
      { date: "2026", text: "两篇伪装目标分割论文发表于 <strong>IEEE TMM</strong>，分别研究深度信息辅助分割和双结构线索协同学习。" },
      { date: "2025", text: "开放词汇伪装目标分割论文《Seeing the Unseen》发表于 <strong>ICCV</strong>。" },
      { date: "2025", text: "伪装目标检测和 RGB-D 显著性目标检测的研究成果分别发表于 <strong>Knowledge-Based Systems</strong> 和 <strong>Neural Networks</strong>。" }
    ],
    en: [
      { date: "2026", text: "My paper on training-free open-vocabulary camouflaged object segmentation appeared at <strong>CVPR</strong>." },
      { date: "2026", text: "<strong>IEEE TMM</strong> published two of my papers on camouflaged object segmentation, one on depth cues and the other on learning from dual structural cues." },
      { date: "2025", text: "“Seeing the Unseen,” my paper on open-vocabulary camouflaged object segmentation, appeared at <strong>ICCV</strong>." },
      { date: "2025", text: "My papers on camouflaged object detection and RGB-D salient object detection appeared in <strong>Knowledge-Based Systems</strong> and <strong>Neural Networks</strong>, respectively." }
    ]
  },

  publications: [
    {
      type: "journal",
      venueShort: "IEEE TMM 2026",
      thumbnail: "assets/publications/depth-fusion.svg",
      title: "Depth-assisted Camouflaged Object Segmentation via Frequency-domain Fusion and High-order Interaction",
      venue: "IEEE Transactions on Multimedia, 2026, 28: 6865–6876.",
      links: [
        { icon: "pdf", label: "PDF", url: "#" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "conference",
      venueShort: "CVPR 2026",
      thumbnail: "assets/publications/object-binding.svg",
      title: "Training-Free Open-Vocabulary Camouflaged Object Segmentation via Fine-Grained Object Binding and Adaptive Hybrid Prompt",
      venue: "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, 2026: 24960–24969.",
      links: [
        { icon: "pdf", label: "PDF", url: "#" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "journal",
      venueShort: "IEEE TMM 2026",
      thumbnail: "assets/publications/dual-cues.svg",
      title: "Accurate Camouflaged Object Segmentation via Dual-Structural Cues Collaborative Learning",
      venue: "IEEE Transactions on Multimedia, 2026, 28: 11981–11991.",
      links: [
        { icon: "pdf", label: "PDF", url: "#" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "journal",
      venueShort: "KBS 2025",
      thumbnail: "assets/publications/esnet.svg",
      title: "ESNet: An Efficient Skeleton-guided Network for Camouflaged Object Detection",
      venue: "Knowledge-Based Systems, 2025, 311: 113056–113068.",
      links: [
        { icon: "pdf", label: "PDF", url: "#" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "conference",
      venueShort: "ICCV 2025",
      thumbnail: "assets/publications/semantic-alignment.svg",
      title: "Seeing the Unseen: A Semantic Alignment and Context-Aware Prompt Framework for Open-Vocabulary Camouflaged Object Segmentation",
      venue: "Proceedings of the IEEE/CVF International Conference on Computer Vision, 2025: 23657–23666.",
      links: [
        { icon: "pdf", label: "PDF", url: "#" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "journal",
      venueShort: "Neural Networks 2025",
      thumbnail: "assets/publications/rgbd-saliency.svg",
      title: "Bio-inspired Two-stage Network for Efficient RGB-D Salient Object Detection",
      venue: "Neural Networks, 2025, 185: 107244–107258.",
      links: [
        { icon: "pdf", label: "PDF", url: "#" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "journal",
      venueShort: "IEEE TMM 2024",
      thumbnail: "assets/publications/catnet.svg",
      title: "CATNet: A Cascaded and Aggregated Transformer Network for RGB-D Salient Object Detection",
      venue: "IEEE Transactions on Multimedia, 2024, 26: 2249–2262.",
      hot: true,
      award: { zh: "ESI 热点论文", en: "ESI Hot Paper" },
      links: [
        { icon: "pdf", label: "PDF", url: "#" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "journal",
      venueShort: "KBS 2024",
      thumbnail: "assets/publications/magnet.svg",
      title: "MAGNet: Multi-Scale Awareness and Global Fusion Network for RGB-D Salient Object Detection",
      venue: "Knowledge-Based Systems, 2024, 299: 112126.",
      hot: true,
      award: { zh: "ESI 热点论文", en: "ESI Hot Paper" },
      links: [
        { icon: "pdf", label: "PDF", url: "#" },
        { icon: "code", label: "Code", url: "#" }
      ]
    }
  ],

  experience: {
    zh: [
      { role: "计算机专业博士研究生", period: "在读", org: "吉林大学 · 计算机学院", desc: "" }
    ],
    en: [
      { role: "Ph.D. Student in Computer Science", period: "Present", org: "College of Computer Science and Technology, Jilin University", desc: "" }
    ]
  },

  awards: { zh: [], en: [] },
  service: {
    zh: "担任 CVPR、ICCV、AAAI、ACM MM、TMM、TCSVT、TIP、KBS 和 PR 的审稿人。",
    en: "I serve as a reviewer for CVPR, ICCV, AAAI, ACM MM, TMM, TCSVT, TIP, KBS, and PR."
  }
};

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

  // 访客地球组件：默认使用内置旋转地球 + 不蒜子实时访问量；
  // 如已在 clustrmaps.com 注册并获得 d 参数，填入 clustrmapsId 即可自动切换为 ClustrMaps 地球
  visitorGlobe: {
    clustrmapsId: ""
  },

  // 个人基本信息
  profile: {
    zh: {
      name: "Peng Ren",
      nameSub: "",
      role: "吉林大学博士生",
      affiliation: "主要研究计算机视觉和深度学习",
      location: "",
      office: "",
      email: "",
      cvLabel: "下载个人简历 (PDF)",
      cvUrl: "",
      // 左侧名片社交链接（请将下方链接替换为你的个人主页地址）
      socials: [
        { icon: "github", label: "GitHub", url: "https://github.com/ROC-Star" },
        { icon: "scholar", label: "谷歌学术", url: "https://scholar.google.com/citations?user=YOUR_ID" },
        { icon: "orcid", label: "ORCID", url: "https://orcid.org/0000-0000-0000-0000" },
        { icon: "email", label: "Email", url: "mailto:renpeng24@mails.jlu.edu.cn" }
      ]
    },
    en: {
      name: "Peng Ren",
      nameSub: "",
      role: "Ph.D. Student, Jilin University",
      affiliation: "Computer Vision & Deep Learning",
      location: "",
      office: "",
      email: "",
      cvLabel: "Download CV (PDF)",
      cvUrl: "",
      socials: [
        { icon: "github", label: "GitHub", url: "https://github.com/ROC-Star" },
        { icon: "scholar", label: "Google Scholar", url: "https://scholar.google.com/citations?user=YOUR_ID" },
        { icon: "orcid", label: "ORCID", url: "https://orcid.org/0000-0000-0000-0000" },
        { icon: "email", label: "Email", url: "mailto:renpeng24@mails.jlu.edu.cn" }
      ]
    }
  },

  // 页面导航与模块标题
  ui: {
    zh: {
      brand: "任鹏",
      pageTitle: "任鹏 | 个人主页",
      nav: [
        { id: "about", label: "首页" },
        { id: "publications", label: "发表论文", href: "publications.html" },
        { id: "experience", label: "教育与经历", href: "experience.html" },
        { id: "awards", label: "荣誉奖项" },
        { id: "service", label: "学术服务" }
      ],
      pubPageTitle: "发表论文 | 任鹏",
      expPageTitle: "教育与经历 | 任鹏",
      allPubsLink: "查看全部论文 →",
      titles: {
        about: "个人简介",
        interests: "研究方向",
        news: "最新动态",
        selectedWork: "代表性工作",
        publications: "发表论文",
        experience: "教育与经历",
        awards: "荣誉奖项",
        service: "学术服务"
      },
      pubNote: "",
      filters: [
        { key: "all", label: "全部" },
        { key: "selected", label: "代表作" },
        { key: "conference", label: "会议" },
        { key: "journal", label: "期刊" },
        { key: "preprint", label: "预印本" }
      ],
      copyBtn: "复制 BibTeX",
      copiedHint: "已复制到剪贴板！",
      backToTop: "返回顶部",
      searchPlaceholder: "搜索论文标题、期刊或会议...",
      allYears: "全部年份",
      noPubsFound: "未找到匹配的论文。",
      footer: "© 2026 Peng Ren"
    },
    en: {
      brand: "Peng Ren",
      pageTitle: "Peng Ren | Homepage",
      nav: [
        { id: "about", label: "Home" },
        { id: "publications", label: "Publications", href: "publications.html" },
        { id: "experience", label: "Experience", href: "experience.html" },
        { id: "awards", label: "Awards" },
        { id: "service", label: "Service" }
      ],
      pubPageTitle: "Publications | Peng Ren",
      expPageTitle: "Experience | Peng Ren",
      allPubsLink: "View all publications →",
      titles: {
        about: "Bio",
        interests: "Research Interests",
        news: "News",
        selectedWork: "Selected Work",
        publications: "Publications",
        experience: "Education & Experience",
        awards: "Honors & Awards",
        service: "Academic Service"
      },
      pubNote: "",
      filters: [
        { key: "all", label: "All" },
        { key: "selected", label: "Selected" },
        { key: "conference", label: "Conference" },
        { key: "journal", label: "Journal" },
        { key: "preprint", label: "Preprint" }
      ],
      copyBtn: "Copy BibTeX",
      copiedHint: "Copied to clipboard!",
      backToTop: "Back to top",
      searchPlaceholder: "Search by title, venue, or keyword...",
      allYears: "All Years",
      noPubsFound: "No matching publications found.",
      footer: "© 2026 Peng Ren"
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
      { date: "2026", text: "🎉 荣获 <strong>博士研究生国家奖学金</strong>。" },
      { date: "2026", text: "🎉 荣获 <strong>华为奖学金</strong>。" },
      { date: "2026", text: "🎉 荣获 <strong>研究生学术业绩奖学金</strong>。" },
      { date: "2026", text: "🎉 一篇论文被 <strong>CVPR 2026</strong> 录用。" },
      { date: "2026", text: "🎉 两篇论文被 <strong>IEEE TMM 2026</strong> 录用。" },
      { date: "2025", text: "🎉 一篇论文被 <strong>ICCV 2025</strong> 录用。" },
      { date: "2025", text: "🎉 两篇论文分别被 <strong>Knowledge-Based Systems</strong> 和 <strong>Neural Networks</strong> 录用。" },
      { date: "2024", text: "🎉 两篇论文分别被 <strong>IEEE TMM</strong> 和 <strong>Knowledge-Based Systems</strong> 录用（均入选 ESI 高被引论文）。" }
    ],
    en: [
      { date: "2026", text: "🎉 Awarded the <strong>National Scholarship for Ph.D. Students</strong>." },
      { date: "2026", text: "🎉 Awarded the <strong>Huawei Scholarship</strong>." },
      { date: "2026", text: "🎉 Awarded the <strong>Graduate Academic Achievement Scholarship</strong>." },
      { date: "2026", text: "🎉 One paper is accepted by <strong>CVPR 2026</strong>." },
      { date: "2026", text: "🎉 Two papers are accepted by <strong>IEEE TMM 2026</strong>." },
      { date: "2025", text: "🎉 One paper is accepted by <strong>ICCV 2025</strong>." },
      { date: "2025", text: "🎉 Two papers are accepted by <strong>Knowledge-Based Systems</strong> and <strong>Neural Networks</strong>." },
      { date: "2024", text: "🎉 Two papers are accepted by <strong>IEEE TMM</strong> and <strong>Knowledge-Based Systems</strong> (both selected as ESI Highly Cited Papers)." }
    ]
  },

  publications: [
    {
      type: "journal",
      selected: true,
      venueShort: "IEEE TMM 2026",
      thumbnail: "assets/publications/depth-fusion.png",
      title: "Depth-assisted Camouflaged Object Segmentation via Frequency-domain Fusion and High-order Interaction",
      venue: "IEEE Transactions on Multimedia, 2026, 28: 6865–6876.",
      links: [
        { icon: "pdf", label: "PDF", url: "https://doi.org/10.1109/TMM.2026.3668692" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "conference",
      selected: true,
      venueShort: "CVPR 2026",
      thumbnail: "assets/publications/object-binding.png",
      title: "Training-Free Open-Vocabulary Camouflaged Object Segmentation via Fine-Grained Object Binding and Adaptive Hybrid Prompt",
      venue: "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, 2026: 24960–24969.",
      links: [
        { icon: "pdf", label: "PDF", url: "https://openaccess.thecvf.com/content/CVPR2026/papers/Ren_Training-Free_Open-Vocabulary_Camouflaged_Object_Segmentation_via_Fine-Grained_Object_Binding_and_CVPR_2026_paper.pdf" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "journal",
      selected: true,
      venueShort: "IEEE TMM 2026",
      thumbnail: "assets/publications/dual-cues.png",
      title: "Accurate Camouflaged Object Segmentation via Dual-Structural Cues Collaborative Learning",
      venue: "IEEE Transactions on Multimedia, 2026, 28: 11981–11991.",
      links: [
        { icon: "pdf", label: "PDF", url: "https://doi.org/10.1109/TMM.2026.3714331" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "journal",
      venueShort: "KBS 2025",
      thumbnail: "assets/publications/esnet.png",
      title: "ESNet: An Efficient Skeleton-guided Network for Camouflaged Object Detection",
      venue: "Knowledge-Based Systems, 2025, 311: 113056–113068.",
      links: [
        { icon: "pdf", label: "PDF", url: "https://doi.org/10.1016/j.knosys.2025.113056" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "conference",
      venueShort: "ICCV 2025",
      thumbnail: "assets/publications/semantic-alignment.png",
      title: "Seeing the Unseen: A Semantic Alignment and Context-Aware Prompt Framework for Open-Vocabulary Camouflaged Object Segmentation",
      venue: "Proceedings of the IEEE/CVF International Conference on Computer Vision, 2025: 23657–23666.",
      links: [
        { icon: "pdf", label: "PDF", url: "https://openaccess.thecvf.com/content/ICCV2025/papers/Ren_Seeing_the_Unseen_A_Semantic_Alignment_and_Context-Aware_Prompt_Framework_ICCV_2025_paper.pdf" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "journal",
      venueShort: "Neural Networks 2025",
      thumbnail: "assets/publications/rgbd-saliency.png",
      title: "Bio-inspired Two-stage Network for Efficient RGB-D Salient Object Detection",
      venue: "Neural Networks, 2025, 185: 107244–107258.",
      links: [
        { icon: "pdf", label: "PDF", url: "https://doi.org/10.1016/j.neunet.2025.107244" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "journal",
      selected: true,
      venueShort: "IEEE TMM 2024",
      thumbnail: "assets/publications/catnet.png",
      title: "CATNet: A Cascaded and Aggregated Transformer Network for RGB-D Salient Object Detection",
      venue: "IEEE Transactions on Multimedia, 2024, 26: 2249–2262.",
      hot: true,
      award: { zh: "ESI 高被引论文", en: "ESI Highly Cited Paper" },
      links: [
        { icon: "pdf", label: "PDF", url: "https://doi.org/10.1109/TMM.2023.3294003" },
        { icon: "code", label: "Code", url: "#" }
      ]
    },
    {
      type: "journal",
      venueShort: "KBS 2024",
      thumbnail: "assets/publications/magnet.png",
      title: "MAGNet: Multi-Scale Awareness and Global Fusion Network for RGB-D Salient Object Detection",
      venue: "Knowledge-Based Systems, 2024, 299: 112126.",
      hot: true,
      award: { zh: "ESI 高被引论文", en: "ESI Highly Cited Paper" },
      links: [
        { icon: "pdf", label: "PDF", url: "https://doi.org/10.1016/j.knosys.2024.112126" },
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

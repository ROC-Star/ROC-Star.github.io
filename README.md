# 个人学术主页（GitHub Pages 模板）

这是一个 **零依赖、纯 HTML + CSS + JS** 的现代双栏卡片风个人学术主页模板，支持 **中英文一键切换**、**深浅色主题切换**、**论文分类筛选** 与 **BibTeX 一键复制弹窗**。

## 文件结构

```text
academic-homepage/
├── index.html                  # 页面骨架
├── styles.css                  # 现代双栏卡片风样式（含深色模式与响应式布局）
├── data.js                     # ★ 核心配置文件（几乎所有内容只需改这一个文件）
├── app.js                      # 页面渲染与交互逻辑
├── assets/
│   └── avatar-placeholder.svg  # 占位头像（可替换为你的个人照片，如 photo.jpg）
└── README.md                   # 使用与部署说明
```

## 快速定制

1. **修改个人信息与内容**：打开 [data.js](data.js)，按中文（`zh`）与英文（`en`）替换：
   - `profile`：姓名、头衔、单位、办公地点、邮箱、社交链接（Google Scholar / GitHub / ORCID 等）、简历链接
   - `about` / `interests`：个人简介与研究方向标签
   - `news`：最新学术动态
   - `publications`：论文列表（支持 `conference` / `journal` / `preprint` 分类、`selected` 代表作高亮、`award` 标签与 `bibtex` 引用）
   - `experience` / `awards` / `service`：教育与实习经历、荣誉奖项、审稿与助教服务
2. **替换头像与简历**：
   - 将个人照片放入 `assets/`（例如 `assets/photo.jpg`），并把 `data.js` 中的 `avatar` 改为 `"assets/photo.jpg"`。
   - 将简历 PDF 放入 `assets/cv.pdf`，并把 `profile.zh.cvUrl` / `profile.en.cvUrl` 改为 `"assets/cv.pdf"`。

## 本地预览

直接双击打开 `index.html` 即可预览，或在本目录启动静态服务器：

```bash
python3 -m http.server 8000
```

然后浏览器访问 `http://localhost:8000`。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个 **Public** 仓库，仓库名设为：`<你的GitHub用户名>.github.io`
2. 在本目录初始化并推送代码：

```bash
git init
git add .
git commit -m "Initial academic homepage"
git branch -M main
git remote add origin https://github.com/<你的GitHub用户名>/<你的GitHub用户名>.github.io.git
git push -u origin main
```

3. 打开仓库的 **Settings → Pages**：
   - **Source** 选择 `Deploy from a branch`
   - **Branch** 选择 `main`、目录选择 `/ (root)`，点击 **Save**
4. 等待 1～2 分钟，即可通过 `https://<你的GitHub用户名>.github.io` 访问你的个人学术主页。

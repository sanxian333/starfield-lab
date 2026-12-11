# 星野研究所 · AI 创意作品集

> 四个人工智能创意小作品：月亮邮局、文字体温计、时间邮差、故事种子。
> 一个链接，全部体验。
> 源码仓库：https://github.com/sanxian333/starfield-lab

这是《人工智能基础与应用》课程的结课作品。整个项目是一个**纯前端静态网站**：不需要服务器、不需要数据库、不需要申请任何 API Key，把文件放到 GitHub 仓库里开启 Pages，就能得到一个任何人都能打开的公开链接。

---

## 一、作品一览

| 作品 | 一句话介绍 | 用到的 AI 思路 |
|---|---|---|
| ☾ **月亮邮局**（主推） | 选一种心情、写下心事，收到一封来自夜空的温柔回信，还能收藏进「星光信廊」 | 情绪分类 + 关键词匹配 + 语料组合式文本生成 |
| 🌡️ **文字体温计** | 给一段文字量「情绪温度」，读出情绪倾向、正面/负面关键词，并给出表达建议 | 情感分析（词典 + 规则打分） |
| ⏳ **时间邮差** | 写给未来的自己，封存成一颗时间胶囊，到期才能拆开 | 文本扩写 + 本地时序存储 |
| 📖 **故事种子** | 输入一个词，生成一段带场景的小故事 | 模板化叙事生成 + 意象联想 |

## 二、技术说明

- **纯静态实现**：只有 `index.html` / `style.css` / `app.js` 三个文件，无构建步骤、无第三方依赖。
- **数据存储**：信件与胶囊保存在浏览器的 `localStorage`（键名 `moonpost_letters_v1`、`starfield_capsules_v1`），不上传任何服务器，隐私安全。
- **「AI」如何工作**：采用**基于规则与语料的本地生成**方式——先识别用户情绪或关键词，再从分类语料库中挑选并组合出贴合语境的回信/故事。它不调用联网大模型，因此**无需 API Key、不会失效、零成本**，非常适合课程演示。
- **视觉呈现**：Canvas 星空背景、流星动画、渐变发光、卡片翻转等纯 CSS/JS 效果。

## 三、目录结构

```
starfield-lab/
├── index.html     # 页面结构：首页 + 四个作品模块
├── style.css      # 全部样式与动画
├── app.js         # 交互逻辑与文本生成引擎
├── README.md      # 本说明文件
└── docs/          # 提交材料
    ├── 实验报告_月亮邮局.docx
    └── AI交互记录.docx
```

## 四、本地运行（三种方式，任选其一）

1. **最简单**：双击 `index.html`，用浏览器直接打开。
2. **推荐**：在本目录打开命令行，运行 `python -m http.server 8000`，然后访问 `http://localhost:8000`。
3. 用 VS Code 的 "Live Server" 插件右键 → Open with Live Server。

## 五、部署到 GitHub Pages（新手手把手）

> 目标是拿到形如 `https://sanxian333.github.io/仓库名/` 的公开链接，任何人都能打开。

### 第 1 步：注册 / 登录 GitHub
打开 <https://github.com>，注册账号（或登录已有账号）。

### 第 2 步：新建仓库
1. 点右上角 **+** → **New repository**。
2. **Repository name** 填英文小写，例如 `starfield-lab`（建议纯小写字母和连字符，不要用中文或空格）。
3. 勾选 **Public**（公开，否则 Pages 无法访问）。
4. **不要**勾选 "Add a README file" 等任何初始化选项，保持空仓库。
5. 点 **Create repository**。

### 第 3 步：上传文件
在仓库页面的 "Quick setup" 里点 **uploading an existing file**，把 `index.html`、`style.css`、`app.js`（以及 README.md）四个文件全部拖进去，拉到最下面点 **Commit changes**。

> 也可以用命令行：
> ```bash
> git clone 你的仓库地址
> cd starfield-lab
> cp /path/to/index.html /path/to/style.css /path/to/app.js .
> git add . && git commit -m "init: AI 作品集" && git push
> ```

### 第 4 步：开启 Pages
1. 进入仓库 →顶部 **Settings** 选项卡。
2. 左侧栏点 **Pages**。
3. "Build and deployment" → **Source** 选择 **Deploy from a branch**。
4. **Branch** 选 `main`（或 `master`），文件夹保持 `/(root)`。
5. 点 **Save**。

### 第 5 步：拿到链接
等 1–2 分钟刷新页面，顶部会出现绿色提示 **Your site is live at ...**，形如：

```
https://sanxian333.github.io/starfield-lab/
```

这就是成果链接，填进实验报告并提交给老师即可。

### 常见问题
- **链接打开是 404**：确认仓库是 Public、分支选对、文件在根目录且入口文件名为 `index.html`。
- **改了文件但页面没变**：Pages 有缓存，等 1–2 分钟或强制刷新（Ctrl+F5）。
- **不想公开源码**：可以只把成品链接交给老师，源码仓库设为私有后用 Pages 的 GitHub Actions 方案（进阶，课程无需）。

---

## 六、提交清单对照（老师要求）

| 老师要求 | 对应材料 |
|---|---|
| ① 最终作品（可访问、可运行） | GitHub Pages 成果链接 |
| ② 源文件与制作说明（仓库链接 + 项目介绍 / 功能说明 / 源代码 / 运行方法） | 本仓库 + 本 README + 实验报告 |
| ③ AI 交互记录（完整对话 + 关键迭代节点） | 随附的《AI 交互记录》文档 |
| ④ 补充材料（可选） | 网站本身即为可视化演示，可另录屏 |

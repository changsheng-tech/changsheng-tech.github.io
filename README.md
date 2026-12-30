# 长生科技

长生科技公司主页（GitHub 组织主页站点）。当前承载首个服务「长生存档」：个人数字资产的收集、归档与检索；后续新服务在此扩展。

> 结构约定：站点是**公司级主页**，服务只作为区块或子页面存在，不要把单一服务名当作站点标题——`<title>`、首页 H1、导航字标、页脚版权行都只出现「长生科技」，服务名只出现在服务区块与定价页标题里。

技术栈：**Vite + React + HashRouter**。含首页、定价页、本地检索演示、存储介质选购建议与 FAQ；构建产物为纯静态文件，可直接部署到 GitHub Pages。

- 仓库：`changsheng-tech/changsheng-tech.github.io`（Organization `changsheng-tech` / 仓库 `changsheng-tech.github.io`）
- 站点地址：https://changsheng-tech.github.io/

> 关于 handle：GitHub 上两个汉字的拼音 handle（`cangsheng` / `changsheng` / `changcun` / `yicun` 等）均已被占用，因此最终选用组织名 `changsheng-tech`。选用它的原因：`-tech` 与公司主体名「长生科技」一致，后续新增业务线不必再换组织。一旦绑定自定义域名，handle 不再对访客可见，故无需为 handle 更换品牌名。

> 注意：所有未确认的套餐价格、联系方式均为占位，页面不包含任何真实个人信息；正式上线前请替换为真实信息并自行审核合规内容。

## 为什么用组织主页站点

GitHub Pages 有两种站点，差别只由**仓库名**决定：

| 类型 | 仓库命名要求 | 访问地址 | 数量限制 |
|---|---|---|---|
| 组织主页站点（org site） | 必须严格为 `<org>.github.io` | 根路径 `https://<org>.github.io/` | 每个组织**只有一个** |
| 项目站点（project site） | 任意名字，例如 `changsheng` | 带子目录 `https://<org>.github.io/changsheng/` | 不限 |

因此本仓库命名为 `changsheng-tech.github.io`，站点就是 `https://changsheng-tech.github.io/`，不带 `/changsheng/` 这段子目录。好处：

- 对外只有一个主域名式地址，短、好记，适合印在名片、二维码和物料上；
- 主页站点占据根路径，后续产品页可以直接做成子路径，例如 `/guicang`（归藏）、`/biancha`（便查），而不会被某个项目站点的前缀挤占；
- 品牌升级时（从「存档」扩到更多业务线），根站点可承载总入口与导航，各产品页作为独立子路径或独立仓库并存，不需要重新搬站点。

代价与约束：组织主页站点仓库名不可随意改动，改名即失去根路径（详见下文「仓库改名会导致 Pages 地址变化」）。

> ⚠️ 仓库名本身带点号（`changsheng-tech.github.io`）。写部署脚本、Dockerfile、CI 配置或 `rsync`/`scp` 目标路径时，**不要把 `.github.io` 当成文件扩展名截断**（例如别用 `${name%.*}` 取「主名」），否则会把仓库名截成 `changsheng-tech`，推到一个不存在的仓库或覆盖错误的目录。


## 功能范围（第一版）

- **首页**（公司级）：Hero 主张、**「我们的服务」**（当前仅「长生存档」一张服务卡，三个能力标签：归仓 / 存档 / 便查）、「长生存档支持的数据」、「长生存档怎么交付」、便查演示、隐私与边界、3-2-1 备份原则、CTA。
- **定价页**（服务级，标题「长生存档 · 定价」，开头注明价格仅针对该服务）：
  - 1 对 1 需求咨询 **¥50/次**；
  - 按平台 / 数据类型的套餐占位（`¥___ 待确认`），不编造价格、案例、数据量或成功率；
  - 存储介质选购建议（机械硬盘 / SSD / 移动硬盘 / U 盘 / NAS），仅提供京东搜索跳转，不抓取实时价格、不写死商品 ID；
  - FAQ 与合规免责声明。
- **本地检索演示**：在浏览器内导入本地文本 / JSON（或粘贴文本）进行关键词匹配。**所有解析均在本地完成，不上传任何数据**；它只是演示原型，不是正式全文检索引擎。

## 本地运行

要求 Node.js 18+（推荐 20/22）。

```bash
npm install
npm run dev
```

启动后按终端提示打开 `http://localhost:5173`。

## 构建

```bash
npm run build
```

产物输出到 `dist/`，可直接用任意静态服务器预览：

```bash
npm run preview
```

## 首次创建仓库并推送

先在组织 `changsheng-tech` 下新建空仓库 **`changsheng-tech.github.io`**：可见性选 **Public**，**不要勾选** Add a README / .gitignore / license。然后在本目录下执行：

```bash
git init -b main
git add .
git commit -m "chore: init 长生存档 site"
git remote add origin git@github.com:changsheng-tech/changsheng-tech.github.io.git
git push -u origin main
```

## 部署到 GitHub Pages

### 方式一：GitHub Actions（推荐）

仓库已内置 `.github/workflows/deploy.yml`，为标准 Pages 流程：

1. 将本项目推送到 `changsheng-tech/changsheng-tech.github.io` 的 `main` 分支。
2. 仓库 `Settings → Pages → Build and deployment → Source` 选择 **GitHub Actions**。
3. 每次 push 到 `main` 会自动构建并发布；也可在 Actions 页面手动运行。

部署完成后访问 https://changsheng-tech.github.io/

### 方式二：gh-pages 分支

```bash
npm install -D gh-pages
npm run build
npx gh-pages -d dist
```

然后在仓库 `Settings → Pages` 中选择 `gh-pages` 分支的根目录（或 `/docs`，按 gh-pages 实际发布目录选择）。

### 资源路径说明（根路径部署）

`vite.config.js` 中设置了 `base: './'`，资源使用相对路径，构建产物中的引用形如 `./assets/index-xxx.js`，与仓库名无关；路由使用 `HashRouter`（URL 形如 `/#/pricing`），因此在 GitHub Pages 上任意路径刷新都不会出现 404。

- 组织主页站点部署在根路径 `https://changsheng-tech.github.io/`：保持 `base: './'` 即可，**不要改成绝对路径** `'/'`，否则将来把页面挂到 `/guicang` 这类子路径时会被打断。
- 绑定自定义域名（如 `changsheng.tech`）：同样保持 `base: './'`，无需改动。

### 仓库必须设为 public

GitHub Pages 的免费版（GitHub Free 个人账号与免费 Organization）只对 **public 仓库** 提供站点发布能力，private 仓库发布 Pages 需要 GitHub Pro / Team / Enterprise 套餐。因此 `changsheng-tech/changsheng-tech.github.io` 必须保持 **public**，否则 `https://changsheng-tech.github.io/` 无法访问。

public 的含义是**源码公开可读**，因此：

- 页面里的所有文案、价格、联系方式在公开仓库中都能被看到，别把不该公开的内容写进源码；
- 上线前务必确认 `src/data/content.js`、`index.html` 中没有内部备注、真实客户信息或未公开的定价草稿。

### 禁止提交密钥配置

- **不要提交 `.env`、`.env.local`、`.env.*.local` 等任何环境变量文件**，以及任何支付、密钥、Token、证书、私钥配置。仓库已内置 `.gitignore`，请勿通过 `git add -f` 绕过。
- 密钥与敏感配置一律走 **GitHub Secrets**：仓库 `Settings → Secrets and variables → Actions → New repository secret`，在 workflow 中通过 `${{ secrets.XXX }}` 引用。
- 本项目当前是纯静态站点、构建不需要任何密钥；后续接入支付、统计、表单服务时，也不要把密钥写进前端代码（前端变量会被打包进公开产物）。此类能力应由后端或 Serverless 函数持有密钥，前端只调用接口。
- 若曾误提交密钥：立即在服务方控制台轮换/吊销，再用 `git filter-repo` 清理历史；仅删除文件不删除历史是不够的。

### 仓库改名会导致 Pages 地址变化

Pages 地址由「组织名 + 仓库名」拼成。组织主页站点仓库一旦改名（不再是 `<org>.github.io`）或转移到其他组织，`https://changsheng-tech.github.io/` 会立即 404——它不再是主页站点，只会变成带子目录的项目站点；已经散出去的链接、二维码、名片、搜索结果全部失效，且搜索引擎收录需要重新累积。

因此：**定稿后不要随意改仓库名或转移仓库归属。** 确需改名时，同步更新 README 中的站点地址、`package.json` 描述、对外宣传物料与自定义域名配置，并在旧地址做好跳转说明。

## 需要替换的占位内容

集中在 `src/data/content.js`：

- `CONTACT.wechat` / `CONTACT.email`：真实咨询联系方式；
- `PACKAGES`：各套餐的真实价格、范围与备注；
- `STORAGE_MEDIA`：介质建议（如调整容量建议）；
- `FAQS`、`DISCLAIMER`：按实际业务与法律意见审核。

品牌名统一为「长生」，出现在 `index.html`、`src/components/Navbar.jsx`、`src/components/Footer.jsx`。

## 品牌资产

品牌资产位于 `public/brand/` 与 `public/`，均为去底的透明 PNG，**直接使用，不要重新生成或修改**（缩放、量化与压缩已完成）。

| 文件 | 尺寸 | 用途 |
|---|---|---|
| `public/brand/logo-horizontal.png` | 720×263 | 网页导航栏横版组合（朱印 + 黑色「长生」），唯一用于网页页眉的版本 |
| `public/brand/logo-horizontal-white.png` | 720×263 | 同上反白版，用于深色底（深色页眉、深色 banner） |
| `public/brand/logo-seal.png` | 512×514 | 印章单体，彩色 |
| `public/brand/logo-seal-white.png` | 512×514 | 印章单体反白 |
| `public/brand/logo-lockup-white-on-dark.png` | 640×640 | 正方形反白组合，用于深色背景物料（社媒头像、封面、深色海报） |
| `public/brand/logo-lockup-textured.png` | 640×842 | 带磨损质感的印刷/实物印章版，**仅用于纸质与印章场景，不要用在网页** |
| `public/favicon-16.png` / `-32.png` / `-180.png` / `-512.png` | 16/32/180/512 正方 | 站点图标：16/32 供浏览器标签，180 供 Apple 设备主屏，512 供 PWA/分享缩略 |

品牌色：

- 朱红 `#B92C16`（印章与主色，已写入 `<meta name="theme-color">`）
- 纸白 `#FBF9F6`（浅色底）

印章图形取自甲骨文「生」：下横为地，上为破土草芽，本义草木萌发。

接入要点：导航栏通过 `import.meta.env.BASE_URL + 'brand/logo-horizontal.png'` 引用图片，**不要写成绝对路径 `/brand/...`**，否则 GitHub Pages 子路径部署会 404。


## 合规与隐私红线

页面已体现以下边界，正式运营前请结合平台条款与当地法律进一步审核：

- 仅协助用户处理其本人通过平台官方渠道合法导出的数据；
- 不提供代登录、账号密码托管、验证码代收、破解、绕过平台限制、抓取他人数据或自动导出等能力；
- 不承诺账号可继承、可恢复或平台一定允许导出；数字遗产 / 账号继承受平台规则与法律限制；
- 检索演示不收集、不上传用户文件；正式服务的数据处理方式、留存与保密条款需另行约定。

## 目录结构

```
changsheng-tech.github.io/
├── .github/workflows/deploy.yml   # GitHub Pages 自动部署
├── public/
│   ├── brand/                     # 品牌资产（透明 PNG，勿改）
│   ├── favicon-16/32/180/512.png  # 站点图标
│   └── .nojekyll
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── SearchDemo.jsx         # 纯本地关键词检索演示
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── Pricing.jsx
│   ├── data/content.js            # 文案、价格占位、介质、FAQ 集中维护
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── vite.config.js
└── package.json
```

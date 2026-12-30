# DEVELOPMENT.md

长生科技官网的维护说明。访客面内容见 [README.md](README.md)，文案规范见 [AGENTS.md](AGENTS.md)。

## 本地运行

Node.js 18+（推荐 20/22）。

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 产物输出到 dist/
npm run preview  # 本地预览构建产物
```

## 部署

推到 `main` 即自动部署，workflow 在 `.github/workflows/deploy.yml`。

**Pages 的 Source 必须是 `GitHub Actions`**（仓库 Settings → Pages → Build and deployment）。选 `Deploy from a branch` 会把源码根目录当成产物发布，线上返回的是 `<script src="/src/main.jsx">`，表现是白屏——`curl` 依然是 200，所以别看状态码，要看返回的 script 路径是不是 `./assets/index-*.js`。

改了文案要重跑时，推一个 commit 最省事；手动重跑在 Actions 里点进那一次运行，按钮叫 **Re-run jobs**。

## 资源路径

`vite.config.js` 里是 `base: './'`，构建产物全部走相对路径。**不要改成 `'/'`**——将来把某个产品页挂到 `/guicang` 这类子路径，或换自定义域名时，绝对路径会直接断掉。品牌图通过 `import.meta.env.BASE_URL + 'brand/xxx.png'` 引用，不要写 `/brand/...`。

路由用 HashRouter（`/#/pricing`），GitHub Pages 上任意路径刷新都不会 404。

## 仓库名的约束

本仓库是组织主页站点，必须严格叫 `changsheng-tech.github.io`：每个组织只有一个主页站点，占根路径 `https://changsheng-tech.github.io/`。一旦改名就不再是主页站点，会退化成带子目录的项目站点，已散出去的二维码、名片、搜索收录全部失效。

仓库名带点号，写脚本时 **不要拿 `.github.io` 当文件扩展名截断**（别用 `${name%.*}`），否则会截成 `changsheng-tech` 推到不存在的仓库。

## 公开仓库

免费版 Pages 只支持 public 仓库，所以源码对所有人可读：

- 页面里出现的每句话、每个价格、每个联系方式都是公开信息，别把内部备注、客户信息、未定稿的报价写进源码。
- 不提交 `.env` 及任何密钥、Token、证书；需要时走 GitHub Secrets，且前端代码里不能有密钥（会被打包进产物）。
- 误提交密钥后要立刻在服务方轮换，再用 `git filter-repo` 清历史，只删文件不够。

## 待补内容

集中在 `src/data/content.js`：

- `PACKAGES`：五个套餐的金额（当前是 `¥___ 待确认`）。
- `FAQS`、`DISCLAIMER`：按实际业务和法律意见复核。

联系方式已填 `942101897@qq.com`。要加微信，在 `CONTACT` 里加字段并在 `src/pages/Pricing.jsx` 的咨询卡里显示。

## 品牌资产

`public/brand/` 与 `public/` 下的图都是已去底的透明 PNG，**直接用，别重新生成或再压缩**。

| 文件 | 尺寸 | 用途 |
|---|---|---|
| `brand/logo-horizontal.png` | 720×263 | 网页页眉（朱印 + 黑色「长生」），只用在导航栏 |
| `brand/logo-horizontal-white.png` | 720×263 | 同款反白，深色底用 |
| `brand/logo-seal.png` | 512×514 | 印章单体 |
| `brand/logo-seal-white.png` | 512×514 | 印章单体反白 |
| `brand/logo-lockup-white-on-dark.png` | 640×640 | 正方形反白组合，社媒头像、封面用 |
| `brand/logo-lockup-textured.png` | 640×842 | 带磨损质感版，**只用于纸质和实物印章，不要上网页** |
| `favicon-16/32/180/512.png` | 正方 | 16/32 浏览器标签，180 Apple 主屏，512 PWA 与分享缩略 |

品牌色：朱红 `#B92C16`（已写入 theme-color），纸白 `#FBF9F6`。图形取自甲骨文「生」，下横为地，上为破土草芽。

## 目录

```
changsheng-tech.github.io/
├── .github/workflows/deploy.yml
├── public/brand/                 # 品牌资产，勿改
├── public/favicon-*.png · .nojekyll
├── src/components/               # Navbar / Footer / SearchDemo
├── src/pages/                    # Home（公司主页）/ Archive（数据归档）/ Pricing
├── src/data/content.js           # 文案、套餐占位、介质、FAQ
├── src/data/archive.js           # 数据归档页配置：类目、状态、价格、系数
├── src/styles.css
├── index.html
├── vite.config.js
├── AGENTS.md                     # 文案规范
└── DEVELOPMENT.md
```

## 合规红线

正式运营前结合平台条款与当地法律复核：

- 只处理用户本人通过平台官方渠道合法导出的数据；
- 不代登录、不托管账号密码、不代收验证码、不破解、不绕过限制、不抓取他人数据；
- 不承诺账号可继承、可恢复或平台一定允许导出，数字遗产与账号继承受平台规则和法律限制；
- 检索演示不上传任何文件；正式服务的数据处理方式、留存与保密条款须另行书面约定。

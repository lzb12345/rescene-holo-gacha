# RESCENE · 我们相伴的理由 | Galaxy Z Fold8 全息典藏抽卡 & 流麻图鉴

> 纯原生 HTML / CSS / JavaScript（零第三方运行时依赖）打造的 **RESCENE × Samsung Galaxy Z Fold8** 交互式 3D 全息撕包抽卡、双面翻牌与流麻砖卡图鉴开源项目。

## 在线体验（Live Demo）
- **Cloudflare Pages（全球 CDN）**：https://rescene-holo-gacha.pages.dev
- **GitHub Pages**：https://lzb12345.github.io/rescene-holo-gacha/

## 核心功能
- **三星旗舰工业美学配色（Plan A）**：默认三星深空蓝（`Galaxy Navy`）金属箔卡包，五位成员小卡严格锚定各自在三星广告中手持的 Galaxy Z Fold8 真机配色（WONI 香槟银 / LIV 曜石黑 / MINAMI 象牙白 / MAY 雾青绿 / ZENA 钛影淡紫）。
- **高光影棚合照动态底层背景**：全屏固定视口、自适应光学景深虚化（拆包/展开/图鉴三档景深）、240Hz 阻尼视差与随动三星玻璃聚光。
- **物理撕包与全员五卡展开**：240Hz 子步长弹簧物理、12 切片 3D 金属箔卷边撕裂、撕裂光瀑、Canvas 纸屑礼花；每包必出全员 5 位成员（WONI、LIV、MINAMI、MAY、ZENA）。
- **统一背面 3D 点击翻牌**：单击任意卡片触发 180° 弹簧 3D 翻转展示统一背面（`우리가 함께한 이유 / Galaxy Z Fold8`），再次点击翻回正面（`抽卡` 与 `图鉴` 双端体验完全一致）。
- **悬停/点击 1 对 1 成员语音介绍**：默认打开保持静音，仅在鼠标悬停或点击成员卡片时 1 对 1 触发对应成员的介绍语音，移开卡片平滑停止。
- **`图鉴` 3D 砖卡与 `调参` 三层拆解**：支持 `碎钻` / `丝绸` / `激光` / `拉丝` 4 种实体工艺、`巡航` / `拆解`（底层原画 + 中层实时重力流麻 Canvas + 顶层金属框铭牌）三层 3D 分层视角，以及 `全息` / `流麻` / `景深` / `浮雕` 实时滑块调参。
- **全套 Web Audio 合成质感音效**：撕包、翻牌、模式切换、切牌、工艺切换、3 层拆解磁吸、滑块旋钮刻度与静音控制全覆盖。

## 项目目录结构
```text
rescene-holo-gacha/
├── index.html                        # 主页面入口（纯静态，可直接托管）
├── src/
│   ├── styles.css                    # 3D 金属箔、双面翻牌、流麻工艺与响应式样式
│   ├── app.js                        # 240Hz 弹簧物理、撕包、图鉴拆解、语音与 Web Audio 音效引擎
│   └── art.js                        # 图片与 5 位成员语音资源清单
├── assets/
│   ├── rescene/                      # 三星合照背景、封包封面、统一背面及 5 张成员画报
│   └── audio/                        # 5 位成员介绍音频片段（MP3）
├── scripts/
│   ├── serve.mjs                     # 本地零依赖静态预览服务器
│   ├── prepare-site.mjs              # 生成纯静态发布目录 site/
│   └── build.mjs                     # 打包单文件离线版 dist/index.html
├── .github/workflows/
│   └── deploy-pages.yml              # GitHub Pages 自动化部署工作流
├── package.json
└── LICENSE
```

## 本地运行与打包
```bash
# 1. 本地启动预览（默认 http://127.0.0.1:4173）
npm run dev

# 2. 生成精简静态发布目录 site/（适用于 Cloudflare Pages / GitHub Pages / EdgeOne Pages）
npm run build:site

# 3. 打包单文件离线版 dist/index.html（内嵌全部图片与音频，双击即可离线打开）
npm run build
```

## 开源许可与素材声明
- 本项目源代码基于 **MIT License** 开源（见 [LICENSE](./LICENSE)）。
- 撕包物理骨架参考开源项目 [holo-reverse](https://github.com/xxbb11122/holo-reverse)。
- 画面素材与成员语音片段来源于 RESCENE × Samsung Galaxy Z Fold8 公开宣发图文及认人指南视频，仅作个人交互作品集展示与学习用途，相关素材版权归各自原权利方所有。

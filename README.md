# RESCENE · 我们相伴的理由 | Galaxy Z Fold8 全息典藏抽卡 & 流麻图鉴

基于纯原生 HTML / CSS / JavaScript（零第三方运行时依赖）打造的 **RESCENE × Samsung Galaxy Z Fold8** 交互式 3D 全息撕包抽卡与流麻砖卡图鉴网页。

## 核心亮点
- **三星旗舰工业美学配色（Plan A）**：默认三星深空蓝（`Galaxy Navy`）封包，五位成员小卡严格锚定各自画报中手持的 Galaxy Z Fold8 真机配色（WONI 香槟银 / LIV 曜石黑 / MINAMI 象牙白 / MAY 雾青绿 / ZENA 钛影淡紫）。
- **物理撕包与五卡同出**：240Hz 子步长弹簧物理、12 切片 3D 金属箔卷边撕裂、撕裂光瀑、Canvas 纸屑礼花，每包必出全员 5 位成员。
- **双面 3D 点击翻牌**：单击任意小卡丝滑 180° 翻转展示统一背面（`우리가 함께한 이유 / Galaxy Z Fold8`），再次点击翻回正面。
- **悬停/点击 1 对 1 成员语音介绍**：默认静音不自动打扰，悬停或点击成员卡片自动播放对应成员的专属介绍语音。
- **`图鉴` 3D 砖卡与 `调参` 拆解**：支持 `碎钻` / `丝绸` / `激光` / `拉丝` 四种工艺、`巡航` / `拆解` 三层 3D 分层视角，以及 `全息` / `流麻` / `景深` / `浮雕` 实时调参。
- **全套 Web Audio 合成质感音效**：撕包、翻牌、工艺切换、3 层拆解、旋钮滑块、切卡均有专属立体声反馈。

## 本地运行与构建
```bash
# 本地预览
npm run dev

# 构建静态站点目录 site/（适用于 Cloudflare Pages / GitHub Pages / 腾讯云 EdgeOne Pages）
npm run build:site

# 构建单文件离线版 dist/index.html
npm run build
```

## 声明与致谢
- 撕包物理骨架参考开源项目 [holo-reverse](https://github.com/xxbb11122/holo-reverse)。
- 画面素材与成员语音片段来源于 RESCENE × Samsung Galaxy Z Fold8 公开宣发图文及认人指南视频，仅作个人交互作品集展示与学习用途，相关素材权利归原权利方所有。

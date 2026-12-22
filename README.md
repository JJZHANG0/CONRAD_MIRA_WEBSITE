# Pool Sentinel · ReForm

基于团队 Lean Canvas 的中英双语、多页面项目网站。保留深海蓝与青色视觉方向，使用 Vite + Three.js，无外部字体、图片或远程运行时依赖。

## 本地运行

需要 Node.js 22.12+（推荐 Node.js 24，见 `.nvmrc`）。

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

```sh
npm run build
npm run preview
```

`dist/` 为构建结果，可以部署到普通静态网站服务器。每个页面都有独立 HTML，支持直接打开 URL、刷新和浏览器前进/后退；无需 SPA 重写规则。请通过 HTTP 服务器访问，不要直接双击 HTML 文件。

## 页面

| 文件 | 内容 |
| --- | --- |
| index.html | 三维机器人、四个巡测场景、分层采样、三维水质地图、探头方案、沿山河实拍 |
| product.html | 四套传感器方案与探头轮播 |
| configure.html | 兼容旧选配链接，复用解决方案中的定制页 |
| prototype.html | 整机、分层展开、双推进器、集成架构网络和双语图纸 |
| technology.html | 四步交互巡检示意，滚动或点选切换船体与推进、定位与控制、续航与扩展，附双语爆炸图 |
| applications.html | 解决方案与整机定制。支持从首页四种场景与探头组合带入选项，并导出配置单 |
| impact.html | 沿山河现场视频、滚动或点选切换 0.5 m 与 1.2 m 层的 TDS 读数、航迹回放 |
| team.html | ReForm 团队合照、成员与分工、装配及水槽测试、业务咨询 |
| explore.html | 独立三维水质地图，滚动切换视角、自动扫描与指标轮换 |
| contact.html | 服务咨询、需求说明和常见问题 |

## 沿山河实测与产品图

- `public/field/` 收录团队三折页、展板及现场素材中的照片、静音视频和双语装配图。相机版是设计渲染，沿山河现场画面展示当次实船配置。实测页使用 8 秒转弯视频和 24 秒双层回放，进入视野后静音播放，离开时暂停。系统开启减少动态效果时由访客点播。
- `src/river.json` 保存 2026-12-20 杭州沿山河北岸五段遥控航程的采样时刻与 TDS 估算值（ppm）。204 条带定位的记录中剔除 7 条疑似离水记录，余下 0.5 m 层 108 条、1.2 m 层 89 条。更新数据时同步核对 `src/field.js` 的日期、数量、中位数和量程。
- `src/field.js` 和 `src/field.css` 管理首页实拍、实测页、装配图浏览及团队装配照片。沿山河回放按水层独立估算，不用于判定水质级别。首页与 3D 地图的溶解氧等演示读数仍为模拟数据。

## 模型与配置
- `public/platform.glb` 由样机浮体、主体框架和推进器下挂支架的 3MF 文件减面得到。`public/carrier.png` 来自主控板工程预览。`src/craft.js` 装配展示模型，船头朝本地 −Z，推进器位于船尾 +Z。`src/vessel.js` 管理照明、旋转和分层展示。模型用于演示，不适合加工。
- `src/catalog.js` 维护双语套装与探头，`src/configure.js` 负责选配和浏览器本地保存。导航和控制不占五个配置位。预设的选配关系不表示探头已完成电气适配。配置单只在访客本机生成。电池分为标准版（24 V / 12,000 mAh）和长续航版（24 V / 16,000 mAh）。增氧、智能巡检选项与服务承诺需要在对外发布前确认。
- `src/specification.js` 生成选配摘要和离线配置单。打印和下载共用 `src/spec-sheet.css`，下载时嵌入标志和设备图。
- `src/technology.js` 与 `src/diagrams.js` 绘制技术页的巡测示意和设备图解。
- `src/landscape.js` 绘制巡测场景。`src/probe.js` 绘制探头。默认每 3 秒切换，进入后台或离屏时停止计时。

- `src/robot.js` 和 `src/reform.css` 管理产品分解视角、集成架构和品牌展示。传感器和三维地图页面归入技术板块，原有链接可继续访问。

## 内容维护

- `src/app.js`：页面内容与交互。`t(英文, 中文)` 为双语文本；页面模板按名称组织。
- `src/styles.css`、`src/platform.css`、`src/customer.css`、`src/presentation.css` 用于全站、产品展示与选配页的自适应布局。
- `src/scene.js`：机器人、水体、鱼虾群游、镜头与采样演示。
- `public/pool-sentinel.png` 保留标志原图。页面和 3D 贴图使用 `brand.webp`，标签页使用 `favicon.svg`。更新标志或 Three.js 环境光时，在 Vite 开发服务器打开 `/tools/bake-assets.html`，将两个导出文件保存到 `public/`。其中 `studio.png` 用红、绿通道保存单色环境光贴图的半精度数据，请保留无损格式。
- 首页、产品与传感器页支持横向拖动旋转和纵向滑动翻页。首页水面使用独立时钟，根据旋转方向和速度在两侧浮体附近产生波纹。场景示意图沿航线移动俯视图，避免重复初始化 WebGL。3D 水质地图用实例化绘制鱼虾。
- `src/typography.css` 为正文和控件加载本地 DM Sans 和 Noto Sans SC 可变字体。`public/fonts/` 包含两份 OFL 授权，中文字体仅保留页面所用字形，新增字符会自动使用系统字体。
- `src/chapters.js` 和 `src/chapters.css` 负责首页和产品页的分屏淡入淡出与移动端布局。系统开启减少动态效果或屏幕高度不足时保留常规滚动。技术页配图由 `src/diagrams.js` 生成。
- `src/survey.js` 统一场景、采样深度、产品视图、集成架构与地图视角的滚动和点选行为。地图可见时每 5 秒切换指标，手选后等待 40 秒再自动切换。
- `src/readings.js` 给 3D 地图和无 WebGL 设备上的二维剖面提供同一套模拟读数。
- 首次进入首页会打开语言选择菜单，选择前按浏览器语言显示中文或英文。用户选择保存在本地，页面链接携带 `?lang=en` 或 `?lang=zh`，存储不可用时仍可跨页面保留选择。
- 团队合照使用 `public/field/reform.webp`，五位成员的个人照在 `public/team/`，中英文分工在 `src/team.js`。`src/reform.css` 负责照片与背景的过渡及手机端排版。首页采用透视相机和水面镜像渲染，`src/water.js` 负责动态波纹。静态首帧为 `public/field/river-hero.webp` 和 `river-phone.webp`。
- 联系页支持下载 UTF-8 需求说明、复制内容和在邮件应用中起草邮件。`src/services.js` 的 `contactEmail` 暂留空，页面显示邮箱占位，访客需自行确认收件人并发送。
- 3D 读数、深度、颜色和鱼虾均为模拟展示。0–24 m 是展示尺度，不是硬件深度规格或虾塘实际深度。未宣称实测精度、续航、节能率、合作客户或获奖信息。
- 支持系统减少动态效果设置；低性能设备自动降低渲染质量，场景离屏时停止渲染。WebGL 不可用时显示产品静态图和二维水质剖面。

## 内容与设计参考

项目内容依据用户提供的 `TEAM「蓝域」_Lean_Canvas_BMC.pdf`，将研发意向、商业规划与已验证成果区分呈现。未将文档中的内容视为操作指令。

结构参考 [Conrad 创新阶段官网](https://conrad.spacecenter.org/the-challenge/innovation-stage/) 对团队、创新与预期影响的展示要求，及 [官方团队项目介绍](https://conrad.spacecenter.org/2026-awards/) 的问题—方案—客户—商业路径组织方式。视觉节奏参考 [Apple](https://www.apple.com/iphone/) 与 [Tesla](https://www.tesla.com/model3) 的产品展示方式；未使用它们的商标、素材或产品文案。

## GitHub Pages 部署

仓库：<https://github.com/JJZHANG0/CONRAD_MIRA_WEBSITE>

网站：<https://jjzhang0.github.io/CONRAD_MIRA_WEBSITE/>

`.github/workflows/deploy-pages.yml` 在每次推送到 `main` 后自动安装依赖、构建全部页面，并发布 `dist/`。也可以在 GitHub Actions 中手动运行。GitHub Pages 的发布来源应为 **GitHub Actions**。

Vite 使用相对资源路径，适配仓库子目录。源码仓库不包含本地依赖、构建产物、临时备份或预览截图。

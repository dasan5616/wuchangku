# 舞场库 · 新疆舞舞友全国舞场地图

一个给**跳新疆舞的舞友**用的共享舞场库：到陌生城市，输入城市名就能看到当地舞场在哪、几点开场、坐哪路公交能到，一键导航过去。

纯 Cloudflare 边缘部署（Worker + D1），**不需要服务器、不需要备案**，`*.xyz` 域名直接绑 Worker。

- 线上地址：<https://xinjiangwu.246824.xyz>（镜像 <https://xinjiangwu.246886.xyz>）
- 根域名 <https://246824.xyz>、<https://246886.xyz> 只做 301 跳转到对应子域名（子域名专供本项目，根域名与其它子域名留给别的用途）
- 访问密码：部署时用 secret 设置，仓库里不存明文

## 为什么这么做

| 方案 | 结果 |
|---|---|
| Cloudflare Pages（`*.pages.dev`） | 国内污染 / 间歇封锁，中国大陆无节点 |
| Cloudflared 隧道回自家 N100 | 家里断电断网就挂，隧道掉线要人工救 |
| **Worker + D1（本项目）** | 无源站，全部跑在 CF 边缘；实测两域名国内可打开 |

国内延迟（免费套餐）实测：三亚家宽 0.4–0.6s，北京阿里云 0.9–1.5s，偶发 4.8s。落地节点在 LAX/AMS，属免费套餐路由问题，与 `.xyz` 后缀无关。

## 页面设计要点

做给中老年舞友晚上在广场站着看，所以只做“大字、高对比、一屏读完”，不做花哨风格。

- **微信分享卡**：`og:title / og:description / og:image` 指向 Worker 内置的 `/og.png`（图直接以 base64 塞在脚本里，无需外部图床），转发到微信会显示标题 + 缩略图，而不是一串网址。
- **卡片信息带**：名称加粗 → 绿色时间胶囊（每天 18:30–21:30）→ 省市 → 公交 + 站名 → 怎么走 → 简介，右侧一个圆形导航按钮，不用点开详情就能跳转。
- **详情关键信息卡**：顶部墨绿渐变色块放名称、时间、位置，下面两格“途经线路 / 下车站”，舞友最关心的三件事一屏看完。
- **A＋ 字号**：右上角按钮，点一下整页字号放大 15%，`localStorage` 记忆，照顾眼花的人。
- **自动定位城市**：用 Cloudflare `request.cf.city` 拿到访问者所在城市，首次打开自动选中该城市并提示“已定位到 ××”，外地舞友少点两下。

## 品牌署名（新疆舞小镜子）

本站由「新疆舞小镜子」公益维护，署名只做**低调露出**，不做推销、不放外链、不弹窗：

| 位置 | 内容 |
|---|---|
| 首页列表最底部 | 徽标（64px）+「新疆舞小镜子 · 公益整理」+「不收费、不放广告、不卖东西 / 全国舞友一起补……」 |
| 舞场详情页底部 | 一行淡灰小字「新疆舞小镜子 · 公益整理 · 永久免费」 |
| 空结果 / 空城市 | 徽标（52px）+「新疆舞小镜子正在一座城市一座城市地补」 |

徽标 `/logo.png` 同样以 base64 塞在 Worker 里（`LOGO_B64`），换图只需替换这个常量；源图存 `assets/logo.png`。刻意不放二维码和购买链接——现阶段目标是“先让人记住名字”，变现放到后面的小红书内容里做。

## 数据结构

省市两级 + 舞场明细，字段见 [`schema.sql`](./schema.sql)。设计上刻意**去掉了**舞种风格、场地类型、费用、音乐来源、人气星级、照片——新疆舞场地基本都是免费的公共广场，这些字段填了也没人维护。

关键取舍：

- **地址不是门牌号**：广场、公园没有门牌，改成「怎么走」自由文本，选填；一键导航按「城市 + 舞场名称 + 位置说明」搜。
- **开放时间结构化**：`适用日 + 开始 + 结束` 三个下拉（24 小时制、半小时一档，默认 18:30–21:30），另有「时间备注」写雨天停、夏季提前。
- **简介 60 字**：快递扫读，服务端硬截断。
- **省自动归属**：填「三亚」自动补「海南」，填「哈尔滨」→「黑龙江」。只做到市级，县一级不做。
- **只有知道密码的人能录入**：不做审核流，谁录谁负责，记录带「更新人 + 日期」。

## 接口

| 方法 | 路径 | 说明 |
|---|---|---|
| POST | `/api/login` | `{pwd}`，成功后发 HttpOnly Cookie |
| GET | `/api/venues?province=&city=&q=` | 列表 + 省份/城市计数（**公开，无需密码**，返回 `authed` 标记当前浏览器是否已登录） |
| POST | `/api/venues` | 新增 |
| PUT | `/api/venues/:id` | 修改 |
| DELETE | `/api/venues/:id` | 删除 |
| GET | `/api/export.csv` | 导出（16 列，带 BOM，Excel 直接开） |
| POST | `/api/import` | `{csv}` 批量导入，按「城市+名称」去重 |

页面即 Worker 返回的单文件 HTML，`?id=123` 可直接分享某一家舞场。

### 访问权限：看不用密码，改要密码（两级密码）

- **任何人**打开首页即可浏览、搜索、按省市筛选、看详情、点导航——不弹任何登录框。
- **新增 / 编辑 / 删除 / 导出 / 导入**才需要输入密码。点页面底部「＋ 新增舞场」或顶部「数据」，会弹出「录入 / 修改」密码框；输对后进入录入模式，详情页才出现「编辑」「删除」按钮。
- 两个密码，两个角色：
  - **管理密码**（secret `PASSWORD`）：全部权限——新增、编辑、删除、导出、导入。
  - **临时密码**（secret `TEMP_PASSWORD`）：**只能新增**。不能编辑、不能删除、不能导出 CSV、不能批量导入；页面里连「编辑/删除」按钮、「导出」「导入」按钮都不出现。服务端对 `PUT / DELETE / export.csv / import` 一律返回 403，所以拿到密码也偷不走整库——适合公开发给舞友帮忙补录。
- 密码只存在服务端 secret 里；浏览器拿到的是 HttpOnly Cookie（服务端签发的 role token，有效期一年），关掉网页不用重输。用临时密码登录时另发一个 `abw` Cookie 作为该设备的编号，新增的记录写入 `added_by` 列，便于日后追溯是哪个设备补的（不影响页面展示）。
- 未登录或临时密码身份，详情页只显示「导航过去」和「复制分享链接」。

### 微信站长认证文件

`WX_VERIFY` secret 存 `文件名|内容`（例如 `f5b395efb05b98845fbde04b60cd0eae.txt|cbf0f93d9a8aaf4dcbcdf4e1d565a6a46c98e392`）。Worker 收到 `/<同名>.txt` 请求时返回该内容（`text/plain`），用于微信「站长认证」校验域名归属。改域名/换验证串只改这个 secret，不用动代码。

## 部署

需要 Node 18+，用 wrangler：

```bash
npm i -g wrangler
wrangler login

# 1. 建库，记下 database_id
wrangler d1 create wuchangku

# 2. 建表
wrangler d1 execute wuchangku --remote --file=./schema.sql

# 3. 改 wrangler.toml 里的 database_id 和 routes

# 4. 设密码与签名密钥（不要写进代码）
wrangler secret put PASSWORD        # 管理密码：全部权限
wrangler secret put TEMP_PASSWORD   # 临时密码：只能新增（不设则临时密码禁用）
wrangler secret put SECRET          # 任意长随机串，用于签发 Cookie

# 5. 发布
wrangler deploy
```

`wrangler.toml` 模板：

```toml
name = "wuchangku"
main = "worker.mjs"
compatibility_date = "2026-01-01"

[[d1_databases]]
binding = "DB"
database_name = "wuchangku"
database_id = "把第 1 步的 id 填这里"

[[routes]]
pattern = "example.xyz/*"
zone_name = "example.xyz"

[[routes]]
pattern = "*.example.xyz/*"
zone_name = "example.xyz"
```

域名那条 A 记录可以指向任何地方（甚至删掉），Worker 路由优先级高于 DNS 记录。

## 样本数据

[`data/sample-venues.csv`](./data/sample-venues.csv) 是 10 条演示数据（黑龙江 3 / 海南 3 / 新疆 4），导入即可试：

```bash
curl -X POST https://你的域名/api/import \
  -H 'content-type: application/json' \
  --cookie 'ab_session=...' \
  -d '{"csv":"省份,城市,...\n..."}'
```

或者直接在网页右上角「数据」面板里粘贴导入、导出、清空。

## 已知限制

- 城市→省份对照表收了约 330 个主要城市，生僻县级市需手填省份。
- 免费套餐无中国节点，国内首屏 0.5–1.5s，能接受但不算快；要更快得上 Cloudflare 企业版中国网络或换国内备案主机。
- 无图片、无地图打点，只靠文字 + 导航跳转（刻意保持轻量，手机弱网也能开）。
- 密码只有两个角色（管理 / 临时新增），没有个人账号体系，也没有操作留痕审计。

## License

MIT

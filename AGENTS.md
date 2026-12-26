# 晴湾小镇 · 开发 Agent 指南

> 适用于本包的 Three.js 主游戏。把本文件与 `package.json` 放在同一目录，交给 Codex 或其他开发 Agent。修改前先读与任务相关的章节。玩家操作见 `README.md`。

## 01　先跑起来

在源码包解压后的根目录执行。使用 Node.js 22 或更新版本及 npm。首次安装依赖通常需要联网。

```sh
npm ci
npm test
npm run build:html
```

**拿走 `public/offline.html` 这一个文件即可离线游玩。** 可以改名为「晴湾小镇.html」。用支持 WebGL 2 的浏览器打开。已有模型的缩略图随源码附带，直接打包无需 Chromium、Python 或系统 `zip`。需要图鉴、夜景版和源码下载时，按第 08 节执行完整发布。

### 接手时保留的设计

- 主游戏开局是原岛形的平整草地，保留水系与海岸。空地不预放树、石头或装饰。无限建造，无任务、预算或解锁门槛。
- 保留自由旋转、触屏、拖动时保持高清的选项、分类分页记忆、平滑昼夜过渡和第一人称街景。行人同时出现在俯瞰和街景中。
- 先确认改动属于模型、路网、渲染、界面还是存档。只改需要的层。修改 `src/` 后重新构建，直接编辑 `public/*.html` 会在下次构建时丢失。
- 兼容已导出的 JSON。模型 ID、格子尺寸和存档键都是兼容性约定。需要改这些内容时，提供迁移和旧存档回归用例。
- 默认交付可玩的单文件、对应源码、验证结果和未覆盖项。不要把用户当前城市或浏览器私有数据写进通用构建。

### 想改什么就从哪里开始

| 需求 | 首先打开 | 一起核对 |
| --- | --- | --- |
| 住宅、商业、公共、地标 | `src/residences.js`、`boutiques.js`、`district.js`、`wonders.js` | `atelier.js`、`world.js`、缩略图与计数 |
| 人物外观、配饰、动作 | `src/people.js` 的 `visitor`、`stepVertex` | `footpaths.js` 分配外观，`render.js` 写关节 |
| 人流、转弯、拆路重算 | `src/footpaths.js` 的 `paths`、`footTraffic` | `world.js` 的 `sidewalks` 和 `footpaths-test.mjs` |
| 常驻动画、点击彩蛋 | `src/actuate.js`、`surprises.js` | `kit.js`、`atelier.js`、`range.mjs` |
| 路灯、绿化、道路和桥 | `src/promenade.js`、`green.js`、`roads.js` | `lamp-field.js`、`world.js`、`night.js` |
| 时段、天空、街景操作 | `src/time.js`、`skies.js`、`street-sky.js`、`walk.js` | `render.js`、`main.js` |
| 布局 JSON、撤销、选单记忆 | `src/state.js`、`main.js`、`catalog.js` | `world.js`、`night.js` |
| 离线打包和分发 | `build.mjs`、`package.json`、`serve.py` | `main.js` 的 `cleanPage`、`verify-html.mjs` |

## 02　源码地图与运行流程

以下目录以源码 ZIP 解压后为准。`node_modules/` 和 `public/` 分别由安装和构建生成。

```text
.
├── AGENTS.md                 开发约定与扩展步骤
├── README.md / LICENSES.txt  玩家说明与依赖许可
├── package.json / package-lock.json
├── build.mjs                 esbuild 打包、HTML 外壳、图鉴数据、源码 ZIP
├── icons.mjs                 在 Chromium 中渲染模型预览图
├── audit.mjs / range.mjs     模型、图标、道路与动画边界检查
├── footpaths-test.mjs        路网、折返、密度与拆路测试
├── verify-html.mjs           主游戏与二次离线导出的浏览器测试
├── serve.py                  仅提供 public/ 中的产物及下载路由
├── examples/
│   ├── extension.patch       可选练习，含建筑、人物、动画及点击彩蛋
│   └── sakura.json           樱汐市布局，881 个放置项，可导入主游戏
└── src/
    ├── main.js / state.js / world.js         交互与帧循环、存档校验、场景同步
    ├── ui.js / ui.css / art.js / catalog.js  控件、响应式样式、图标、分页
    ├── terrain.js / roads.js / night.js      岛屿水系、路桥、星光花街预设
    ├── kit.js / atelier.js                   基础几何、组合构件、地块封装
    ├── homes.js / shops.js / civic.js / landmarks.js
    ├── residences.js / boutiques.js / district.js / wonders.js
    ├── green.js / promenade.js / lamp-field.js
    ├── render.js / actuate.js / surprises.js
    ├── people.js / footpaths.js / walk.js    行人绘制、路径模拟、玩家街景
    ├── time.js / skies.js / street-sky.js
    ├── gallery.html / gallery.js             只读图鉴的模板和交互
    └── pics.json / catalog-pics.json         游戏小图和图鉴大图
```

**一次放置** 从 `main.js` 的选择、预览和确认开始。`world.canPlace` 返回空字符串表示可放置，返回非空文字表示原因。正式编辑沿用 `addHistory` 等现有操作，`refresh()` 依次重建 `board(town.list)`、调用 `sync`、更新界面并保存。同步时会重算道路连接、灯光、车辆和行人。直接向 Three.js 场景加模型会漏掉占地、撤销和存档。

**一帧画面** 由 `main.js → frame(now)` 驱动。`tickTime` 更新光照，`animate(runTime,dt)` 推进建筑与交通，`animateSurprise(dt)` 处理短时特效，`walk.tick(dt)` 更新相机，最后 `draw()`。`runTime` 和 `dt` 都以秒计。复用这条循环，避免给每栋楼启动定时器。

**一个模型** 经 `build(g) → render.merge → flat` 合并。`modelCache` 以模型 ID 和道路掩码缓存原型，放入场景时克隆。共享几何和材质不宜就地改色或释放。`flat` 会读取顶点、法线、材质颜色和特定的 `userData`，任意自定义材质效果需要专门接入着色器。

## 03　增加一栋建筑

### 找对分类

主游戏当前有 **210 栋建筑**、38 种绿化与景观、7 种道路，共 255 个可选模型。独立图鉴只收录其中四个扩展文件的 104 栋建筑。`world.js` 的 `groups` 拼接各数组，再写入 `defs[id]` 和 `cat`。

| 类别 | 基础模型 | 推荐新增位置 | 合计 |
| --- | --- | --- | ---: |
| 住宅 `home` | `src/homes.js` 的 `plots` | `src/residences.js` | 58 |
| 商业 `shop` | `src/shops.js` 的 `shop` | `src/boutiques.js` | 52 |
| 公共 `civic` | `src/civic.js` 的 `entries` 和 `construct` | `src/district.js` | 52 |
| 地标 `landmark` | `src/landmarks.js` 的 `def` | `src/wonders.js` | 48 |

在现有扩展文件末尾调用 `add(id, name, w, d, fn, base)` 即可注册。最后一项可以省略。`atelier.lot` 自动补 `bay_` 前缀、`fresh:true`、底座及抬高 0.058 格的局部原点。

- ID 与中文名分别保持全局唯一。ID 推荐小写字母、数字和下划线。`main.click` 用连字符拆分操作名，ID 中用连字符会截断。`homes.js` 按数组顺序生成 `h01` 等旧 ID，避免重排或插队。
- 模型以地块中心为局部原点，Y 向上，正面朝 +Z，一格长 1。所有檐口、花盆和旋转中的叶片都要留在 X 轴 ±w/2 与 Z 轴 ±d/2 内。先定轮廓和入口，再补屋脊、侧窗、招牌和夜间细节。
- `b` 是中心定位的长方体，`a` 接收三个半径，`c` 接收上半径、下半径和高。`G` 建立局部组，旋转参数依次为 Y、X、Z，单位为弧度。`hip`、`door` 和 `rad` 的 Y 在底部，`pane` 的 Y 在中心。详见 `kit.js` 与 `atelier.js`。使用 `rnd()` 配合现有种子保持模型可复现。

### 动手做海风咖啡屋

把下段追加至 `src/boutiques.js`。所用构件均已导入。门窗朝街，屋顶四片叶片共用一个转轴。最终 ID 是 `bay_breezecafe`。

```javascript
add('breezecafe','海风咖啡屋',2,2,g=>{
  b(g,0,.42,-.10,1.46,.84,1.08,milk)
  hip(g,0,.84,-.10,1.68,.32,1.38,jade,.95,.48)
  door(g,0,0,.44,.31,.51,0,wood)
  for(const x of [-.46,.46])pane(g,x,.36,.44,.33,.35)
  canopy(g,0,.73,.46,1.36,tomato,.26)
  lamp(g,-.79,0,.73,.81)
  pot(g,.75,0,.74,.12)
  rad(g,0,1.16,0,.032,.33,wood)
  const rotor=spin(G(g,0,1.49,.07),'z',1.35)
  for(let i=0;i<4;i++){
    const blade=G(rotor,0,0,0,0,0,i*H)
    b(blade,.035,.14,0,.09,.22,.035,i%2?gold:milk)
  }
  disc(rotor,0,0,.031,.064,tomato)
})
```

要让它点击时冒出星星，在 `src/surprises.js` 的 `const special = { … }` 内加入一行。高度 1.86 让第一颗星出现在风车上方。

```javascript
bay_breezecafe:['stars',1.86],
```

### 同步数量与预览图

下表仅针对**新增这一栋商业建筑**。如修改现有造型，数量不变。保留对总数、名称唯一性和非重复几何的检查。

| 文件 | 这次修改 |
| --- | --- |
| `audit.mjs` | 将四组各 26 的循环断言替换成下方按组断言。`models.size-green.length` 预期改为 211。小图总数和去重后的数量两处 255 都改为 256。 |
| `icons.mjs` | `large` 预期 104 → 101，`data` 预期 255 → 256。 |
| `src/gallery.html`、`README.md` | 标题改为 105 栋，更新商业、总数、上新数和带动画建筑数量。 |
| `src/pics.json`、`src/catalog-pics.json` | 用脚本重绘并把生成结果一起交付。构建命令会直接读取这两个文件。 |

```javascript
assert.deepEqual([residences,boutiques,district,wonders].map(group=>group.length),[26,27,26,26])
```

```sh
node icons.mjs --new
npm test
npm run build
```

`icons.mjs` 通过 Playwright 启动 Chromium，无需先启动服务器。小图为 156 × 156 WebP，大图为 296 × 296 WebP。脚本默认读取 `/usr/bin/chromium`，其他路径见第 08 节。

| 修改范围 | 运行命令 | 数据处理 |
| --- | --- | --- |
| 四组扩展建筑 | `node icons.mjs --new` | 重画所有 `fresh` 小图，合并原小图，重建 `fresh` 且 ID 以 `bay_` 开头的大图 |
| 道路、绿化、路灯 | `node icons.mjs --outdoor` | 合并户外小图，保留原图鉴大图 |
| 基础建筑、删除或迁移 ID、全局渲染变化 | `node icons.mjs` | 完整重建两套图，清掉旧键 |

如果另建模型文件，最省事的办法是把它导出的定义并入已有扩展数组，并在模块加载时完成注册。若新增独立数组，还要把它接到 `world.groups`、`audit.mjs`、`range.mjs` 和 `build.mjs` 的 `volumes`。`volumes` 按文件名读取同名导出。图鉴由构建插件注入 `new-catalog`，保留 `src/gallery.html` 的 `/*bundle*/` 占位符。

## 04　增加人物与行走行为

先分清三个入口。`people.js` 画路人，`footpaths.js` 决定路人在哪里走，`walk.js` 控制玩家拖动小人进入的第一人称街景。修改访客服装无需改玩家相机。

### 示例 · 戴水手帽的第 11 种访客

1. 在 `src/people.js` 的 `coats` 数组末尾加上颜色 `'#38bda1'`。新下标是 10。
2. 在 `visitor(n,merge)` 中找到 `if(n%3===1){`，**只替换这一行**为下面的代码，保留原来的草帽分支内容和后续括号。特殊分支放前面可避免两顶帽子重叠。
3. 在 `src/footpaths.js` 的 `footTraffic → refresh → make` 中，把 `variant=(id*7+2)%10` 改为 `variant=(id*7+2)%11`。只改衣服数组会导致新角色永远不生成。

```javascript
 if(n===10){
  c(head,0,.083,0,.085,.092,.041,W,12)
  c(head,0,.069,0,.094,.094,.015,navy,12)
  b(head,0,.067,.079,.115,.012,.059,navy)
  a(head,0,.087,.088,.014,.014,.01,gold)
 }else if(n%3===1){
```

继续扩充时，让模数与颜色数一致，并确保步长 7 与模数互质。比如总数为 14 时可将步长换成 5。规模变大后，可将外观数据提取到无浏览器依赖的共享模块，由两边导入。`footpaths-test.mjs` 需要能在 Node 中单独运行。

### 动作、密度与路线

- **身体动作**　`visitor` 根组设有 `userData.articulated=true`。每块需要摆动的 Mesh 都要写 `userData.motion=[关节高度,摆幅]`。现有腿为 `[.097,s*.54]`，手臂为 `[.204,-s*.36]`，`s` 取左右两侧的 ±1。新增手持物要跟着手摆时，把它放进相应的赋值循环，或给它相同的关节数据。气球儿童的持球手保持稳定。
- **批量渲染**　`render.flat` 将动作写入 `joint`，`people.makeWalkers` 每种外观共用一批 `InstancedMesh`，`gait` 控制步态。`stepVertex` 同时旋转顶点和法线。保留街景近距离淡出和脚下投影，避免每帧为每个人创建几何体。
- **路径与速度**　`world.sidewalks` 读取通车标记、桥面、路高与邻店权重。`paths` 连接相邻路格两侧的边，`refresh` 在路网变化时重分配，`step(dt)` 负责速度、跟随间距和折返。新增随时间变化的权重时，同时检查 `refresh` 的缓存签名和刷新时机。
- **密度**　`footpaths.js` 的 `density` 为 `[0,.155,.32,.56]`，`crowdCaps` 为 `[0,50,104,184]`，对应关、稀疏、标准、热闹。`main.js` 保存偏好，`world.setCrowdLevel` 触发同步。实际人数受路线长度影响。临时行人不占格，不写进城市 JSON。

验证时先铺两格相邻道路，再用长街、桥、十字路口和断头路测试。切到「热闹」观察服饰，拆掉中段再撤销。确认行人没有悬空、穿楼或停在消失的路面上。

## 05　动画、点击彩蛋和灯光

### 常驻动画

在模型构造函数内建一个 `G` 作为转轴或悬挂点，再往其中添加构件。下面是可放进 `boutiques.js` 已有 `add` 回调里的摆铃，坐标需随屋檐调整。

```javascript
const bell=motion(G(g,.46,.70,.74),'sway',2.4,.16)
b(bell,0,-.04,0,.012,.08,.012,wood)
c(bell,0,-.11,0,.038,.069,.078,gold,10)
bead(bell,0,-.16,0,.019,tomato)
```

| API | 控制方式 |
| --- | --- |
| `spin(group,'y',speed)` | 沿指定的 `x`、`y` 或 `z` 轴匀速旋转，单位为弧度每秒 |
| `motion(group,'sway',speed,amount,phase)` | 绕 Z 摆动，换 `sweep` 则绕 Y，幅度用弧度 |
| `motion(group,'float',speed,amount,phase)` | 沿 Y 浮动，幅度用格。`hop` 为跳跃，`peek` 为间歇探头。相位可省略 |

两种 API 都写入 `userData.spin`，同一节点重复调用会覆盖。需要组合运动时嵌套两个组。`render.merge` 在静态合并前拆出动态节点，`world.sync` 把它们挂入 `moving`，`actuate.js` 的 `actuate` 每帧应用姿态。新增运动类型时在这里按时间计算绝对姿态，避免帧率影响速度。`range.mjs` 会对四组扩展建筑各采样 151 个时刻，检查活动部件越界或钻地。其他类别要另加覆盖。

### 点击触发

`main.inspect` 和图鉴的点击事件都会调用 `surprise`。`special` 的键是完整 ID，值是 `[类型,世界高度]`。可复用 `hearts`、`stars`、`bubbles`、`notes`。图鉴传入静音回调。

增加新形状时，在 `surprises.js → particle(k,index)` 的默认音符分支之前建几何，沿用 `pool` 缓存及克隆。轨迹、朝向与缩放放在 `animateSurprise(dt)`。当前共用一个 `burst`，一次出现 10 个粒子，约 2.88 秒后清理。测试重复点选、切换建筑和关闭预览，避免残留。音效沿用 `main.js` 传入的 `play` 回调。

### 夜景与时段

- 只让灯罩自发光，设 `mesh.userData.lampGlass=true`。道路发光嵌线用 `mesh.userData.inlay=true`。
- 需要实际光斑与光晕时，从 `kit.js` 导入 `bulb`，对**静态**灯泡调用 `bulb(mesh,'#ffd587',1.4,2.2,.36)`。后三个数依次为功率、照地半径和光晕尺寸。`render.flat` 记录发光点，`lamp-field.js → rebuildLamps` 按地块变换重建光场。它读取静态几何，挂在活动叶片上的光源不会自动跟随。
- `time.js` 的 `keys` 按一天中的分钟排列。`daylight` 插值方向、环境色、直射光、散射和窗光。`selectTime` 从当前光照开始过渡，点击预设约 1.75 秒，拖动约 0.32 秒。加预设还需核对 `presets`、`byTime`、`skies.js` 和街景天空。测试跨午夜、途中改选和路灯亮度 0% / 125% / 200%。

## 06　绿化、路灯、道路与桥

| 资产 | 新增步骤 |
| --- | --- |
| 花木、景观 | `src/promenade.js` 追加 `plant(id,name,w,d,build)`，由 `green.js` 合并。已有基础景观也在 `green.js`。 |
| 独立路灯 | 在 `promenade.js` 调用 `light(id,name,build)`，占 1 × 1，复用 `foot`、`globe` 或 `bulb`。每款所有灯泡的正功率之和至少 1.2。 |
| 道路 | 在 `src/roads.js` 的 `styles` 末尾参考 `avenue`，填写 `id/name/width/edge/surface` 和 `end/side/center`。通车款加 `drive:true`，在 `world.sidewalks` 的 `height` 表加入路面高度。 |

道路占一格。`world.sync` 按 +Z、+X、−Z、−X 顺序设置位值 1、2、4、8，水上再加 16。每款道路都要通过 32 种连接和桥面组合。测试与旧道路混铺、桥头接缝、转弯、街景导航和车辆避让。

**联动检查**　`audit.mjs` 当前检查 8 款灯、10 款新增非灯景观和 7 种道路。新增户外资产后，更新相应预期、两处小图总数、`icons.mjs` 的小图总数、`night.js → boulevard()` 的示例布局和相关帮助文案。`footpaths-test.mjs` 的满格测试仍用 `%7`，增加道路时改用 `%roads.length`。重绘用 `node icons.mjs --outdoor`。纯户外资产无需增加图鉴大图数。

## 07　存档与自定义城市

要换整座城市，可以直接导入 JSON。下方是可导入的最小街段，三格路旁有一座旧版住宅。请先在设置中导出原城市备份，导入确认后会替换当前布局。

```json
{
  "name": "海风街",
  "hour": 18, "minute": 35,
  "light": "fixed", "sound": true,
  "list": [
    {"id":"h01", "x":0, "z":-2, "r":0},
    {"id":"street", "x":0, "z":0, "r":0},
    {"id":"street", "x":1, "z":0, "r":0},
    {"id":"street", "x":2, "z":0, "r":0}
  ]
}
```

- `state.validate` 校验名称、时间、ID、位置与占地。名称最多 30 个字符，旧存档中的 `day` 会被忽略，新存档只记录时刻，小时 0–23，分钟 0–59，`light` 使用 `fixed`、`auto` 或 `fast`。可选 `view` 包含 `x,z,angle,pitch,span`。
- `x,z` 是占地中两个坐标都最小的格子。旋转 `r` 取 0–3，每步 90°，奇数交换宽深。每格都要在 X 的 −24 到 24、Z 的 −25 到 13 内且不重叠。`terrain.water` 判定水面，只有道路能跨水。用 `parts` 展开占地，依 `canPlace` 检查并单独拒绝重复道路。
- 布局 ID 必须已经存在于 `world.defs`。JSON 只引用模型。要引入新造型，先编入游戏再导入对应城市。
- 主存档键为 `sunbay.island.v2`，星光花街为 `sunbay.tour.island.v2`。主游戏保留 `sunbay.local.v1` 旧版读取。`catalog.js` 按分类保存建筑锚点与最近选择，随屏宽重算页码。行人密度、清晰度、灯光偏好、页码不随城市 JSON 迁移。
- `state.js` 间接导入使用 DOM 的 `render.js`。直接在纯 Node 脚本导入 `state.js` 会遇到 `document is not defined`。批量生成城市可先用纯数据模块做初筛，再用浏览器跑真实加载校验。
- `examples/sakura.json` 是日式滨海城市「樱汐市」的布局，可用于密集街区测试。源码包覆盖主游戏、星光花街和图鉴。旧版「樱汐市」独立演示页有自己的构建过程，当前包提供它的布局。

## 08　单文件 HTML 与完整发布

### 只发主游戏

安装依赖后，日常改动执行以下两行。若改过静态造型，先按第 03 节更新图片。

```sh
npm test
npm run build:html
```

`build.mjs` 以 `src/main.js` 为入口，设置 `NIGHT_VIEW=false`，用 esbuild 合并 Three.js、游戏逻辑、图标和图片数据。`public/index.html` 引用同目录的 `game.css` 和 `game.js`。另生成内联样式、脚本及许可的 `public/offline.html`，网页部署时请一起上传这四个文件和整个 `public/assets/` 目录。网页版使用 `assets/cover.webp` 和 `src/sunbay.mp3` 的独立副本，并从 `src/pics.json` 自动拆出缩略图。更换封面时同步更新源码中的 WebP。离线版和夜景版内嵌所有资源。此命令也刷新根目录 `LICENSES.txt`，不会更新旧的图鉴、夜景和源码包。

新增资源尽量走 JS 导入或 data URL。外部字体、CDN、运行时 `fetch('./…')` 和普通相对图片路径会破坏单文件分发。分文件版直接下载同目录的 `offline.html`。单文件版通过 `main.cleanPage()` 再次导出，移除外链和缺少 `three.js authors` 标记的脚本。改打包器或许可证处理后，务必再测试游戏内导出的副本。

**交付城市时另附 JSON。** 独立 HTML 带游戏程序和内置资产，浏览器存档留在原来的来源中。移动本地文件或更换浏览器前，先导出城市。需要开箱即玩的预设可参考 `night.js` 的独立存档前缀和首次载入逻辑，保留主游戏空岛。

### 生成所有版本并提供下载

完整构建需要系统命令行 `zip`。Windows 可在带有 `zip` 的 WSL 中运行完整流程。Python 3 只用于启动可选的本地 HTTP 服务。

```sh
npm run build
python3 serve.py
```

| 构建产物 | 启动服务后的路径 | 用途 |
| --- | --- | --- |
| `public/index.html` | `/` | 主游戏入口，依赖同目录下的 `game.css`、`game.js` 和 `assets/` |
| `public/sunbay-web.zip` | `/sunbay-web.zip` | 两种构建均生成的平台上传包，根目录含 index.html、game.js、game.css 与 assets/，不含额外下载文件 |
| `public/offline.html` | `/download` | 离线单文件下载 |
| `public/night.html` | `/night.html` | 星光花街，独立存档，初次进入街景 |
| `public/gallery.html` | `/gallery.html` | 独立只读图鉴，可筛选和旋转模型 |
| `public/AGENTS.md` | `/AGENTS.md` | 以根目录指南为准 |
| `public/sunbay-source.zip` | `/sunbay-source.zip` | 下次可继续构建的源码和示例 |

本机访问 `http://localhost:3000/`。`serve.py` 监听 `0.0.0.0:3000`，按 Ctrl+C 停止。只想本机访问时可将监听地址改成 `127.0.0.1`。改完源码要重新构建并刷新浏览器。完整构建会复制 `src/` 和 `examples/`，新增根目录脚本要加入 `build.mjs` 末尾的 ZIP 文件清单。保持这两个目录只包含准备分发的文件。

### 浏览器测试和缩略图工具

`playwright-core` 复用机器上的 Chromium 或 Chrome。默认路径为 `/usr/bin/chromium`，如路径不同，按系统在当前终端设置实际的可执行文件。

```bash
export CHROMIUM_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
```

```powershell
$env:CHROMIUM_PATH = "C:\Program Files\Google\Chrome\Application\chrome.exe"
```

```sh
npm run test:html
```

先构建再运行。测试会自动启动本地临时服务器，在独立浏览器上下文中限制网络请求。它会打开空岛、读取商业缩略图、点击游戏内离线下载，再用下载内容启动并二次导出单文件，检查樱汐市全部放置项和行人设置。自动测试使用本机 HTTP 地址，发布前仍建议断网双击最终文件，实测目标浏览器的 `file://` 下载和存储权限。

## 09　可运行练习与交付检查

### 一次跑通扩展示例

在**新解压的副本**里运行，需 Git、Chromium 及完整构建所需的 `zip`。`examples/extension.patch` 包含第 03、04 节的改动和配套计数，无需再手动粘贴。补丁针对随包原版，后续版本若无法通过 `--check`，按章节对照移植。

```sh
npm ci
git apply --check examples/extension.patch
git apply examples/extension.patch
node icons.mjs --new
npm test
npm run build
npm run test:html
```

预期有 211 栋建筑、256 张小图和 105 张图鉴大图。打开 `public/gallery.html`，搜索「海风咖啡屋」，看风车旋转并点击画面触发星星。主游戏的商业分类末页可以建造它。导入示例城市并开启「热闹」，寻找薄荷绿上衣、白色水手帽的访客。练习补丁只应用一次，未应用时主游戏保持原版。

### 测试边界

| 检查 | 通过条件 |
| --- | --- |
| `npm test` | `audit.mjs` 检查 ID、名称、几何、占地、图标、路桥与示例，调用 `range.mjs` 检查动画。`footpaths-test.mjs` 检查路网、拆路重算、密度和大地图。 |
| 建筑与存档 | 旋转四向，挨着别的地块放置。搬迁、撤销、重做、拆除后无残影。导出后重新导入，位置和方向一致。 |
| 画面与输入 | 在俯瞰、街景、日落、深夜分别检查模型。拖动高清开关生效，手机窄屏能选卡片和翻页。返回分类后选中的建筑仍在视野内。 |
| 发布 | `npm run test:html` 通过。完整发布时核对图鉴和夜景，再从 ZIP 解压到空目录执行 `npm ci`、`npm test`、`npm run build:html`。 |

### 快速排错

| 症状 | 优先检查 |
| --- | --- |
| 能放模型，卡片空白 | 核对最终 ID 和两份图片 JSON，运行正确的 `icons.mjs` 命令再构建。 |
| 卡在 `Verify model previews` | 对照第 03 节的两个预期数量。检查残留旧键、新图尺寸、`fresh` 与 `bay_` 前缀。 |
| 动画不动或绕错中心 | 先给局部组设转轴，再将构件挂到组下。确认 `userData.spin` 在 `merge` 前存在。 |
| 行人没有出现 | 检查至少两格正交相连、行人选项不为关。新增路面要提供有效高度。新增服装要检查取模和步长。 |
| `spawn zip ENOENT` | 系统找不到 `zip`。只要单文件就执行 `npm run build:html`。 |
| 页面空白或下载后白屏 | 检查 WebGL 2、控制台首条异常、外链请求，以及 `cleanPage` 是否保留了打包脚本。 |

**交接时**说明改了哪些文件、新增的最终 ID、已执行的测试和未验证的平台，附上构建产物。若有影响旧城市的变化，写明备份和迁移步骤。

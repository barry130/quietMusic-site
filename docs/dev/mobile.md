# qt-uniappx（Android / 鸿蒙移动端）

[UniAppX](https://uniapp.dcloud.net.cn/uni-app-x/)（UVue + UTS + Vapor 编译模式）写的音乐应用，
一套代码同时出 Android、鸿蒙 NEXT 与 iOS 包（iOS 目前只有代码、未发布）。仓库
<https://cnb.cool/canace/qt-uniappx>（GitHub 镜像：<https://github.com/barry130/qt-uniappx>），
包名 `com.qt.app`，appid `__UNI__7AC1B12`。

## 环境要求

| 依赖 | 要求 |
|---|---|
| HBuilderX | 5.x 或更高（README 推荐）；插件声明的引擎下限是 `^4.66` |
| Node.js | 任意 LTS，只用来跑 `tools/` 下的静态检查 |
| Android SDK | 通过 HBuilderX 配置；`minSdkVersion 26` / `targetSdkVersion 34` 在 `manifest.json` |
| DevEco Studio | 只编鸿蒙时需要；配 SDK 6.0.0(20) 及以上，出 `.app` / `.hap` |

仓库没有钉住 JDK 与 Android SDK 的具体版本，由 HBuilderX 本地配置决定。
**出包必须走 HBuilderX**（本仓库没有打包脚本），CNB 只跑静态检查与回归测试。

::: danger 标准基座跑不起来
项目依赖 5 个 `uni_modules` 插件，其中前四个是 UTS 原生插件（`dcloudext.type: "uts"`），
标准基座不含它们：

| 插件 | 类型 | 职责 |
|---|---|---|
| `qt-app-native` | `uts` | 原生能力桥：媒体扫描与删除、公共目录写入、权限查询、设置页跳转、安装 APK |
| `qt-audio-player` | `uts` | 播放内核：media3 时间线 + 前台服务 + 原生通知栏 + 桌面歌词悬浮窗 |
| `qt-js-engine` | `uts` | 平台插件宿主，对接 Android、iOS、鸿蒙的脚本执行与文件能力 |
| `qt-stat` | `uts` | 匿名统计采集与批量上报 |
| `qt-ui` | `component` | Qt UI 组件库；跟随工程一起编译，**不进基座** |

`.hbuilderx/launch.json` 已把调试方式配成 `playground: "custom"`。用标准基座调用原生能力会报错，
出现「找不到悬浮窗授权入口」这类假故障。早期独立的 `qt-media-store` 现已**合并进
`qt-app-native`**，看到旧文档说「四个插件」时按上面前四个理解。
:::

## 常用命令

```bash
npm install            # 首次克隆后装依赖（唯一运行时依赖是 pinia）
npm run check          # 静态检查 .uvue（提交前必跑）
npm run gen:tab-icons  # 重新生成 tabBar 图标
```

`npm run check` 实际是 `node tools/check-uvue.mjs`：用 `@vue/compiler-sfc` 解析每个页面 /
组件的 template、script、style 抓结构性问题；校验 `<QtIcon name="…">` 引用的图标都在
`uni_modules/qt-ui/services/icons.ts` 有定义，并报告**定义了却没人引用**的图标；扫描模板里把
符号当图标的残留字形（`♥` `▶` `×`）。基线：**checked 57 files, 0 with errors；
icons defined: 49, referenced: 49**。它不替代编译器——UTS 类型检查与 Vapor CSS 编译只有真跑
一次 HBuilderX 构建才知道。报图标错时：新增图标先跑 `npm run gen:tab-icons`，报「定义了却没
引用」就删掉定义或补上引用。

## 目录结构

```
pages/           页面（34 个，路由表 pages.json；tabBar 只有「发现」「我的」）
services/        服务层：网络、播放器、桌面歌词、平台插件与引擎、升级、公告、统计…
stores/          Pinia 全局状态（player / downloads / dislikes / lyric-offset / source*…）
uni_modules/     qt-ui（唯一 UI 库）+ qt-app-native / qt-audio-player / qt-js-engine / qt-stat
composables/ 页面级函数    utils/ 纯工具（lrc.uts）    types/ 类型    static/ 静态资源
styles/ 全局样式          tools/ 校验与生成脚本        docs/ 设计文档
manifest.json / pages.json   应用与路由配置
```

## 开发流程

1. HBuilderX 打开仓库根目录；首次克隆先 `npm install`。
2. **运行 → 运行到手机或模拟器 → 制作自定义调试基座**（标准基座缺上面四个 UTS 插件）。
3. 改 `.uvue` 的热重载在本项目表现为设备端**冷重启**，属正常现象。
4. 改过 `uni_modules/` 里任何 UTS 代码后必须重新编译插件并**重建基座**；HBuilderX 按文件指纹
   跳过没变化的插件，必要时加 `--cleanCache true`。

## 关键配置

### 版本号

`manifest.json` 是唯一真源：`versionName` + `versionCode`（字符串）。运行时由
`services/app-version.ts` 从 `uni.getAppBaseInfo()` 读回，代码里不维护第二份常量——**发版只改
manifest**。同一文件还开着 `uni-app-x.vapor: true`、`vapor-render-target: "bytecode"`、
`styleIsolationVersion: "2"`；打包相关是 `abiFilters ["arm64-v8a"]`、`minSdkVersion "26"`、
`targetSdkVersion "34"`，`nativePlugins` 只有 `DCloud-UniAppX-FileProvider`。

第三方接口与封面大量是 `http://`，Android 9+ 默认禁止明文流量，所以
`app-android/AndroidManifest.xml`（与 DCloud 默认清单合并）放行
`android:usesCleartextTraffic="true"`；不放行发行包会报 `CLEARTEXT not permitted`。

### API 基地址

`services/config.ts` 按环境分离：`API_BASE_URL_DEV` 可提交，`USE_DEV` 是开关，实际生效的
`API_BASE_URL` 由 `services/http.ts` 取用。生产地址放**不提交**的 `services/config.local.ts`：

```bash
cp services/config.local.example.ts services/config.local.ts   # 填入真实生产地址
```

### 请求头（三条红线）

`services/client-info.ts` 统一构造下面四个头，服务端由接口统计（`stat_api_hourly` 的
ut / app_version）与反馈提交（`sys_feedback` 的 platform / device / os）两条链路消费：

| 头 | 取值 |
|---|---|
| `X-App-Ut` | `app-android` / `app-harmony` / `app-ios`（未发布）/ `app-windows`·`app-macos`·`app-linux`（qt-pc）/ `web`（管理台），条件编译选平台 |
| `X-App-Version` | `manifest.json` 的 `versionName` |
| `X-Device` | `uni.getDeviceInfo().deviceModel`，截断到 128 |
| `X-OS` | `osName + " " + osVersion`，截断到 64 |

1. **只给 astral 域名的请求加**——`services/http.ts` 先用 `isAstralUrl()` 判定，为真才调
   `mergeClientHeaders()`（刷新 Token 与主请求两处）
2. **对象存储预签名 PUT 绝不能带**——多一个头就 403 `SignatureDoesNotMatch`
3. **空值不写头**——取不到设备型号 / 系统版本时直接跳过

绕过 `http.ts` 直接用 `uni.request` 的调用点（`services/source-update.uts`、
`uni_modules/qt-stat` 上报器）必须自己调 `mergeClientHeaders()`；反过来，第三方直链与音源加速
探测**不要**带这些头。应用自身升级在 `services/upgrade.ts`：`checkAppUpdate` /
`checkOfficialVersion`（校验发行来源）/ 下载加速前缀探测（`qt_github_accel`）/ `md5` 校验；
`channel` 分 `stable|beta`，`updateType` `1` 弹窗、`2` 红点、`3` 无提示。

## 鸿蒙端构建（app-harmony）

`manifest.json` 里的 `app-harmony` 段决定鸿蒙产物：

| 字段 | 值 |
|---|---|
| `deviceTypes` | `phone` / `car` / `tablet` |
| `deviceArchs` | `arm64-v8a` |
| `bundleName` | `com.qt.music` |
| `compatibleSdkVersion` / `targetSdkVersion` | `6.0.0(20)` / `6.1.1(24)` |

流程：

1. HBuilderX 选「运行到鸿蒙」/「发行 → 鸿蒙」，模板解到 `unpackage/dist/dev/app-harmony/`；
2. 把 `harmony-configs/` 覆盖进去——权限、AVSession、隐私声明都在这一层；
3. DevEco Studio（hvigor）编译出 `.app` / `.hap`；签名材料放 `.harmony-csr/`
   （已 gitignore，**不入库**）。

代码里的平台分支统一用 `#ifdef APP-HARMONY`，请求头 `X-App-Ut` 取 `app-harmony`；
`npm run check:harmony-network` 校验鸿蒙端网络配置。

**能力降级**（完整表见仓库 `harmony-configs/README.md`）：倍速只有五档、EQ 不生效、
桌面歌词由系统 AVSession 绘制（样式跟系统主题）、没有在线音频磁盘缓存、
本地解码不支持 flac / ape / wma / mp4。

## UVue 开发约束

::: warning 文字样式不继承
写在父级 `<view>` 上的 `font-size` / `color` / `font-weight` 永远到不了子 `<text>`，文字静默回退
到 css reset（`font-size: 16px`、`color: #000000`）。每个文字属性都必须写在 `<text>` 自身。
:::

| 约束 | 说明 |
|---|---|
| 选择器 | 不要后代 / 子 / 兄弟 / 复杂组合选择器；状态 class 直接绑到目标节点 |
| 宽度 | 不要 `max-width: 100%`；脚本算出最终宽度，内联绑 `width: Npx`；组件尺寸用 `rpx` |
| 合成效果 | `linear-gradient`、`backdrop-filter`、CSS 变量在 Vapor 下不可用 |
| `box-shadow` | Android 上会点击穿透 / 命中丢失，层级改用 `border` + surface 色差 |
| `aria-*` | 内置元素上会被拒绝并丢弃，当前没有无障碍标签 API |
| SCSS 变量 | `uni.scss` 的 `$变量`只在 `uni.scss` 内有效，页面 / 组件 `<style>` 里写会报 `property value $x is not valid for color` 并静默丢弃。随主题变化的值走 `theme.ts` + `:class` |
| 页面外壳 | 根节点必须是 `qt-page-frame`，沉浸式媒体页可传 `:full-width="true"`；业务页面不要再写不透明背景色，否则会盖住皮肤背景和壁纸 |
| 宽屏 | 按窗口宽度分四档：窄屏 `< 600` / 中等 `600–899` / 宽屏 `900–1279` / 桌面 `≥ 1280`；`isWide` 另看横屏（横屏且宽 `≥ 600` 也算宽屏）。模拟器经高 DPI 缩放后 `windowWidth` 可能只有 400 左右，所以不要只按单一断点判断；响应式组件统一用 `uni_modules/qt-ui/composables/use-qt-layout.ts` |

## 新增一个页面

1. 建目录 `pages/<name>/index.uvue`，根节点用 `qt-page-frame`：

   ```vue
   <template>
     <qt-page-frame :max-width="960"><view class="page">…</view></qt-page-frame>
   </template>
   <script setup lang="ts">
   import QtPageFrame from "@/uni_modules/qt-ui/components/qt-page-frame/qt-page-frame.uvue";
   import { useQtLayout } from "@/uni_modules/qt-ui/composables/use-qt-layout";
   const layout = useQtLayout(720);
   </script>
   ```

2. 在 `pages.json` 的 `pages` 数组登记，`style` 给 `navigationBarTitleText`；沉浸式页面用
   `"navigationStyle": "custom"`，并用 `qtStatusBarPx()` 给内容让位。
3. 需要新图标就去 `services/icons.ts` 加定义**并确保有人引用**——只定义不引用会被
   `npm run check` 判失败。UI 组件一律放 `uni_modules/qt-ui/components/<name>/<name>.uvue`。
4. 跑 `npm run check`，再做一次真机 HBuilderX 构建，紧凑与宽屏两种视口都看一遍。

## 平台插件宿主

- `services/plugin-files.uts` 管理 `source-plugins/` 下的插件文件与状态，核对大小、摘要、签名、版本及身份。
- `services/plugin-catalog.uts` 查询目录、暂存文件并在确认后提交。应用服务请求与第三方文件下载使用独立通道。
- `services/source-engine.uts` 装载 API 2 宿主，注册已核验的平台工厂。Android、iOS 和鸿蒙通过 `qt-js-engine` 提供运行环境。
- `services/plugin-routes.ts` 管理每个平台的优先级、借用列表、数据开关与 HTTP 模板；`services/plugin-route-sync.ts` 只同步公开偏好。
- `services/plugin-catalog.uts` 还会识别 MusicFree 订阅并核对所选脚本。路由宿主与 QuickJS 兼容层分别由 SDK 生成 `services/plugin-host.uts` 和 `services/plugin-compat.uts`，用 SDK 的 `npm run sync -- --check` 检查镜像。
- 原来的设置页路径继续支持已有导航链接，页面内容为插件中心。

涉及原生文件、摘要、验签或执行环境时，请重建自定义基座。在真机分别验证安装、首次播放、切后台、进程重启、回退与卸载。

## 常见问题

**改了文件 App 就冷重启**——热重载对本项目表现为设备端冷启动，正常。

**原生插件改动不生效**——必须重新打自定义基座 / 云端打包。

## 下一步

- 平台插件怎么装、怎么签名 → [平台插件机制](/dev/source-pack)
- [HTTP 插件与加密发布](/dev/pack-authoring) · [LX、MusicFree 与订阅](/dev/lx-pack)
- 桌面端怎么构建 → [qt-pc（Windows）](/dev/pc)
- 连不上、装不上、取不到链 → [问题答疑](/faq)

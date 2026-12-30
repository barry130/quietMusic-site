# 开发指南

想跑起来改代码、或写自己的平台插件，从这里开始。

---

## 仓库与边界

| 仓库 | 入口 |
|---|---|
| [qt-pc](https://cnb.cool/canace/qt-pc) | Tauri 2、React、Rust 桌面客户端与原生播放引擎 |
| [qt-uniappx](https://cnb.cool/canace/qt-uniappx) | UniAppX、UVue、UTS 移动客户端与各系统原生模块 |
| [qt-sources-sdk](https://cnb.cool/canace/qt-sources-sdk) | API 2 宿主、脚本兼容层、校验和加密工具、四份示例 |

官方插件按平台独立构建，客户端从目录或文件安装。第三方作者可用声明式 HTTP、LX 或 MusicFree 接入，按需提供订阅和加密文件。宿主统一管理同曲匹配、权限和路由。

## 我该读哪一页

- [安装、排序与换源](/source-setup)
- [平台插件机制](/dev/source-pack)
- [HTTP 插件与加密发布](/dev/pack-authoring)
- [LX、MusicFree 与订阅](/dev/lx-pack)
- [桌面端](/dev/pc) · [移动端](/dev/mobile)

---

## 本地环境要求

| 目标 | 需要准备 |
|---|---|
| 通用 | 以各项目清单和锁文件为准。桌面端使用 Node.js 26 LTS 与 pnpm 12，移动端使用 npm |
| qt-pc | Rust 2024，工具链版本见 `rust-toolchain.toml`。Windows 需要 WebView2 和 MSVC |
| qt-uniappx | HBuilderX 5.x 或更高版本、Android SDK 或 iOS 工具链、真机 / 模拟器 |

::: warning qt-uniappx 必须用自定义基座
标准基座不含 `qt-app-native`、`qt-audio-player`、`qt-js-engine`、`qt-stat` 这四个 UTS 原生
插件（`dcloudext.type` 为 `uts`），直接跑会出现「找不到悬浮窗授权入口」这类假故障。必须使用
自定义基座或云端打包；改过 UTS 代码后要重新编译插件并重建基座。`qt-ui` 是纯 UI 组件库
（`type: "component"`），跟随工程一起编译，不需要进基座。
（早期独立的 `qt-media-store` 已合并进 `qt-app-native`。）
:::

---

## 常用命令

### qt-pc

| 命令 | 作用 |
|---|---|
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 只跑前端（Vite 固定 1420 端口），适合纯 UI 改动 |
| `pnpm tauri dev` | 完整开发（Rust + 前端） |
| `pnpm build` | 前端构建：先 `config:sync`，再 `tsc --noEmit`，最后 `vite build` |
| `pnpm typecheck` | 类型检查 |
| `pnpm test` | 前端单测；前置一次 `config:check` |
| `pnpm config:sync` / `pnpm config:check` | 写入 / 校验派生配置文件 |

### qt-sources-sdk

在 SDK 中运行 `node scripts/plugin-check.mjs examples/radio.qtplugin` 可校验示例文件。把地址和字段映射换成自己的服务后，再按[作者指南](/dev/pack-authoring)验证。

### qt-uniappx

| 命令 | 作用 |
|---|---|
| `npm install` | 安装 Pinia 等依赖，首次克隆后必须先做 |
| `npm run check` | `.uvue` 静态检查，并校验图标「定义」与「引用」一一对应 |
| `npm run gen:tab-icons` | 重新生成 tabBar 图标 |

移动端的编译与运行都在 HBuilderX 里进行，命令行只负责静态检查。

### 当前版本号

版本号**只在一处定义**，其余位置都由同步脚本派生或从运行时读回：

| 仓库 | 版本定义位置 |
|---|---|
| qt-pc | `app.config.json` 的 `version.name` / `version.code` |
| qt-uniappx | `manifest.json` 的 `versionName` / `versionCode` |
| 平台插件 | 每个平台清单的 `versionCode` 与 `versionName` |

具体取值以各仓库文件为准，这里不抄一份（抄了就会过期）。

---

## 通用约定

### 配置只改一处

`qt-pc` 的所有配置（版本号 / 产品名 / 应用 ID / 后端地址 / 开发端口）只在仓库根的
`app.config.json` 里改，其余文件由 `scripts/sync-config.mjs` 自动写入：

```bash
pnpm config:sync     # 同步到各工具自己的配置文件
pnpm config:check    # 只校验（已挂进 build / test：手改派生文件会直接失败）
```

派生文件一共 6 个：`package.json`、`src-tauri/tauri.conf.json`、
`src-tauri/Cargo.toml`、`src-tauri/Cargo.lock`、`src/source-scripts/source-update.ts`、
`src-tauri/src/app_config.rs`。清单以外的东西（`tsconfig.json`、`vite.config.ts`、
`nsis/installer.nsi` 等）由各自的工具直接读，同步器不碰。

`qt-uniappx` 的 API 基地址在 `services/config.ts` 按 dev / prod 分离，生产地址放在
**不提交**的 `services/config.local.ts`。首次克隆请把
`services/config.local.example.ts` 复制为 `services/config.local.ts` 并填入真实地址。

### 版本号纪律

- `qt-pc`：只改 `app.config.json` 的 `version.name` 与 `version.code` 两行，
  二者自洽性由单测校验
- `qt-uniappx`：`manifest.json` 的 `versionName` / `versionCode`
- 平台插件按插件 ID 和渠道独立递增 `versionCode`，已公开的文件保持内容固定。

### 本机命令可能被 pnpm 拦

部分环境下 `pnpm <script>` 会报 `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`。
绕行方式是直接调 node 入口：

```bash
node node_modules/vitest/vitest.mjs run
node node_modules/typescript/bin/tsc --noEmit
```

脚本本身与 CI 不受影响，只有本机直接敲 `pnpm <script>` 时会遇到。

---

## 行为准则

- **不要手写派生文件**。`app_config.rs` / `tauri.conf.json` / `Cargo.toml` 等由
  同步器生成，手改会被 `config:check` 拦下。
- **改 UTS 插件后必须重建基座**（云端打包 / 自定义基座），标准基座不含这些插件。

---

## 下一步

- 想在客户端里安装平台插件 → [如何设置音源](/source-setup)
- 动手改桌面端 → [qt-pc（Windows）](/dev/pc)
- 动手改移动端 → [qt-uniappx（Android）](/dev/mobile)
- 写自己的平台插件 → [平台插件作者指南](/dev/pack-authoring)
- 迁移旧脚本 → [迁移指南](/dev/lx-pack)
- 连接不上、装不上、取不到链 → [问题答疑](/faq)

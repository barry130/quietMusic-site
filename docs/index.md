---
layout: home

hero:
  name: 轻听
  text: 用音乐连接每一刻
  tagline: 每个平台独立安装 · 自选播放线路和数据源 · Windows / macOS / Linux / Android / 鸿蒙
  image:
    src: /logo.png
    alt: 轻听
    width: 128
    height: 128
  actions:
    - theme: brand
      text: 下载安装
      link: /download
    - theme: alt
      text: 如何设置音源
      link: /source-setup
    - theme: alt
      text: 功能介绍
      link: /features

features:
  - icon: 🔌
    title: 平台独立更新
    details: 选择常用平台，按需启用搜索、歌单、歌词、封面和播放线路。
  - icon: 🧩
    title: 自定义换源
    details: 为播放、下载和预载分别排序，也可只借用另一平台的指定线路。
  - icon: 🛡️
    title: 三层安全边界
    details: 装前内容扫描、装时 ed25519 签名、运行时能力收缴——包里只剩一个受管控的网络出口。
  - icon: 🖥️
    title: 全平台同源
    details: 同一套插件设置适用于桌面和移动端。登录后可在设备间复制公开偏好。
  - icon: 🎚️
    title: 音质不虚标
    details: 标准 128k / 高品 320k / 无损 FLAC / 无损 24bit，登录后官方线路再按平台给臻品母带、高解析度无损等更细的档；按实测码率与位深重标、只降不升。
  - icon: 🎨
    title: 体验细节
    details: 三套皮肤亮暗两版、十段（PC）/ 五段（安卓）均衡器、四种播放页、桌面歌词、私人 FM、播客字幕、AI 助手。各平台功能对齐。
---

## 这是什么

**轻听**是一个跨五平台的音乐应用：桌面端 **Windows / macOS / Linux**，
移动端 **Android / 鸿蒙 NEXT**，同一份代码编译。装上就能用：扫描音乐目录，
播放、歌词、收藏、下载、统计全部可用，这一部分**全程不需要联网**。

需要搜索、歌单、排行榜、每日推荐和在线播放时，在「插件中心」安装常用平台。每个平台独立提供数据和播放线路，可以单独更新、停用或回退。

---

## 核心特色

### 🧩 让不同用途使用不同线路

日常播放可以优先选择响应稳定的线路，下载可以优先选择无损。遇到一首歌匹配不准确，可以临时改用另一条线路，也可以记住这首歌的选择。

### 🔌 只借用你允许的线路

在原平台选中备用线路后，客户端会核对是否为同一录音。换源只影响播放来源，歌单和收藏仍属于原平台。歌词和封面还可以分别指定查找顺序。

### 🛡️ 按需授权

安装前核对版本、来源与权限。官方平台使用签名插件。第三方服务支持声明式 HTTP、LX 播放线路和 MusicFree 独立平台。自定义接口和账号授权保存在本机。

### 🎧 本地音乐

扫描本地目录即成曲库，支持 **MP3 / FLAC / WAV / OGG / AAC / M4A**。
播放队列、四种循环模式、歌词、下载、收藏、听歌统计全部内置。

**移动端与桌面端功能对齐**，每一端都是完整的应用，不是「某一端为主」。

### 🎙️ 播客、私人 FM 与 AI 助手

除了听歌，各平台都长出了别的东西：

- **私人 FM**：心动 / 常听 / 探索三档口味，退出时恢复原队列与原播放模式
- **播客**：RSS 订阅、离线转写与翻译，字幕可同步到桌面歌词窗（Windows）
- **AI 助手**：本机小模型或服务端模型都能接，供应商可自建，支持测试连接
- **听歌上报**：Last.fm / ListenBrainz 二选一（Windows）
- **DLNA 投送**：发现局域网电视 / 音箱并投放（Windows）

### 🎨 外观与体验

- **三套预置皮肤**：Linen（暖白纸张与珊瑚红）、Graphite（中性石墨）、
  Aurora（蓝紫通透玻璃），各带亮暗两版
- **四种播放页样式**（Windows）：经典唱片 / 歌词律动 / 专辑画廊 / 纯净歌词
- **均衡器**：桌面端十段（±12dB 防削波），Android 五段 + 8 种预设；
  鸿蒙端系统不提供音频效果器，EQ 暂不生效
- **宽屏适配**：Android 按窗口宽度分窄屏 / 中等 / 宽屏 / 桌面四档，宽屏自动分栏
- **桌面歌词**：桌面端独立置顶歌词窗（Ctrl+Alt+K 呼出），
  Android 系统悬浮窗（可锁定穿透），鸿蒙由系统 AVSession 绘制
- **中英双语界面**、命令面板与全局快捷键（桌面端）

---

## 仓库

代码托管在 CNB（`cnb.cool/canace`），Issue 与 PR 都在这里收。
GitHub 上有同步镜像（[github.com/barry130](https://github.com/barry130)），以 CNB 为准。

| 仓库 | 平台 | 说明 | 仓库 |
|---|---|---|---|
| **qt-uniappx** | Android / 鸿蒙 NEXT（iOS 可编译） | UniAppX（UVue + UTS）客户端，含音频内核、悬浮窗歌词、平台插件引擎等原生插件 | [CNB](https://cnb.cool/canace/qt-uniappx) · [GitHub](https://github.com/barry130/qt-uniappx) |
| **qt-pc** | Windows / macOS / Linux | Tauri 2 + React 19 + Rust 桌面端，一份代码按平台打包 | [CNB](https://cnb.cool/canace/qt-pc) · [GitHub](https://github.com/barry130/qt-pc) |
| **qt-sources-sdk** | 平台无关 | 平台插件开发的公开面：类型契约、宿主 API、作者指南与示例插件 | [CNB](https://cnb.cool/canace/qt-sources-sdk) · [GitHub](https://github.com/barry130/qt-sources-sdk) |

**仓库边界是清晰的**：客户端仓库里没有任何第三方平台取链实现。
这不是疏忽，是刻意的设计边界。

欢迎提交 Issue 与 PR——见[反馈与贡献](/feedback)。

---

## 立刻开始

<div class="start-grid">

### 普通用户

从 [下载安装](/download) 拿到客户端，然后按 [如何设置音源](/source-setup) 装好平台插件。
遇到问题先看 [问题答疑](/faq)；想知道新版改了什么，看 [更新说明](/updates)。

**三步走**：装应用 → 设置音源 → 播放。

### 插件作者

从[HTTP 插件示例](/dev/pack-authoring)开始，为自己的服务配置搜索、歌词、封面和播放线路。脚本作者可以参考[LX、MusicFree 与订阅示例](/dev/lx-pack)。

### 开发者

想跑起来改代码，看 [开发指南](/dev/)。两个客户端各有专页：
[qt-pc](/dev/pc) · [qt-uniappx](/dev/mobile)。

</div>

<style>
.start-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  margin-top: 20px;
}
.start-grid > div {
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  padding: 4px 18px 14px;
  background: var(--vp-c-bg-soft);
}
.start-grid h3 {
  margin-top: 14px;
  border-top: none;
  padding-top: 0;
}
</style>

---

## 常见疑问

::: details 一定要联网才能用吗？
不用。扫描目录、播放、歌词、下载、收藏、统计全部离线可用。
需要在线能力时按平台安装插件，可随时停用或卸载。
:::

::: details 可以只用一个平台吗？
可以。选择所需平台即可。希望使用其他平台的某条线路时，再启用该平台，并在原平台的换源列表中勾选对应线路。
:::

::: details 怎样添加自定义线路？
打开平台设置，选择「添加 HTTP 线路」，填写请求地址、音质和响应字段。详见[插件安装与换源](/source-setup)。
:::

::: details 接口失效了怎么办？
先在插件中心检查对应平台的更新，再核对已启用的线路。
若仍不行，看 [问题答疑](/faq) 的四步排查。
:::

::: details 支持哪些音质？
常见档位为标准 128k / 高品 320k / 无损 FLAC / 无损 24bit（Hi-Res），
**播放与下载相互独立**。登录音源账号后官方线路会按平台给出更细的档位清单
（臻品母带、高解析度无损、超清母带等），并按会员等级过滤。
界面上只展示当前源真实支持的档位；客户端会优先选可用的高音质来源，
并按**实测码率与位深**重标档位（只降不升），不虚标。
:::

::: details 支持哪些系统？
五个平台都有正式安装包：

- **Windows** 10 / 11（x64 / ARM64 / x86）
- **macOS** 10.15+（目前是 Apple Silicon 的 dmg）
- **Linux**（Ubuntu 22.04+ 一类，deb 或 AppImage）
- **Android** 8.0+
- **鸿蒙 NEXT**（6.0+，手机 / 平板 / 车机）

iOS **代码层面可编译但没有正式发布**。各平台安装包与差异见[下载安装](/download)。
:::

::: details 3.0.9 是一次大版本升级，我的数据还在吗？
在。Windows 从 1.1.3 升到 3.0.9 只是版本号跨度大，**收藏、歌单、设置、听歌记录与登录状态
全部沿用**，不需要重新配置。各平台这次都改了什么，见[更新说明](/updates)。
:::

::: details 为什么下载页不给具体安装包的链接？
安装包统一放在 **CNB Release 页**，进去按平台与架构自己挑。这样页面上的入口永远指向最新版本，
不会出现「页面写着旧版本、链接却还活着」的情况。见[下载安装](/download)。
:::

---

## 声明

> 仅供学习与技术交流使用。本项目不存储、不分发任何音乐内容；平台插件由使用者自行
> 获取并自担风险，请勿用于商业用途，并请尊重音乐版权。
> 「QQ 音乐」「网易云音乐」「酷我」「酷狗」「咪咕」等名称与商标归各自权利人所有，
> 本项目仅在描述兼容性时作合理引用，与上述平台无任何隶属或合作关系。

本应用通过换源机制从各平台公开接口取播放地址，数据**并非官方授权、也不保证准确**，
可能出现翻唱、Live、串曲或不同平台版本。这是这类工具的固有特性。

完整条款见[用户协议](/agreement)与[隐私政策](/privacy)。

---

## 致谢

本站的构建与托管由 **[腾讯云 EdgeOne Pages](https://edgeone.ai/products/pages)** 提供支持，
在此致谢。

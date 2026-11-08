# 下载安装

::: tip 下载入口只有一个地方
Windows / macOS / Linux 的安装包发布在 **qt-pc 的 CNB Release**；Android APK 与
鸿蒙安装包发布在 **qt-uniappx 的 CNB Release**。本页不给具体文件的直链，统一给
**Release 页地址**——进去按平台与架构挑文件，始终是最新版本。
桌面端三平台共用同一个 Release 标签（Windows 还分 x64 / ARM64 / x86 三种架构）。
Android 用户更推荐装好后走**应用内的更新检查**（「我的」→「检查更新」）。
:::

::: tip 装完之后
在线功能需要额外安装**音源包**才会出现。完整步骤（含兼容 LX 音源脚本的说明）
见 [**如何设置音源**](/source-setup)。
:::

---

## 选择你的平台

| 平台 | 当前版本 | 安装形态 | 系统要求 |
|---|---|---|---|
| **Windows** | 3.0.9（309） | NSIS `.exe`（x64 / ARM64 / x86） | Windows 10 / 11，需 WebView2 |
| **macOS** | 3.0.9（309） | `.dmg`（Apple Silicon） | macOS 10.15+ |
| **Linux** | 3.0.9（309） | `.deb` / `.AppImage`（x86_64） | Ubuntu 22.04+ 或同等发行版 |
| **Android** | 3.0.9（309） | `.apk` | Android 8.0+ |
| **鸿蒙** | 3.0.9（309） | `.app`（HarmonyOS NEXT） | HarmonyOS NEXT 6.0+，arm64 |

下载入口就两个，都是 Release 页：

- 桌面三平台（Windows / macOS / Linux）：[**qt-pc 的 CNB Release 页**](https://cnb.cool/canace/qt-pc/-/releases)
- 移动两平台（Android / 鸿蒙）：[**qt-uniappx 的 CNB Release 页**](https://cnb.cool/canace/qt-uniappx/-/releases)

| 仓库 | 平台 | 包名 / 应用 ID | 产品名 |
|---|---|---|---|
| qt-pc | Windows / macOS / Linux | `com.qt.quietmusic` | QuietMusic（显示名「轻听」） |
| qt-uniappx | Android / 鸿蒙 NEXT | `com.qt.app` | 轻听 |

五个平台共用同一份音源包产物——**一份实现全平台生效**。

---

## Android

**当前版本**：Android **3.0.9**（versionCode 309）

| | |
|---|---|
| 下载 | [进入 qt-uniappx 的 CNB Release 页](https://cnb.cool/canace/qt-uniappx/-/releases)，选最新的 `QuietMusic_Android_3.0.9.apk`（3.0.9 这里就是它） |
| 包名 / 应用 ID | `com.qt.app` |
| 正式版 / 测试版 | 双渠道发布，页面上按标签区分；不确定就选正式版 |

**更推荐的做法**：打开已安装的轻听 →「我的」→「检查更新」。
客户端会向后端查询当前正式版 / 测试版，弹窗后直链下载并自动安装——
不用自己挑文件，也不用来这个页面。

::: warning 首次安装只能走 Release 页
应用内的更新检查要求**已经装过至少一个版本**，所以 Release 页的 APK 只用于首次安装。
:::

### 安装步骤

1. 在 Release 页下载 APK 到手机
2. 点击安装，系统会提示「允许安装未知应用」——按引导授权
3. 安装完成首次启动，按引导授予**存储**与**通知**权限
4. 进入「设置 → 音源包管理」安装音源包（**在线功能的关键一步**，见下方
   [安装音源包](#安装音源包)与[如何设置音源](/source-setup)）

### 权限说明

| 权限 | 用途 | 不授权会怎样 |
|---|---|---|
| `INTERNET` | 在线搜索、播放、歌词、封面、收藏同步 | 在线功能全不可用 |
| `POST_NOTIFICATIONS` | 播放通知栏控件 | 后台播放没有通知栏控件 |
| `READ_MEDIA_AUDIO` | 扫描本地音乐 | 扫不到本地曲库 |
| `MANAGE_EXTERNAL_STORAGE` | 删除第三方公共媒体文件 | **不开启也能正常用**，只是删不掉公共目录的文件 |
| `FOREGROUND_SERVICE_MEDIA_PLAYBACK` / `WAKE_LOCK` | 后台播放不中断 | 切后台可能被系统回收 |
| `SYSTEM_ALERT_WINDOW` | 桌面歌词悬浮窗 | 桌面歌词打不开 |
| `REQUEST_INSTALL_PACKAGES` | 应用内下载后直接安装更新 | 更新要手动装 |

::: details 为什么要声明明文流量（`usesCleartextTraffic`）？
酷我 / 酷狗 / QQ / 网易云等第三方接口与封面大量使用 `http://`。
Android 9+ 默认禁止明文流量，不放行就会直接报 `CLEARTEXT not permitted`。
这是为了兼容第三方接口的现实，**不影响应用自身与后端的通信**（走 https）。
:::

---

## 鸿蒙端（HarmonyOS NEXT）

**当前版本 3.0.9**，同一个 Release 标签下的 `QuietMusic_Harmony_3.0.9.app`。

| | |
|---|---|
| 平台 | HarmonyOS NEXT（compatibleSdkVersion 6.0.0(20) / target 6.1.1(24)） |
| 架构 | arm64-v8a |
| 设备 | 手机 / 平板 / 车机（`deviceTypes` 为 phone / car / tablet） |
| 安装包 | `.app`（HarmonyOS 应用包） |

**安装方式**：Release 页下载 `.app` 后，用 DevEco Studio 或命令行装进设备——
设备需先打开开发者模式与 USB 调试：

```bash
hdc install QuietMusic_Harmony_3.0.9.app
```

::: tip 与安卓端是一套代码
鸿蒙端不是另外写的：同一份 UniAppX 代码编译到 `app-harmony`。播放内核、后台播放、
系统播控、音源包引擎、下载内嵌封面歌词都与安卓端一致。
:::

**鸿蒙端的平台差异**（系统能力所限，不是缺功能）：

| 能力 | 鸿蒙端现状 |
|---|---|
| 倍速 | 系统 AVPlayer 只有 0.75 / 1.00 / 1.25 / 1.75 / 2.00 五档，其余会吸附到最近档 |
| 均衡器 | 系统没有应用可用的音频效果器，**EQ 不生效**（安卓端五段 EQ 正常） |
| 桌面歌词 | 由系统 AVSession 绘制，**不需要悬浮窗权限**；字号 / 颜色 / 字体等样式由系统主题决定，设置页只保留开关与锁定 |
| 音频缓存 | 系统播放器没有可插拔缓存，**在线音频不做磁盘缓存** |
| 本地解码 | 系统媒体栈支持 mp3 / aac / ogg 等；**flac / ape / wma / mp4 暂不支持** |
| 后台播放 | 后台长时任务可用，锁屏与控制中心控件、蓝牙媒体键正常 |

---

## Windows

安装包托管在 **CNB Release**，**只给 Release 页地址**，不单独提供文件直链：

**当前版本 3.0.9**（对应 `app.config.json` 的 `version.name`，versionCode 309）。

| 架构 | 适用机器 | 在 Release 里找 |
|---|---|---|
| **x64** | 绝大多数 64 位 Windows（Intel / AMD） | `QuietMusic_3.0.9_x64-setup.exe` |
| **ARM64** | ARM 架构 Windows（如骁龙 X 系列笔记本） | `QuietMusic_3.0.9_arm64-setup.exe` |
| **x86** | 32 位老机器（装不了 64 位系统） | `QuietMusic_3.0.9_x86-setup.exe` |

下载入口：[**qt-pc 的 CNB Release 页**](https://cnb.cool/canace/qt-pc/-/releases)。
每个安装包旁边都有同名 `.exe.sig`（88 字节）——**应用内更新强制验签**，
自己手动更新时要把 `.exe` 与 `.exe.sig` 放到同一目录。

::: tip 怎么确认自己的架构
`Win + R` → 输入 `msinfo32` → 看「系统类型」一行：

- `基于 x64 的处理器` → 下 **x64**
- `基于 ARM 的处理器` → 下 **ARM64**
- `基于 x86 的处理器` → 下 **x86**
:::

::: details 版本号与文件对应关系
Release 页以标签（如 `v3.0.9`）区分版本，同一标签下三种架构各自一个 `.exe` 加一个 `.sig`。
旧版本标签保留在页面上，需要回退到旧版时也在同一页面取。
:::

### 安装步骤

1. 在 Release 页下载对应架构的 `.exe` 安装包（NSIS）
2. 双击安装；如果系统缺少 WebView2，安装器会**自动下载引导安装**
3. 首次启动后进入「设置 → 音源包」安装音源包（图文步骤见
   [桌面端图文教程](/source-setup#四、桌面端图文教程-从链接安装)）

::: warning 应用内更新强制验签
应用内更新在安装前会**强制验签**：没有同名 `.sig` 或验签失败的包**一律拒绝安装**。
手动更新时请把 `.exe` 与同名 `.exe.sig` 放同一目录。

校验命令（qt-pc 仓库内脚本）：

```bash
node scripts/update-sign.mjs sign "src-tauri\target\release\bundle\nsis\QuietMusic_<版本>_x64-setup.exe"
node scripts/update-sign.mjs verify "src-tauri\target\release\bundle\nsis\QuietMusic_<版本>_x64-setup.exe"
```
:::

::: tip 应用内更新怎么工作
更新走的是**后端更新记录**，所以：

- Release 页只负责**托管安装包**；
- 更新提示、下载地址与完整性校验信息由后端下发；
- 下载完成后校验完整性，验签通过才启动安装器。

这样更新链路可控，也能在发现问题的第一时间调整下发内容。
:::

---

## macOS

**当前版本 3.0.9**，同一个 Release 标签下的 `QuietMusic_3.0.9_aarch64.dmg`。

| | |
|---|---|
| 架构 | Apple Silicon（arm64 / aarch64）。**Intel Mac 暂未提供 dmg** |
| 系统要求 | macOS 10.15 及以上 |
| 应用内更新 | **不支持**——新版本浏览器下载新 dmg 后覆盖安装 |
| 系统集成 | 系统「正在播放」（媒体键、蓝牙耳机按键可用）、菜单栏托盘、开机自启 |

下载入口同一个：[**qt-pc 的 CNB Release 页**](https://cnb.cool/canace/qt-pc/-/releases)。

::: warning 首次打开要绕过「无法验证开发者」
安装包**未签名、未公证**，直接双击会被系统拦下。两种办法任选：

- 右键（或 `Control` + 单击）应用 →「打开」→ 再点一次「打开」；
- 或终端执行一次，之后正常双击即可：

```bash
xattr -dr com.apple.quarantine /Applications/QuietMusic.app
```
:::

---

## Linux

提供 `.deb`（Debian / Ubuntu 系）与 `.AppImage`（通用免安装）两种，都是 x86_64：

| 形态 | Release 里的文件 | 装法 |
|---|---|---|
| **deb** | `QuietMusic_3.0.9_amd64.deb` | `sudo apt install ./QuietMusic_3.0.9_amd64.deb`（或双击交给软件中心） |
| **AppImage** | `QuietMusic_3.0.9_amd64.AppImage` | `chmod +x` 后直接运行，不写系统目录 |

```bash
chmod +x QuietMusic_3.0.9_amd64.AppImage
./QuietMusic_3.0.9_amd64.AppImage
```

下载入口同一个：[**qt-pc 的 CNB Release 页**](https://cnb.cool/canace/qt-pc/-/releases)。

**运行依赖**（deb 会自动带上，AppImage 依赖系统已有库）：

- `webkit2gtk-4.1` —— **Ubuntu 22.04 起**才有（4.0 随 21.04 退役），更老的发行版跑不起来
- `libayatana-appindicator` —— 托盘菜单

**已知限制**：

- **无应用内更新**：新版本手动下载覆盖安装
- **托盘**需要桌面环境支持 AppIndicator / StatusNotifier；GNOME 默认不显示，装扩展后正常
- **Wayland** 下桌面歌词的置顶与点击穿透受限（缺 layer-shell 支持），全局快捷键不可用；
  切到 X11 会话即恢复正常
- 系统媒体控制走 **MPRIS**，播放器会出现在桌面媒体控件与锁屏上

---

## 安装音源包

这是**让在线功能生效**的关键一步。没装的话本地播放照常，但在线搜索与播放不出现。

三种安装方式：**检查更新（官方包，推荐）**、**粘贴 https 直链**、**选择本地文件**。
完整说明、兼容 LX 音源脚本的细节、多包切换与默认音源设置，都在
[**如何设置音源**](/source-setup) 这一页。
**官方音源包的最新直链**同样在那个页面维护（每次发布新包就更新一次）。

### 包名说明

| 包 | id | 作用 | 版本号规则 |
|---|---|---|---|
| 官方数据包 | `meta-official` | 搜索 / 歌单 / 歌词 / 封面等**元数据**入口 | `YYYYMMDD` + 2 位序号 |
| 官方播放包 | `play-official` | 在线**取链**（播放地址解析），风险较高 | 同上，且不得低于后端已发布的最大值 |

`play-official` 与 `meta-official` 是官方保留 id，**只有带官方 ed25519 签名的包
才能用这两个 id 安装**。第三方包请用自己的 id（`^[a-z0-9-]{2,32}$`）。

::: details 签名是怎么做的
构建期对「含身份头的全文」做 ed25519 签名，产物尾部追加签名块；
两个客户端宿主内置公钥、对官方 id **硬校验**——改一个字节就装不上。

公钥是公开信息（随宿主源码分发）：

```
mOti+JoaX2Tn6VaP91E+TaYrth4oGaUqASv9Ot4NDcE=
```

私钥只在发布机上、绝不入仓库。他人 clone 后自行构建若没有私钥，
产物的官方 id 会被宿主拒绝安装——这是预期行为。
:::

---

## 卸载音源包

在音源包管理页删除即可。

**卸载后在线能力消失，其余一切照常**——播放、歌词、下载、收藏全部继续工作。

---

## 验证安装是否成功

装完播放包后客户端会做一次**冒烟自检**：拿几首真实歌曲调用取链 + Range 预检。

- 通过 → 立即生效
- 不通过 → **回滚**（更新场景回滚旧版；首次安装保留文件并标注「上次失败」）

**手动验证**：随便搜一首歌 → 播放 → 能出声就说明整条链路通了。

---

## 遇到问题

先看 [问题答疑](/faq)。常见的三类：

| 现象 | 先试什么 |
|---|---|
| 首页提示「未安装播放音源包」 | 音源包管理页 → 检查更新 |
| 搜索能用但播放失败 | 检查播放包是否为最新版；换一首 / 换音源 |
| 安装包被拒绝 | 官方 id 需要官方签名；第三方包请用自己的 id |

若仍无法解决，请通过应用内「意见反馈」或[反馈与贡献](/feedback)里的渠道提交——
提交时**设备型号、系统版本与应用版本号**会一并上传，便于定位
（详见[隐私政策](/privacy)）。
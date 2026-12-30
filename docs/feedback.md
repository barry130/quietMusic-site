# 反馈与贡献

轻听是开源项目，**代码托管在 CNB**（[cnb.cool/canace](https://cnb.cool/canace)），
Issue 与 Pull Request 都在这里提。同一份代码在 **GitHub** 上有镜像
（[github.com/barry130](https://github.com/barry130)），CNB 为主。

::: tip 最快的通道
只是遇到问题、想吐槽或者提建议？用**应用内的「意见反馈」**就够了——
它会自动带上设备型号、系统版本与应用版本号，定位问题最省事。
要讨论代码、提交改动，再走下面的 Issue / PR 通道。
:::

---

## 仓库入口

| 仓库 | CNB（主） | GitHub（镜像） |
|---|---|---|
| **qt-uniappx**（Android / 鸿蒙 NEXT 客户端，iOS 可编译未发布） | [cnb.cool/canace/qt-uniappx](https://cnb.cool/canace/qt-uniappx) | [github.com/barry130/qt-uniappx](https://github.com/barry130/qt-uniappx) |
| **qt-pc**（Windows / macOS / Linux 桌面端） | [cnb.cool/canace/qt-pc](https://cnb.cool/canace/qt-pc) | [github.com/barry130/qt-pc](https://github.com/barry130/qt-pc) |
| **qt-sources-sdk**（平台插件公开面：契约 / 宿主 API / 指南 / 示例） | [cnb.cool/canace/qt-sources-sdk](https://cnb.cool/canace/qt-sources-sdk) | [github.com/barry130/qt-sources-sdk](https://github.com/barry130/qt-sources-sdk) |
| **quietMusic-site**（本站） | [cnb.cool/canace/quietMusic-site](https://cnb.cool/canace/quietMusic-site) | [github.com/barry130/quietMusic-site](https://github.com/barry130/quietMusic-site) |

---

## 问题反馈（Issues）

**提 Issue 之前**，先看一眼[问题答疑](/faq)——九成的疑问在那里已经有答案
（换源、失效、音质、歌词、桌面歌词、权限、账号同步都覆盖了）。

| 仓库 | Issues |
|---|---|
| **qt-uniappx** | [CNB](https://cnb.cool/canace/qt-uniappx/-/issues) · [GitHub](https://github.com/barry130/qt-uniappx/issues) |
| **qt-pc** | [CNB](https://cnb.cool/canace/qt-pc/-/issues) · [GitHub](https://github.com/barry130/qt-pc/issues) |
| **qt-sources-sdk** | [CNB](https://cnb.cool/canace/qt-sources-sdk/-/issues) · [GitHub](https://github.com/barry130/qt-sources-sdk/issues) |
| **quietMusic-site** | [CNB](https://cnb.cool/canace/quietMusic-site/-/issues) · [GitHub](https://github.com/barry130/quietMusic-site/issues) |

不知道该提到哪个仓库？**移动端（Android / 鸿蒙）的问题 → qt-uniappx，
桌面端（Windows / macOS / Linux）的问题 → qt-pc**，不确定就随便挑一个，我们会移动它。

### 怎么写一个好 Issue

一个能快速定位的问题报告，通常只需要四行：

```text
平台与安装方式   Android 14 / APK 直装（或 Windows 11 / NSIS、macOS 14 / dmg、
                Ubuntu 24.04 / deb、HarmonyOS 6.0 / .app）
复现步骤         打开首页 → 搜索「晴天」→ 点第一首 → 一直转圈
预期与实际       预期能播放，实际停在缓冲，换第二首正常
提示原文         照抄界面上出现的报错文字（错误信息里常带关键线索）
```

补充这些会更快：

- **插件标识、版本**（插件中心可查）、**应用版本**（关于页）、系统、用途和尝试过的线路
- 具体**歌曲名 + 音源**（例如「《晴天》 / 网易云」）
- **偶发还是必现**；换源 / 换歌之后是否还复现
- 在线取链类问题，说明当时的**网络环境**（移动网络 / 家庭宽带 / 是否开了代理）

::: warning 请勿在 Issue 里粘贴敏感信息
请注明导入方式和失败阶段，例如读取订阅、预览、解锁或播放。请勿贴出账号凭据、验证码、解锁码、完整插件文件、私人订阅地址或自定义请求参数。
:::

---

## 代码贡献（Pull Requests）

欢迎提交改进。三个仓库都接受 PR：

| 仓库 | Pull requests |
|---|---|
| **qt-uniappx** | [CNB](https://cnb.cool/canace/qt-uniappx/-/pulls) · [GitHub](https://github.com/barry130/qt-uniappx/pulls) |
| **qt-pc** | [CNB](https://cnb.cool/canace/qt-pc/-/pulls) · [GitHub](https://github.com/barry130/qt-pc/pulls) |
| **qt-sources-sdk** | [CNB](https://cnb.cool/canace/qt-sources-sdk/-/pulls) · [GitHub](https://github.com/barry130/qt-sources-sdk/pulls) |
| **quietMusic-site** | [CNB](https://cnb.cool/canace/quietMusic-site/-/pulls) · [GitHub](https://github.com/barry130/quietMusic-site/pulls) |

::: warning PR 请往 CNB 提
两个远端的代码一致，但**只有 CNB 上的 PR 会被处理**——GitHub 那份是镜像，
在那边提的 PR 我们看不到。（GitHub 页面上的 Pull requests / Issues 只是方便浏览，
真正要提交请走 CNB。）
:::

### 动手之前

1. **先开一个 Issue 说清楚你要做什么**——尤其是较大的改动。
   避免你写完了才发现方向不合，或者已经有人在做同一件事。
2. **读对应仓库的说明与文档**：移动端 → [qt-uniappx（Android）](/dev/mobile)，
   桌面端 → [qt-pc（Windows）](/dev/pc)，平台插件 → [平台插件作者指南](/dev/pack-authoring)，
   开发总览 → [开发指南](/dev/)。
3. **保持改动聚焦**：一个 PR 解决一件事。顺手的大重构请单独提。

### 几条硬性约定

这些不是风格偏好，是仓库的构建门槛，**提交前请务必满足**：

- **不要手写派生文件**。桌面端的版本号 / 产品名 / 应用 ID 只在唯一配置源里改，
  其余文件由同步脚本生成；手改会被校验拦下
- **移动端改完 `.uvue` / UTS 后跑一次静态检查**，并确认图标定义与引用一一对应
- 平台插件 API、宿主和目录协议需要在 SDK、桌面端与移动端共同核对，测试中使用合成数据。
- 调整安装、版本回退或权限时，补充文件校验、用户确认和状态恢复的回归用例。

### PR 描述里写清楚

- 解决了什么问题（关联的 Issue 编号）
- 怎么验证的（跑了什么命令 / 在什么设备上试过）
- 对平台契约、验签、账号授权、数据来源和跨平台换源的影响

---

## 文档与站点

本站源码在 [quietMusic-site](https://cnb.cool/canace/quietMusic-site)
（GitHub 镜像：[barry130/quietMusic-site](https://github.com/barry130/quietMusic-site)）。
发现错别字、过时描述、不准确的说明，直接提 Issue 或者改一版 PR 都很欢迎——
每页右上角有「在 CNB 上编辑此页」。

---

## 行为准则

参与讨论与贡献时，请保持基本的技术礼貌：

- 对事不对人。指出问题可以尖锐，但不必刻薄
- 提供信息而不是情绪。「不能用」很难定位，「复现步骤 + 提示原文」可以
- 尊重音乐版权。**请勿在仓库、Issue 或 PR 里请求或分享任何受版权保护的内容**——
  这类内容会被直接删除

---

## 相关

- [问题答疑](/faq) —— 提 Issue 前先看这里
- [如何设置音源](/source-setup) —— 安装插件、换源、音质设置
- [开发指南](/dev/) —— 环境准备与仓库边界
- [用户协议](/agreement) · [隐私政策](/privacy)

# 平台插件作者指南 · API 2

已有匿名 HTTPS 接口时，可以用 JSON 描述一个独立平台。使用稳定的 `platform` 关联曲目，使用 `id` 标识插件。需要脚本逻辑或想扩展现有平台时，请看 [LX、MusicFree 与订阅](/dev/lx-pack)。

从 [SDK 仓库](https://cnb.cool/canace/qt-sources-sdk) 复制 `examples/radio.qtplugin`，替换示例域名、接口及字段路径。

## 声明式 HTTP 示例

下面的服务域名仅作演示。保存为 `radio.qtplugin` 或 `radio.json`，用自己的服务地址和字段替换。

<!-- sdk-example: radio.qtplugin -->
```json
{
  "apiVersion": 2,
  "id": "demo.radio",
  "platform": "radio",
  "format": "http",
  "name": "示例电台",
  "short": "示例",
  "author": "示例作者",
  "color": "#557da6",
  "versionCode": 1,
  "versionName": "1.0.0",
  "systems": [
    1101,
    1102,
    1103,
    1104,
    1105,
    1106
  ],
  "permissions": [
    "network"
  ],
  "domains": [
    "music.example.org"
  ],
  "data": {
    "search": {
      "url": "https://music.example.org/search?q={keyword}&page={page}&size={size}",
      "path": "results",
      "fields": {
        "id": "key",
        "name": "title",
        "singer": "artist",
        "interval": "seconds",
        "picUrl": "cover"
      }
    },
    "lyric": {
      "url": "https://music.example.org/lyric/{id}",
      "path": "data"
    },
    "cover": {
      "url": "https://music.example.org/art/{id}",
      "path": "url"
    }
  },
  "lines": [
    {
      "id": "main",
      "name": "主线路",
      "qualities": [
        "128",
        "320",
        "flac"
      ],
      "request": {
        "method": "POST",
        "url": "https://music.example.org/play",
        "body": {
          "song": "{id}",
          "level": "{quality}"
        },
        "qualityMap": {
          "128": "low",
          "320": "high",
          "flac": "lossless"
        },
        "path": "data.url"
      }
    }
  ]
}
```

系统编号为 Android 1101、iOS 1102、Windows 1103、Linux 1104、macOS 1105、鸿蒙 1106。仅列出已经验证支持的系统。

## 安装与更新

- HTTP 描述文件上限 64 KiB。插件中心支持从本地文件或 HTTPS 地址预览。更新需要保持插件与平台标识，递增正整数 `versionCode`。用户看到 `versionName` 和 `notes`。
- `systems` 列出支持的宿主平台号。使用 `format: "http"`，权限清单仅含 `network`，
  并在 `domains` 中列出全部请求域名。地址使用 HTTPS 默认端口，域名不能包含占位符。
- 官方平台标识、`quietmusic.*`、本地音乐 `local` 为保留值。官方可执行插件由专用构建流程签名，客户端每次载入都校验。第三方插件仅使用匿名网络权限。
- 可用 `{ "schema": 4, "hostApiVersion": 2, "plugins": [...] }` 提供目录；每一项列出清单、绝对下载地址 `url`、字节数 `size` 和小写十六进制 `sha256`。安装时以实际文件为准。

## 数据和播放线路

`data.search` 的 `path` 指到结果数组，`fields` 把 id、name、singer、album、picUrl、interval（秒）、musicId、version、isrc 映射到各行字段。至少提供 id 和 name。歌词 `lyric` 可返回一个字符串或包含 lyric、translation、wordByWord、romanization 的对象。封面 `cover` 返回 URL 或含 url 的对象。只提供部分数据能力的插件可以设置空线路列表。

`lines` 中的线路标识在当前插件内唯一，`qualities` 为支持的档名。常见值为 128、320、flac、flac24bit。可设 `download: false` 或 `borrow: false`。线路的 `request.path` 指向音频 URL。GET 地址占位符自动做百分号编码。POST 使用 JSON 对象 `body`，字段值按原文展开再统一编码。响应路径用点分隔，数组下标用数字。接口禁止自动重定向，且无法读取用户凭据、文件和任意 JavaScript。

允许的变量为 id、musicId、name、singer、album、interval、isrc、version、quality、platform、keyword、page、size。仅引用功能需要的字段。可选 `qualityMap` 在发出请求前映射音质名称。

## 校验与加密发布

进入 SDK 目录后先执行 `npm ci`。以下命令可直接验证仓库里的四份示例。校验订阅时只在本机检查条目和地址格式，实际文件、版本和摘要由客户端在选中条目后核对。

```sh
npm run check
node scripts/plugin-check.mjs examples/radio.qtplugin
node scripts/plugin-check.mjs examples/lx-radio.js
node scripts/plugin-check.mjs examples/musicfree-radio.js
node scripts/plugin-check.mjs examples/musicfree-subscription.json
```

需要加密交付时，选择单个 HTTP、LX 或 MusicFree 文件。将下例中的路径替换成自己的文件，输出文件名须与已有文件不同。

```sh
node scripts/plugin-encrypt.mjs examples/musicfree-radio.js release.qtplugin unlock.txt
node scripts/plugin-check.mjs release.qtplugin --key-file unlock.txt
```

工具会先读取并校验插件，用 AES-256-GCM 和随机密钥生成密文。完整脚本和加密交付文件均须在 4 MiB 以内。只发布 `release.qtplugin`，通过独立渠道交付 `unlock.txt` 中的 `qt1_` 解锁码。保留订阅 JSON 为明文。重启或锁定后需要重新解锁。加密文件沿用原插件的权限。拥有解锁码且控制运行设备的人仍可能读取明文。

### 校验官方密文

新版轻听从官方目录安装受支持的加密插件时，由客户端自动获取单文件授权，校验内层签名后加载。直接导入的文件和第三方插件保留手动解锁流程。第三方作者可使用上文的加密工具独立分发。

发行人员拿到官方加密文件和配套的 `plugins.json` 后，可在 SDK 目录中离线检查。第一条命令校验公开记录的签名、授权信封字段与密文摘要。持有单文件维护码时，第二条可在内存中复验内层脚本签名与清单。请按实际文件位置调整路径。

```sh
node scripts/plugin-check.mjs quietmusic.wyy.qtplugin --catalog plugins.json
node scripts/plugin-check.mjs quietmusic.wyy.qtplugin --key-file ../keys/wyy.unlock
```

官方签名由发行方生成。第三方加密插件沿用原来的权限与运行环境。

## 调试与迁移

用合成歌曲验证搜索、URL 编码、歌词与封面，再测试线路降档、跨平台匹配、停用和卸载。测试 URL 应返回真正的音频并正确回应 Range。示例域名用于演示字段映射，需替换为作者有权使用的服务。旧版双包请按平台拆分。兼容脚本可直接预览原始 `.js`，详见[脚本迁移](/dev/lx-pack#旧脚本迁移)。

安装与使用请查看[插件中心教程](/source-setup)。

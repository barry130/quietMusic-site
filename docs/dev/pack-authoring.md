# 平台插件作者指南 · API 2

每个插件代表一个独立平台，使用长期稳定的 `platform` 标识曲目，`id` 标识发布者和插件。
请从 [SDK 仓库](https://cnb.cool/canace/qt-sources-sdk) 的 `examples/radio.qtplugin` 复制一份 UTF-8 JSON 模板，替换示例域名、
接口及字段路径，再在 SDK 仓库执行 `node scripts/plugin-check.mjs 文件.qtplugin`。

## 示例文件

下面的服务域名仅作演示。保存为 `radio.qtplugin` 或 `radio.json`，用自己的服务地址和字段替换。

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

- 文件上限 64 KiB。插件中心支持从本地文件或 HTTPS 地址预览。更新需要保持插件与平台标识，递增正整数 `versionCode`。用户看到 `versionName` 和 `notes`。
- `systems` 列出支持的宿主平台号。使用 `format: "http"`，权限清单仅含 `network`，
  并在 `domains` 中列出全部请求域名。地址使用 HTTPS 默认端口，域名不能包含占位符。
- 官方平台标识、`quietmusic.*`、本地音乐 `local` 为保留值。官方可执行插件由专用构建流程签名，客户端每次载入都校验。第三方作者使用声明式接口。
- 可用 `{ "schema": 4, "hostApiVersion": 2, "plugins": [...] }` 提供目录；每一项列出清单、绝对下载地址 `url`、字节数 `size` 和小写十六进制 `sha256`。安装时以实际文件为准。

## 数据和播放线路

`data.search` 的 `path` 指到结果数组，`fields` 把 id、name、singer、album、picUrl、interval（秒）、musicId、version、isrc 映射到各行字段。至少提供 id 和 name。歌词 `lyric` 可返回一个字符串或包含 lyric、translation、wordByWord、romanization 的对象。封面 `cover` 返回 URL 或含 url 的对象。只提供部分数据能力的插件可以设置空线路列表。

`lines` 中的线路标识在当前插件内唯一，`qualities` 为支持的档名。常见值为 128、320、flac、flac24bit。可设 `download: false` 或 `borrow: false`。线路的 `request.path` 指向音频 URL。GET 地址占位符自动做百分号编码。POST 使用 JSON 对象 `body`，字段值按原文展开再统一编码。响应路径用点分隔，数组下标用数字。接口禁止自动重定向，且无法读取用户凭据、文件和任意 JavaScript。

允许的变量为 id、musicId、name、singer、album、interval、isrc、version、quality、platform、keyword、page、size。仅引用功能需要的字段。可选 `qualityMap` 在发出请求前映射音质名称。

## 调试与迁移

用合成歌曲验证搜索、URL 编码、歌词与封面，再测试线路降档、跨平台匹配、停用和卸载。测试 URL 应返回真正的音频并正确回应 Range。示例域名用于演示字段映射，需替换为作者有权使用的服务。旧双包和 LX 脚本需提取可声明的数据接口和播放线路，旧脚本无法作为新版插件安装。

安装与使用请查看[插件中心教程](/source-setup)。

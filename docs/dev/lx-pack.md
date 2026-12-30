# LX 与 MusicFree 插件

已有第三方脚本时，先在「设置 → 插件中心」预览原始 `.js` 文件。LX 为已安装的平台补充播放线路，MusicFree 可以单独提供搜索和播放。使用旧版官方音源的听众可直接[覆盖安装并继续迁移](/source-setup)。

## LX 接入已有平台

安装并启用目标平台，再安装 LX 脚本。在目标平台的「播放线路」里找到名称以「LX ·」开头的线路，调整播放、下载、预载顺序与借用权限。脚本本身不会在搜索平台列表中重复出现。

在脚本头部填写名称、作者和版本。宿主读取初始化事件中各平台的 `actions`、`qualitys` 或 `qualities`，将支持 `musicUrl` 的线路加入对应平台。

| LX 标识 | 轻听平台 |
|---|---|
| `wy` | 网易云音乐 `wyy` |
| `tx` | QQ 音乐 `qq` |
| `kw` | 酷我音乐 `kw` |
| `kg` | 酷狗音乐 `kg` |
| `mg` | 咪咕音乐 `migu` |

下面的 `lx-radio.js` 演示为网易云增加一条线路。请将示例域名换成有权使用的服务，按服务约定处理曲目标识。

<!-- sdk-example: lx-radio.js -->
```js
/**
 * @name 示例播放线路
 * @author 示例作者
 * @version 1.0.0
 */
const { on, send, EVENT_NAMES } = globalThis.lx;

on(EVENT_NAMES.request, async ({ action, source, info }) => {
  if (action !== "musicUrl" || source !== "wy") throw new Error("不支持的请求");
  const id = encodeURIComponent(info.musicInfo.songmid);
  return "https://music.example.org/media/" + id + "?quality=" + encodeURIComponent(info.type);
});

send(EVENT_NAMES.inited, {
  status: true,
  sources: { wy: { actions: ["musicUrl"], qualitys: ["128k", "320k"] } },
});
```

## MusicFree 注册独立平台

用 `module.exports` 导出平台名、作者、版本和所需接口。下例 `musicfree-radio.js` 假设搜索服务返回 `results` 和 `hasMore`。插件按需请求数据，预览时可离线读取接口。

<!-- sdk-example: musicfree-radio.js -->
```js
// MusicFree 以 CommonJS 导出平台。仅在用户发起搜索时请求服务。
const axios = require("axios").default;

module.exports = {
  platform: "示例电台",
  author: "示例作者",
  version: "1.0.0",
  supportedSearchType: ["music"],
  qualities: ["low", "standard"],
  async search(query, page, type) {
    if (type !== "music") return { isEnd: true, data: [] };
    const { data } = await axios.get("https://music.example.org/search", { params: { q: query, page } });
    return {
      isEnd: !data.hasMore,
      data: data.results.map(row => ({
        id: String(row.key), title: row.title, artist: row.artist,
        duration: row.seconds, artwork: row.cover,
      })),
    };
  },
  async getMediaSource(song, quality) {
    const id = encodeURIComponent(song.id);
    return { url: "https://music.example.org/media/" + id + "?quality=" + encodeURIComponent(quality) };
  },
};
```

- 歌词使用 `getLyric`。榜单同时提供 `getTopLists`、`getTopListDetail`。
- 歌单详情支持 `getPlaylistInfo` 或 `getMusicSheetInfo`，配合歌单搜索或推荐接口使用。
- 运行环境提供部分兼容模块。脚本在 QuickJS 中隔离执行，宿主仅转发匿名网络请求。依赖完整 Node.js 环境、设备接口或平台登录凭据的脚本需要适配。

## 音质映射

| 轻听 | LX | MusicFree |
|---|---|---|
| `128` | `128k` | `low` |
| `320` | `320k` | `standard` |
| `flac` | `flac` | `high` |
| `flac24bit` | `flac24bit` | `super` |

请只声明服务能够返回的档位。登录线路沿用官方平台自己的音质名称。

## 发布 MusicFree 订阅

将一个或多个 MusicFree 插件的 HTTPS 直链写入 `musicfree-subscription.json`。用户粘贴订阅链接或打开本地 JSON 即可逐个预览并确认安装。

<!-- sdk-example: musicfree-subscription.json -->
```json
{
  "plugins": [
    {
      "name": "示例电台",
      "url": "https://music.example.org/plugins/musicfree-radio.js",
      "version": "1.0.0"
    }
  ]
}
```

- `plugins` 含 1 至 128 项。每项需要 `name` 和 `url`，分别最多 120 个字符和 4096 字节。使用公网 HTTPS 默认端口，省略地址中的用户信息和片段。重复地址只展示首项。
- `version` 为可选字符串，最长 64 个字符，需与脚本版本名一致。可选 `sha256` 是实际下载文件的 64 位十六进制 SHA-256。若交付加密插件，请用加密后的文件计算摘要。
- 根对象使用 `plugins`，请省略 `schema`、`hostApiVersion`、`apiVersion` 和 `format`。条目直接指向单个 MusicFree 脚本或其加密文件。嵌套订阅、LX 线路和平台介绍页无法通过预览。
- 安装后的插件标识来自脚本类型、名称和作者。更新时保持这些信息稳定，递增版本号，例如从 `1.0.0` 更新为 `1.0.1`。只改订阅中的名称不会改变脚本身份。

## 旧脚本迁移

从旧版播放包迁移时，请找回原始 LX 或 MusicFree 脚本。旧版整包和已打包的脚本不能直接导入。只需一个匿名 HTTPS 接口时，可在目标平台点「添加 HTTP 线路」。要提供搜索、歌词和封面，还可以使用[声明式 HTTP 插件](/dev/pack-authoring)。

[校验与加密发布](/dev/pack-authoring#校验与加密发布) · [安装与换源](/source-setup)

// Check the examples the reader can actually copy. Site-only builds do not
// require a checkout of the SDK or the private platform implementation.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sdk = process.env.QT_SDK_DIR || resolve(root, "../qt-sources-sdk");
const compareSdk = Boolean(process.env.QT_SDK_DIR) || existsSync(join(sdk, "package.json"));
const read = path => readFileSync(path, "utf8").replaceAll("\r\n", "\n").trimEnd();
const files = new Map();
const block = /<!-- sdk-example: ([\w.-]+) -->\n```(?:json|js)\n([\s\S]*?)\n```/g;

for (const page of ["pack-authoring", "lx-pack"]) {
  const markdown = read(join(root, "docs/dev", page + ".md"));
  for (const [, name, code] of markdown.matchAll(block)) {
    assert.ok(!files.has(name), "示例重复：" + name);
    files.set(name, code);
  }
}
assert.deepEqual([...files.keys()].sort(), [
  "lx-radio.js", "musicfree-radio.js", "musicfree-subscription.json", "radio.qtplugin",
]);

const http = JSON.parse(files.get("radio.qtplugin"));
assert.equal(http.apiVersion, 2);
assert.equal(http.format, "http");
assert.deepEqual(http.permissions, ["network"]);
const subscription = JSON.parse(files.get("musicfree-subscription.json"));
assert.equal(subscription.plugins.length, 1);
const url = new URL(subscription.plugins[0].url);
assert.equal(url.protocol, "https:");
assert.ok(url.pathname.endsWith("/musicfree-radio.js"));

if (compareSdk) {
  for (const [name, code] of files) {
    assert.equal(code, read(join(sdk, "examples", name)), "站点示例与 SDK 不一致：" + name);
  }
}
console.log("已检查", files.size, "个插件示例。", compareSdk ? "与 SDK 一致。" : "当前仅检查站点。");

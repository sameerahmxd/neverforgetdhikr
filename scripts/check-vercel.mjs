// Run against the emitted Build Output API files. No Vercel login or network needed.
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const output = resolve(".vercel/output");
const read = (name) => readFileSync(resolve(output, name), "utf8");
const config = JSON.parse(read("config.json"));
assert.equal(config.version, 3);
const functions = readdirSync(resolve(output, "functions")).filter((name) =>
  name.endsWith(".func"),
);
assert.deepEqual(functions, ["__server.func"]);
const server = "functions/__server.func/";
const spec = JSON.parse(read(server + ".vc-config.json"));
assert.equal(spec.runtime, "nodejs24.x");
const { default: handler } = await import(pathToFileURL(resolve(output, server, spec.handler)));
const rules = config.routes;
const fsIndex = rules.findIndex((rule) => rule.handle === "filesystem");
assert.ok(fsIndex > 0 && rules.slice(fsIndex + 1).some((rule) => rule.dest === "/__server"));
function headers(path) {
  const result = new Headers();
  for (const rule of rules.slice(0, fsIndex)) {
    if (!rule.src || !new RegExp("^" + rule.src + "$").test(path)) continue;
    for (const [key, value] of Object.entries(rule.headers ?? {})) result.set(key, value);
  }
  return result;
}
assert.match(headers("/assets/app.js").get("cache-control"), /immutable/);
for (const path of ["/sw.js", "/manifest.json"]) {
  assert.match(headers(path).get("cache-control"), /must-revalidate/);
  assert.equal(headers(path).get("x-content-type-options"), "nosniff");
}
const manifest = JSON.parse(read("static/manifest.json"));
assert.equal(manifest.start_url, "/");
assert.equal(manifest.display, "standalone");
for (const size of [192, 512]) {
  const icon = manifest.icons.find((i) => i.sizes === size + "x" + size && i.type === "image/png");
  const png = readFileSync(resolve(output, "static" + icon.src));
  assert.equal(png.subarray(1, 4).toString(), "PNG");
  assert.equal(png.readUInt32BE(16), size);
  assert.equal(png.readUInt32BE(20), size);
}

const worker = read("static/sw.js");
assert.match(headers("/auth/callback").get("cache-control"), /no-store/);
assert.equal(headers("/auth/callback").get("referrer-policy"), "no-referrer");
assert.ok(!worker.includes('url:"/auth/callback"'));
const callback = await handler.fetch(
  new Request("https://example.test/auth/callback", { headers: { Accept: "text/html" } }),
);
assert.equal(callback.status, 200);
assert.match(await callback.text(), /Finishing sign-in/);
console.log("Verified uncached login callback");
const mask = manifest.icons.find((icon) => icon.purpose === "maskable");
assert.equal(mask?.sizes, "512x512");
const icons = [
  ...manifest.icons.map((icon) => icon.src),
  "/favicon.ico",
  ...[16, 32, 48, 180].map((size) => "/tasbih-" + size + ".png"),
];
for (const path of icons) {
  const bytes = readFileSync(resolve(output, "static" + path));
  assert.ok(worker.includes(path.slice(1)), "Missing offline icon " + path);
  assert.match(headers(path).get("cache-control"), /must-revalidate/);
  if (path.endsWith(".png")) {
    const size = Number(path.match(/-(\d+)[.]png$/)[1]);
    assert.equal(bytes.readUInt32BE(16), size);
    assert.equal(bytes.readUInt32BE(20), size);
    if (path === mask.src) assert.equal(bytes[25], 2, "Use opaque RGB for the maskable tile");
  }
}
const ico = readFileSync(resolve(output, "static/favicon.ico"));
assert.equal(ico.readUInt16LE(2), 1);
assert.equal(ico.readUInt16LE(4), 3);
assert.deepEqual([ico[6], ico[22], ico[38]], [16, 32, 48]);
const banner = readFileSync(resolve(output, "static/social-preview.png"));
assert.equal(banner.readUInt32BE(16), 1280);
assert.equal(banner.readUInt32BE(20), 640);
assert.ok(!worker.includes("social-preview.png"));
const nonces = new Set();
let home;
for (const path of [
  "/",
  "/library",
  "/duas",
  "/names",
  "/settings",
  "/stats",
  "/privacy",
  "/terms",
  "/about",
  "/credits",
  "/contact",
  "/delete-account",
  "/sources",
  "/disclaimer",
]) {
  assert.ok(worker.includes('url:"' + path + '"'), "Missing offline route " + path);
  assert.equal(headers(path).get("x-frame-options"), "DENY");
  const response = await handler.fetch(
    new Request("https://example.test" + path, { headers: { Accept: "text/html" } }),
  );
  assert.equal(response.status, 200, path);
  const html = await response.text();
  if (path === "/") {
    home = html;
    for (const file of [
      "favicon.ico",
      "tasbih-16.png",
      "tasbih-32.png",
      "tasbih-48.png",
      "tasbih-180.png",
      "tasbih.svg",
      "social-preview.png",
    ])
      assert.ok(html.includes(file), "Missing head asset " + file);
  }
  if (path === "/settings" && html.includes("Continue with Google")) {
    for (const label of ["Continue with Google", "Continue with email", "Continue as guest"]) {
      assert.ok(home.includes(label), "Missing welcome option " + label);
    }
    assert.ok(!home.includes('class="counter"'), "Counter should wait for a choice");
  }
  if (
    home.includes("Continue with Google") &&
    ["/library", "/names", "/duas", "/settings", "/stats"].includes(path)
  ) {
    assert.ok(html.includes("Continue as guest"), "Missing entry gate on " + path);
    assert.ok(!html.includes('class="dock"'), "App navigation exposed on " + path);
  }
  assert.match(html, /<main\b/);
  assert.match(html, /<h1\b/);
  const policy = response.headers.get("content-security-policy");
  const nonce = policy?.match(/'nonce-([^']+)'/)?.[1];
  assert.ok(nonce && !nonces.has(nonce), "Expected fresh CSP nonce on " + path);
  nonces.add(nonce);
  for (const [tag] of html.matchAll(/<script\b[^>]*>/g)) assert.ok(tag.includes(nonce), tag);
  for (const [, asset] of html.matchAll(/(?:href|src)="(\/assets\/[^"?]+)/g)) {
    assert.ok(existsSync(resolve(output, "static" + asset)), asset);
    assert.ok(worker.includes(asset.slice(1)), asset);
  }
  console.log("Verified SSR, CSP and offline assets", path);
}

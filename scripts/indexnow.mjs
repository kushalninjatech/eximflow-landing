#!/usr/bin/env node
/**
 * Tells Bing (and other IndexNow engines: Yandex, Seznam, Naver) that pages changed, so they recrawl
 * within minutes instead of days. Google does not use IndexNow; it reads the sitemap.
 *
 * Run after each production deploy:  node scripts/indexnow.mjs [https://eximflow.online]
 * Reads every URL from the live sitemap.xml and submits them in one request.
 * The key file public/397c791d24b396c8b62fd47745ac65de.txt must stay deployed at the site root.
 */
const KEY = "397c791d24b396c8b62fd47745ac65de";
const base = (process.argv[2] || process.env.NEXT_PUBLIC_SITE_URL || "https://eximflow.online").replace(/\/$/, "");
const host = new URL(base).host;

const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("indexnow: the sitemap has no URLs");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: KEY, keyLocation: `${base}/${KEY}.txt`, urlList }),
});
// 200 = accepted, 202 = accepted and key validation pending.
console.log(`indexnow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
if (res.status >= 300) process.exit(1);

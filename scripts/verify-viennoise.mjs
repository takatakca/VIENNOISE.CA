// Read-only verification. The CI child gets no environment credentials, DB or payment settings.
import { strict as assert } from "node:assert";
import { spawn, execFileSync } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const live = process.argv[2] === "--live";
const container = process.argv[2] === "--container";
const sha =
  live || container
    ? process.argv[3]
    : execFileSync("git", ["rev-parse", "--verify", "HEAD"], { encoding: "utf8" }).trim();
assert.match(sha ?? "", /^[0-9a-f]{40}$/, "Expected an exact build revision");
const port = container ? "3000" : "38147";
const local = "http://127.0.0.1:" + port;
const origin = "https://viennoise.ca";
const host = "viennoise.ca";
const worker =
  live || container
    ? null
    : spawn(process.execPath, [".output/server/index.mjs"], {
        env: { NODE_ENV: "production", HOST: "127.0.0.1", PORT: port },
        stdio: "inherit",
      });

async function read(path, domain = host) {
  const url = (live ? "https://" + domain : local) + path;
  const response = await fetch(url, {
    headers: live ? {} : { "x-forwarded-host": domain, "x-forwarded-proto": "https" },
    signal: AbortSignal.timeout(15000),
    redirect: "manual",
  });
  assert.equal(response.status, 200, domain + path + " HTTP " + response.status);
  const text = await response.text();
  assert(text.length > 0, path + " is empty");
  return text;
}

try {
  if (!live) {
    for (let i = 0; i < 50; i++) {
      if (worker) assert.equal(worker.exitCode, null, "Nitro stopped during startup");
      try {
        const r = await fetch(local + "/healthz", {
          signal: AbortSignal.timeout(1500),
          redirect: "manual",
        });
        await r.body?.cancel();
        if (r.ok) break;
        await delay(200);
      } catch {
        await delay(200);
      }
    }
  }
  for (const domain of [host, "www." + host]) {
    const health = JSON.parse(await read("/healthz", domain));
    assert.equal(health.service, "viennoise");
    assert.equal(health.status, "ok");
    assert.equal(health.commit, sha, domain + " has the wrong build");
    const [home, menu, order, contact, checkout, sitemap, robots] = await Promise.all(
      ["/", "/menu", "/order", "/contact", "/checkout", "/sitemap.xml", "/robots.txt"].map((path) =>
        read(path, domain),
      ),
    );
    const [appMenu, privacy, deletion, back, offers] = await Promise.all(
      [
        "/api/mobile/v1/catalog",
        "/privacy.html",
        "/data-deletion.html",
        "/app-return.html",
        "/offers",
      ].map((path) => read(path, domain)),
    );
    assert(offers.includes("Too Good To Go") && offers.includes(origin + "/offers"));
    assert(offers.includes("id1060683933") && offers.includes("com.app.tgtg"));
    assert.doesNotMatch(offers, /PPP Pizzeria|pppmtl\.com|Deals on now/i);
    assert(home.includes('href="/offers"') && home.includes('href="/contact#custom-cakes"'));
    assert(
      contact.includes('id="custom-cakes"') &&
        contact.includes("48 heures") &&
        contact.includes("50 %"),
    );
    const catalog = JSON.parse(appMenu);
    assert.deepEqual(
      catalog.brands.map((b) => b.id),
      ["viennoise"],
    );
    assert.deepEqual(
      catalog.locations.map((l) => l.id),
      ["loc-ndg-somerled"],
    );
    assert.deepEqual(
      catalog.kitchens.map((k) => k.id),
      ["ndg", "st-leonard"],
    );
    assert.equal(catalog.items.length, 10);
    assert.equal(catalog.legal.help, origin + "/contact");
    for (const page of [privacy, deletion, back]) {
      assert(page.includes("La Viennoise"));
      assert.doesNotMatch(page, /PPP Pizzeria|pppmtl\.com|Paiement reçu|Nothing was charged/i);
    }
    assert(privacy.includes("/data-deletion.html#fr"));
    assert(deletion.includes("/privacy.html#en"));
    assert(home.includes("/privacy.html#fr"));
    for (const html of [home, menu, order, contact, checkout]) {
      assert.match(html, /<html\b/i);
      assert.doesNotMatch(html, /Notre nouveau site arrive bientôt/i);
    }
    assert(menu.includes(origin + "/menu"), "Menu URL missing");
    for (const name of ["Cheesecake Pistache", "Cheesecake Amaretto"])
      assert(menu.includes(name), name + " missing");
    for (const path of ["/", "/menu", "/order", "/contact", "/offers"])
      assert(sitemap.includes("<loc>" + origin + path + "</loc>"), path + " missing in sitemap");
    assert(
      robots.includes("Sitemap: " + origin + "/sitemap.xml"),
      "robots points to the wrong site",
    );
  }
  const navigation = await fetch(
    (live ? "https://www." + host : local) + "/checkout?payment=cancelled",
    {
      headers: {
        accept: "text/html",
        ...(live ? {} : { "x-forwarded-host": "www." + host, "x-forwarded-proto": "https" }),
      },
      signal: AbortSignal.timeout(15000),
      redirect: "manual",
    },
  );
  await navigation.body?.cancel();
  assert(
    [301, 302, 307, 308].includes(navigation.status),
    "www navigation must use the canonical host",
  );
  assert.equal(navigation.headers.get("location"), origin + "/checkout?payment=cancelled");
  console.log(
    "Viennoise",
    live ? "public" : container ? "isolated image" : "CI loopback",
    sha,
    "verified health and twelve routes on each host",
  );
} finally {
  worker?.kill();
}

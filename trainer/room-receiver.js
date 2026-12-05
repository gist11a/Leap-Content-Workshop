#!/usr/bin/env node
// Room receiver: attendees' Claude sends one small update at every module gate; only this laptop can see them.
// Run:  node trainer/room-receiver.js --code K7Q2            (add --demo to fill it with marked example rows)
// Then open http://localhost:8765 on THIS laptop. Attendees use the "Room line" this prints.
// No installs (Node built-ins only). Nothing goes to the cloud. Stop it with Ctrl+C.
"use strict";
const http = require("http");
const os = require("os");
const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);
const arg = (k, d) => { const i = args.indexOf(k); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const PORT = Number(arg("--port", "8765"));
const CODE = String(arg("--code", Math.random().toString(36).slice(2, 6).toUpperCase())).toUpperCase();
const DEMO = args.includes("--demo");
const LOG = arg("--log", "");                      // optional: a .jsonl file to keep a record on this laptop
const MAX_PEOPLE = 200;

const people = new Map();                          // key: name|brand → {name, brand, current, done:[n], bonus:[], at, seen}

function isLocal(req) {
  const a = (req.socket.remoteAddress || "").replace("::ffff:", "");
  return a === "127.0.0.1" || a === "::1";
}
function clean(s, n) { return String(s == null ? "" : s).replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, n); }
function record(body) {
  const name = clean(body.name, 40) || "Unnamed";
  const brand = clean(body.brand, 60);
  const key = (name + "|" + brand).toLowerCase();
  if (!people.has(key) && people.size >= MAX_PEOPLE) return false;
  const nums = v => (Array.isArray(v) ? v : Object.keys(v || {})).map(Number).filter(x => x >= 1 && x <= 9);
  const cur = Number(body.current);
  people.set(key, {
    name, brand,
    current: cur >= 1 && cur <= 9 ? cur : 1,
    done: [...new Set(nums(body.done))].sort((a, b) => a - b),
    bonus: (Array.isArray(body.bonus) ? body.bonus : []).map(b => clean(b, 20)).slice(0, 5),
    demo: !!body.demo,
    seen: Date.now()
  });
  if (LOG) { try { fs.appendFileSync(LOG, JSON.stringify({ at: new Date().toISOString(), name, brand, current: cur, done: nums(body.done) }) + "\n"); } catch (e) {} }
  return true;
}

if (DEMO) {
  const now = Date.now(), min = 60000;
  [["Aina (EXAMPLE)", "Clean MAX", 2, [1], 3], ["Ben (EXAMPLE)", "Kopi Kita", 2, [1], 1], ["Chen (EXAMPLE)", "Little Loom", 3, [1, 2], 4],
   ["Dewi (EXAMPLE)", "Glow Lab", 1, [], 22], ["Farid (EXAMPLE)", "Rumah Rattan", 2, [1], 9], ["Grace (EXAMPLE)", "Petpal", 2, [1], 2],
   ["Hafiz (EXAMPLE)", "Batik Bloom", 1, [], 31], ["Ivy (EXAMPLE)", "Snack Shack", 3, [1, 2], 1]]
    .forEach(([name, brand, current, done, ago]) => { record({ name, brand, current, done, demo: true }); people.get((name + "|" + brand).toLowerCase()).seen = now - ago * min; });
}

const PAGE = path.join(__dirname, "room-dashboard.html");

const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0];
  if (req.method === "POST" && url === "/report") {
    let size = 0, chunks = [];
    req.on("data", c => { size += c.length; if (size > 4096) { req.destroy(); return; } chunks.push(c); });
    req.on("end", () => {
      let body = {};
      try { body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"); } catch (e) {}
      if (String(body.code || "").toUpperCase() !== CODE) { res.writeHead(403); return res.end(); }
      const ok = record(body);
      res.writeHead(ok ? 204 : 429); res.end();
    });
    return;
  }
  if (req.method === "GET" && url === "/ping") { res.writeHead(200, { "Content-Type": "text/plain" }); return res.end("ok"); }
  // Everything else is the trainer's view: this laptop only.
  if (!isLocal(req)) { res.writeHead(404); return res.end(); }
  if (req.method === "GET" && url === "/data") {
    res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
    return res.end(JSON.stringify({ now: Date.now(), code: CODE, people: [...people.values()] }));
  }
  if (req.method === "GET" && (url === "/" || url === "/index.html")) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
    return res.end(fs.readFileSync(PAGE, "utf8"));
  }
  res.writeHead(404); res.end();
});

server.listen(PORT, "0.0.0.0", () => {
  const ips = Object.values(os.networkInterfaces()).flat().filter(i => i && i.family === "IPv4" && !i.internal).map(i => i.address);
  console.log("\nRoom receiver running. Trainer view (this laptop only): http://localhost:" + PORT);
  console.log("Room code: " + CODE + (DEMO ? "   (demo rows loaded, marked EXAMPLE)" : ""));
  ips.forEach(ip => console.log("Room line to show on the big screen:  room " + ip + ":" + PORT + " " + CODE));
  if (!ips.length) console.log("No Wi-Fi address found: join the room's Wi-Fi first.");
  console.log("Test from an attendee laptop:  curl -m 3 http://" + (ips[0] || "<this-ip>") + ":" + PORT + "/ping   (prints ok)\n");
});

// Optional: refresh the initial HTML after editing portfolio.json. No npm install.
const fs = require("node:fs");
const path = require("node:path");
const {renderHome} = require("./app.js");
const data = JSON.parse(fs.readFileSync(path.join(__dirname,"portfolio.json"),"utf8"));
const escape = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const json = JSON.stringify(data).replace(/</g,"\\u003c");
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><title>${escape(data.name)} — Mechanical Engineering</title><meta name="description" content="${escape(data.intro)}"><link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="style.css"><script src="app.js" defer></script></head><body><div id="app">${renderHome(data)}</div><dialog id="experience-dialog" class="modal detail-modal" aria-labelledby="experience-title"></dialog><script type="application/json" id="portfolio-data">${json}</script></body></html>`;
fs.writeFileSync(path.join(__dirname,"index.html"),html);
console.log("Updated index.html from portfolio.json");

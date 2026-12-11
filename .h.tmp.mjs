import { chromium } from "@playwright/test";
const b = await chromium.launch(); const errs=[];
for (const [n,w,h] of [["desk",1440,900],["mob",390,844]]) {
const p = await b.newPage({viewport:{width:w,height:h}}); p.on("pageerror",e=>errs.push(e.message));
await p.goto("http://localhost:3000/"); await p.waitForTimeout(4500);
const play = await p.$('.play'); await play.scrollIntoViewIfNeeded(); await p.waitForTimeout(800);
await p.click('.play .hud button >> nth=1'); await p.waitForTimeout(4500);
await play.screenshot({path:`${process.argv[2]}/play2-${n}.png`}); await p.close(); }
const ctx=await b.newContext({reducedMotion:"reduce",viewport:{width:1440,height:900}}); const r=await ctx.newPage(); r.on("pageerror",e=>errs.push(e.message));
await r.goto("http://localhost:3000/"); await r.waitForTimeout(2500); await (await r.$('.play')).screenshot({path:`${process.argv[2]}/play-rm.png`});
console.log(errs); await b.close();

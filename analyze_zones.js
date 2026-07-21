const fs = require('fs');
process.chdir('e:/techkeyseller/TechKeySellerWeb');
const pdfjsLib = require('./node_modules/pdfjs-dist/legacy/build/pdf.js');
pdfjsLib.GlobalWorkerOptions.workerSrc = false;

const ZONE_RE = /^[A-Za-z]\d{1,2}$/;

async function analyze(f) {
  const buf = fs.readFileSync(f);
  const doc = await pdfjsLib.getDocument({data: new Uint8Array(buf)}).promise;
  const page = await doc.getPage(1);
  const vp = page.getViewport({scale:1});
  const H = vp.height, W = vp.width;
  const content = await page.getTextContent();
  const items = content.items
    .map(function(i) { return {str: i.str.trim(), x0: i.transform[4], y0: i.transform[5], h: i.height}; })
    .filter(function(i) { return i.str; });
  items.sort(function(a,b) { return a.y0 - b.y0; });

  const nfr = items.find(function(i) { return /not.*resale/i.test(i.str); });
  const zones = items.filter(function(i) { return ZONE_RE.test(i.str.trim()); });

  console.log(f.split('/').pop() + ' (' + Math.round(W) + 'x' + Math.round(H) + ')');
  console.log('  nfr:', nfr ? 'y='+Math.round(nfr.y0)+' x='+Math.round(nfr.x0) : 'NOT FOUND');
  console.log('  zone candidates:', zones.map(function(z) { return z.str+'@y'+Math.round(z.y0)+'h'+Math.round(z.h); }).join(', '));
  console.log('  bottom 8:', items.slice(0,8).map(function(i) { return '['+i.str+']y'+Math.round(i.y0)+'h'+Math.round(i.h); }).join(' '));
  console.log('  28% threshold y <', Math.round(H * 0.28));
  
  // Test what the current code would detect
  const zonesByCurrentCode = items.filter(function(w) {
    return w.y0 < H * 0.28 && w.x0 > W * 0.50 && ZONE_RE.test(w.str.trim());
  });
  console.log('  zones in bottom 28% right 50%:', zonesByCurrentCode.map(function(z) { return z.str+'@y'+Math.round(z.y0); }).join(', ') || 'NONE');
}

async function main() {
  var files = ['D:/Download/sortzone.pdf', 'D:/Download/sortzone (1).pdf', 'D:/Download/sortzone (2).pdf'];
  for (var i = 0; i < files.length; i++) {
    if (fs.existsSync(files[i])) {
      await analyze(files[i]);
    }
  }
}

main().catch(function(e) { console.error(e.message); });

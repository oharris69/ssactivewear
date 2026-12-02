// Drops catalog pageInstances from a template whose generic instances cover every page
// (the catalog cut some product-detail blocks wrongly: #zoom1, #M_M_zRegisterPL, grid header rows).
// usage: node tools/importer/strip-page-instances.js <template>
const fs = require('fs');
const path = require('path');

const p = path.join(__dirname, 'page-templates.json');
const pt = JSON.parse(fs.readFileSync(p, 'utf8'));
const t = pt.templates.find((x) => x.name === process.argv[2]);
let n = 0;
t.blocks.forEach((b) => {
  if (b.pageInstances) {
    n += Object.keys(b.pageInstances).length;
    delete b.pageInstances;
  }
});
fs.writeFileSync(p, JSON.stringify(pt, null, 2));
console.log(JSON.stringify({ template: t.name, removedPageInstanceSets: n }));

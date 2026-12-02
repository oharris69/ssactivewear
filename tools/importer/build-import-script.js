// Builds tools/importer/import-<template>.js from import-script-shape.reference.js
// and page-templates.json.
// usage: node tools/importer/build-import-script.js <template>
const fs = require('fs');
const path = require('path');

const name = process.argv[2];
const dir = __dirname;
const pt = JSON.parse(fs.readFileSync(path.join(dir, 'page-templates.json'), 'utf8'));
const t = pt.templates.find((x) => x.name === name);
if (!t) { console.error(`no template ${name}`); process.exit(1); }
const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const blocks = [...new Set(t.blocks.map((b) => b.name))]
  .filter((b) => fs.existsSync(path.join(dir, 'parsers', `${b}.js`)));
const missing = t.blocks.map((b) => b.name).filter((b) => !blocks.includes(b));
const imports = blocks.map((b) => `import ${camel(b)}Parser from "./parsers/${b}.js";`).join('\n');
const parsers = blocks.map((b) => `  "${b}": ${camel(b)}Parser,`).join('\n');
let shape = fs.readFileSync(path.join(dir, 'import-script-shape.reference.js'), 'utf8');
shape = shape.replace('__IMPORTS__', imports).replace('__TEMPLATE__', JSON.stringify(t, null, 2)).replace('__PARSERS__', parsers);
fs.writeFileSync(path.join(dir, `import-${name}.js`), shape);
console.log(JSON.stringify({ written: `tools/importer/import-${name}.js`, parsers: blocks.length, missing }));

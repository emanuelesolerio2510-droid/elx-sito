import assert from 'node:assert';
import {pruneCss} from './prune-css.mjs';
const out = pruneCss('.xused1{a:1}.xgone1{a:2}.xused1,.xgone1:hover{a:3}.hero .box{a:4}@media (x){.xgone1{a:5}}.a:not(.xgone1){a:6}', 'cls:"xused1 other"');
assert.ok(!/a:2|a:5|:hover/.test(out), out);
assert.ok(/a:1/.test(out) && /a:3/.test(out) && /a:4/.test(out) && /a:6/.test(out), out);
console.log('prune ok');

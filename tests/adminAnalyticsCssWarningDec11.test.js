import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';
const css=readFileSync(new URL('../src/adminStudioWorkspace.css',import.meta.url),'utf8');
test('analytics warning badges use exact class tokens without malformed slash escapes',()=>{
 const root=postcss.parse(css);
 for(const [color,background] of [['amber','#fff0cf'],['rose','#fce5e8']]){
  const suffix='.admin-analytics details.group > summary [class~="bg-'+color+'-500/10"]';
  const matches=[];root.walkRules(rule=>{if(rule.selector.endsWith(suffix))matches.push(rule);});
  assert.equal(matches.length,1,color);
  assert.ok(matches[0].nodes.some(node=>node.type==='decl'&&node.prop==='background'&&node.value===background&&node.important));
 }
});

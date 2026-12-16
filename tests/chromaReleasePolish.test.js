import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('CHROMA compact labels retain full accessible names and old theme labels',()=>{
 const h=read('src/components/Header.jsx');
 for(const token of ['compactLabels=false',"ka:['მთავარი','კატალოგი','რჩეული','პროფილი']",'aria-label={labels[1]}','aria-label={wishlistCount>0?labels[2]','compactLabels={chroma || luxury || ultra || editorial}'])assert.ok(h.includes(token),token);
 assert.ok(read('src/components/StorefrontVisualEditor.jsx').includes('compactLabels={previewDesign.editorialFashion2026===true||Boolean(storefrontThemeScope(previewDesign))}'));
});
test('closed desktop assistance controls are in-flow while opened support stays fixed',()=>{
 const a=read('src/App.jsx'),css=read('src/chromaVisualPolish.css');
 for(const token of ['gs-assistance-launchers contents','setIsAiAssistantOpen(true)','setSupportSubmission(null); setSupportOpen(true);','gs-video-support-open','gs-video-assistance-obscured'])assert.ok(a.includes(token),token);
 assert.ok(css.includes('position:static!important;inset:auto!important'));
 assert.ok(css.includes('.gs-floating-support.gs-video-support-open'));
 assert.ok(css.includes('white-space:nowrap!important;word-break:normal!important'));
});

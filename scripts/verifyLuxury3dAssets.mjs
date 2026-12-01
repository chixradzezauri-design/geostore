import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
// Release gate: run after copying the owner-approved WebP package into
// src/assets/luxury3d. Never substitute a catalogue product image.
const expected={
 'category-accessories.webp':'401826f31288a6541c1dd67a96c393e7500810c37cea0b513443c0f1a23eb95d',
 'category-clothing.webp':'994d9aed76377894ea84619dd99891d4da749c7ae6e318c01c407d480db1940a',
 'category-shoes.webp':'63631f2b0495f7e721ddbd35ea31c1ec95e9701d9fdf9f0fe01f3f2d53f8b671',
 'collection-showroom.webp':'a2ca950586f674ca5bd321a1c0fd93e778d8ffebcffe2ab25e30ce18fa893f04',
 'hero-models.webp':'57e368cef6e64771b36292f818c4d99eb759fc5a61ba1c800190b2c91da6b0de',
};
let failures=0;
for(const [name,hash] of Object.entries(expected)){
 try{
  const bytes=readFileSync(new URL('../src/assets/luxury3d/'+name,import.meta.url));
  const actual=createHash('sha256').update(bytes).digest('hex');
  if(actual!==hash)throw Error('SHA-256 mismatch');
  console.log('OK '+name);
 }catch(err){
  failures++;
  console.error('FAIL '+name+': '+err.message);
 }
}
if(failures)process.exitCode=1;
else console.log('All five approved Luxury 3D assets verified.');

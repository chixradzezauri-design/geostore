import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {nextUltraHeroFallback} from '../src/utils/ultra3dDesign.js';
import {buildStorefrontVisualStyle} from '../src/utils/storefrontVisualDesign.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('ULTRA reference crop is a bounded local WebP and the committed binary is intact',()=>{
 const b=readFileSync(new URL('../src/assets/ultra3d/hero-reference.webp',import.meta.url));
 assert.equal(b.toString('ascii',0,4),'RIFF');
 assert.equal(b.toString('ascii',8,12),'WEBP');
 assert.equal(b.length,5576);
 assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),'127fff6d512ae8087b89be78c7f9049b571815bc');
});
test('ULTRA fashion art appears only on default ULTRA hero and retains published campaigns',()=>{
 const v=read('src/components/StoreView.jsx');
 assert.ok(v.includes("import ultraHeroArtwork from '../assets/ultra3d/hero-fashion.avif?url'"));
 assert.ok(v.includes('ultraHero&&!heroCampaign&&<img'));
 assert.ok(v.includes('heroCampaign && <img'));
 assert.ok(v.includes('onError={event=>{event.currentTarget.hidden=true;}}'));
 const css=read('src/ultra3dHeaderHero.css');
 assert.ok(css.includes('object-position:var(--u-art-position)'));
 assert.ok(css.includes('.gs-ultra-hero-art[hidden]{display:none!important;}'));
 assert.ok(css.includes('data-gs-storefront-viewport="mobile"'));
});
test('ULTRA does not inherit the previous hero image; exiting restores its URL',()=>{
 const d={hero:{imageUrl:'https://example.com/legacy.webp'}};
 assert.equal(buildStorefrontVisualStyle(d,'desktop')['--gs-hero-image'],'url("https://example.com/legacy.webp")');
 assert.equal(buildStorefrontVisualStyle({...d,ultra3d2026:true},'desktop')['--gs-hero-image'],undefined);
});

test('ULTRA generated fashion artwork matches verified local AVIF and preserves fallback precedence',()=>{
 const b=readFileSync(new URL('../src/assets/ultra3d/hero-fashion.avif',import.meta.url));
 assert.equal(b.toString('ascii',4,12),'ftypavif');
 assert.equal(b.length,8755);
 assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),'ba3302709af7341253d781609ad69758e51b323d');
 const v=read('src/components/StoreView.jsx');
 for(const token of ['ultraSettings.heroImageUrl||ultraHeroArtwork','data-ultra-generated={ultraHero&&!heroCampaign&&!ultraSettings.heroImageUrl','ultraHeroFallback','fallbackAttempted','referrerPolicy="no-referrer"'])assert.ok(v.includes(token),token);
 const css=read('src/ultra3dHeaderHero.css');
 assert.ok(css.includes('--u-art-position:25% top'));
 assert.ok(css.includes('var(--u-generated-gradient)'));
});

test('ULTRA hero fallbacks are bounded, unique and never skip local WebP after a failed owner URL',()=>{
 const owner='https://example.com/owner.webp',avif='/hero.avif',webp='/hero.webp';
 assert.equal(nextUltraHeroFallback(owner,avif,webp,1),avif);
 assert.equal(nextUltraHeroFallback(owner,avif,webp,2),webp);
 assert.equal(nextUltraHeroFallback(owner,avif,webp,3),null);
 assert.equal(nextUltraHeroFallback('',avif,webp,1),webp);
 assert.equal(nextUltraHeroFallback('',avif,webp,2),null);
 assert.equal(nextUltraHeroFallback(avif,avif,webp,1),webp);
 assert.equal(nextUltraHeroFallback(owner,avif,webp,0),null);
 assert.equal(nextUltraHeroFallback(owner,avif,webp,NaN),null);
 const v=read('src/components/StoreView.jsx');
 assert.ok(v.includes('nextUltraHeroFallback(ultraSettings.heroImageUrl,ultraHeroArtwork,ultraHeroFallback,attempt)'));
 assert.ok(v.includes('if(next)img.src=next;else img.hidden=true;'));
});

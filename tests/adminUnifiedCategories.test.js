import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('category presentation retains all draft mutations and sibling boundary checks',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 const area=app.slice(app.indexOf('className="admin-category-manager'),app.indexOf("{(visibleAdminTab === 'coupons'",app.indexOf('className="admin-category-manager')));
 for(const term of ['onSubmit={handleAddCategory}','moveCategory(parentCat.id, -1)','moveCategory(parentCat.id, 1)','moveCategory(sub.id, -1)','moveCategory(sub.id, 1)','mainCategories[0]?.id === parentCat.id','subCats[0]?.id === sub.id','handleSaveEditedCategory(parentCat.id)','handleSaveEditedCategory(sub.id)','handleDeleteCategory(parentCat.id, parentCat.name)','handleDeleteCategory(sub.id, categoryDisplayName(sub))',"cancelCategoryPhoto('edit')",'data-admin-category-level="parent"','data-admin-category-level="child"','მონახაზის შენახვა','გამოქვეყნება'])assert.ok(area.includes(term),term);
 assert.equal((area.match(/data-admin-category-action="save"/g)||[]).length,2);
});
test('category layout reserves name width and responsive action columns without clipping',()=>{
 const css=read('src/adminUnifiedWorkspace.css').split('/* Stage 08 — category hierarchy.')[1];
 for(const term of ['@container (min-width: 560px)','@media (max-width: 359px)','grid-template-columns: minmax(0,1fr) auto','min-height: 44px','word-break: normal','admin-unified-category-field'])assert.ok(css.includes(term),term);
 assert.doesNotMatch(css,/overflow:\s*(hidden|clip)/);
});

test('category photo cancellation invalidates pending reads and blocks premature persistence',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 const cancel=app.slice(app.indexOf('const cancelCategoryPhoto ='),app.indexOf('const [newCatIcon'));
 assert.match(cancel,/categoryPhotoRequestRef\.current\.edit\+\+/);
 assert.match(cancel,/categoryPhotoRequestRef\.current\.create\+\+/);
 assert.match(cancel,/setCategoryPhotoBusy\(slot, false\)/);
 const readPhoto=app.slice(app.indexOf('const handleCategoryFileChange ='),app.indexOf('const handleAddCategory ='));
 assert.match(readPhoto,/setCategoryPhotoBusy\(slot, true\)/);
 assert.match(readPhoto,/await validateImageFile/);
 assert.match(readPhoto,/await optimizeCategoryImage/);
 assert.match(readPhoto,/reader\.onabort/);
 assert.match(readPhoto,/if \(!isCurrent\(\)\) return;/);
 assert.match(readPhoto,/finally \{\s*if \(isCurrent\(\)\) \{\s*input\.value = '';\s*setCategoryPhotoBusy\(slot, false\)/);
 const create=app.slice(app.indexOf('const handleAddCategory ='),app.indexOf('const handleSaveEditedCategory ='));
 const edit=app.slice(app.indexOf('const handleSaveEditedCategory ='),app.indexOf('const handleDeleteCategory ='));
 assert.match(create,/categoryPhotoPendingRef\.current\.create \|\| storefrontDraftBusy \|\| storefrontPublishBusy/);
 assert.match(edit,/categoryPhotoPendingRef\.current\.edit \|\| storefrontDraftBusy \|\| storefrontPublishBusy/);
 assert.match(edit,/image: cleanImg, img: cleanImg/);
});
test('category workspace exposes protected shared publication actions',()=>{
 const app=read('src/components/AdminDashboardPro.jsx');
 assert.match(app,/const showStorefrontActions = hasSettingsPermission && \(categoryWorkspaceActive \|\|/);
 const header=app.slice(app.indexOf('{showStorefrontActions &&'),app.indexOf('{!isOwner && (',app.indexOf('{showStorefrontActions &&')));
 assert.match(header,/onSaveStorefrontDraft\(\)/);
 assert.match(header,/onPublishStorefront\(\)/);
 assert.match(header,/\{isOwner && \(/);
 assert.match(header,/disabled=\{categoryHasUnappliedEdits \|\| storefrontDraftBusy \|\| storefrontPublishBusy/g);
});

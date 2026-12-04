// Existing product/category URLs use the globally unique name as a storage key.
// A child may have an independent displayName without rewriting any legacy product.
export function categoryDisplayName(category){
 if(typeof category==='string')return category;
 const label=category?.parentId&&typeof category.displayName==='string'?category.displayName.trim():'';
 return label||String(category?.name||'');
}
const fold=value=>String(value??'').trim().toLocaleLowerCase();
const parentKey=value=>String(value||'');
export function categoryLabelConflict(categories,label,parentId=null,excludeId=null){
 return categories.some(c=>c&&String(c.id)!==String(excludeId??'')&&parentKey(c.parentId)===parentKey(parentId)&&fold(categoryDisplayName(c))===fold(label));
}
export function newCategoryStorageName(categories,label,parent,id){
 const occupied=new Set(categories.map(c=>fold(c.name)));
 if(!parent)return occupied.has(fold(label))?null:label;
 // Include the parent for readable and existing category-family-aware product keys.
 const qualified=parent.name+' · '+label;
 if(qualified.length<=60&&!occupied.has(fold(qualified)))return qualified;
 const fallback='cat-'+String(id);
 return fallback.length<=60&&!occupied.has(fold(fallback))?fallback:null;
}
export function categoryChoiceLabel(category,categories){
 const parent=category?.parentId?categories.find(c=>String(c.id)===String(category.parentId)):null;
 return parent?categoryDisplayName(parent)+' › '+categoryDisplayName(category):categoryDisplayName(category);
}
export function categoryLabelByStorageName(categories,name){
 const category=(Array.isArray(categories)?categories:[]).find(c=>(typeof c==='string'?c:c?.name)===name);
 return category?categoryDisplayName(category):name;
}

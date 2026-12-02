import {adminWorkspaceNavigationLabel} from './adminWorkspaceNavigation.js';

// Intentionally searches only the permission-filtered navigation array.
export function findAdminEmeraldModules(items,query){
  const normalize=value=>String(value??'').normalize('NFKC').toLowerCase().trim();
  const term=normalize(query);
  if(!term||!Array.isArray(items))return [];
  return items.filter(item=>item && typeof item.id==='string' && normalize(adminWorkspaceNavigationLabel(item.label)).includes(term));
}

// Mobile shortcuts never expand the caller's permission-filtered module set.
export function getAdminEmeraldMobileShortcuts(items){
 if(!Array.isArray(items))return [];
 const preferred=[['command','მთავარი'],['orders','შეკვეთები'],['products','პროდუქტები']];
 return preferred.flatMap(([id,label])=>{const item=items.find(x=>x?.id===id);return item?[{...item,shortLabel:label}]:[];});
}

import {adminWorkspaceNavigationLabel} from './adminWorkspaceNavigation.js';

// Intentionally searches only the permission-filtered navigation array.
export function findAdminEmeraldModules(items,query){
  const normalize=value=>String(value??'').normalize('NFKC').toLowerCase().trim();
  const term=normalize(query);
  if(!term||!Array.isArray(items))return [];
  return items.filter(item=>item && typeof item.id==='string' && normalize(adminWorkspaceNavigationLabel(item.label)).includes(term));
}

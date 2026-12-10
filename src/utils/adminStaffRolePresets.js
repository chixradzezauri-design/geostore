// UI-only suggestions. Server membership and RLS remain authoritative.
export const STAFF_PERMISSION_KEYS = Object.freeze(['products','orders','analytics','expenses','crm','support','settings']);
export const STAFF_ROLE_PRESETS = Object.freeze({
  manager: Object.freeze(['products','orders','crm','support']),
  operator: Object.freeze(['orders','support']),
  finance: Object.freeze(['analytics','expenses']),
  product_manager: Object.freeze(['products'])
});

export function suggestedStaffPermissions(role) {
  const keys = Object.hasOwn(STAFF_ROLE_PRESETS, role) ? STAFF_ROLE_PRESETS[role] : [];
  return Object.fromEntries(STAFF_PERMISSION_KEYS.map(key => [key, keys.includes(key)]));
}

export function compareStaffPermissions(before, after) {
  return {
    added: STAFF_PERMISSION_KEYS.filter(key => before?.[key] !== true && after?.[key] === true),
    removed: STAFF_PERMISSION_KEYS.filter(key => before?.[key] === true && after?.[key] !== true)
  };
}

export function staffAccessChange(before, after) {
  const { added, removed } = compareStaffPermissions(before?.permissions, after?.permissions);
  return {
    added, removed,
    roleChanged: before?.role !== after?.role,
    changed: added.length > 0 || removed.length > 0 || before?.role !== after?.role
  };
}

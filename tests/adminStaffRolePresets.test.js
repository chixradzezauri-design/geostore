import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STAFF_PERMISSION_KEYS, STAFF_ROLE_PRESETS, suggestedStaffPermissions, compareStaffPermissions, staffAccessChange } from '../src/utils/adminStaffRolePresets.js';

test('four role suggestions return all seven explicit boolean permissions', () => {
  assert.equal(Object.keys(STAFF_ROLE_PRESETS).length, 4);
  for (const role of Object.keys(STAFF_ROLE_PRESETS)) {
    const result = suggestedStaffPermissions(role);
    assert.deepEqual(Object.keys(result), STAFF_PERMISSION_KEYS);
    assert.ok(Object.values(result).every(v => typeof v === 'boolean'));
    assert.equal(result.settings, false);
  }
});
test('role suggestions are least privilege and unknown roles deny everything', () => {
  assert.deepEqual(Object.keys(suggestedStaffPermissions('operator')).filter(k => suggestedStaffPermissions('operator')[k]), ['orders','support']);
  assert.deepEqual(Object.keys(suggestedStaffPermissions('finance')).filter(k => suggestedStaffPermissions('finance')[k]), ['analytics','expenses']);
  assert.deepEqual(Object.keys(suggestedStaffPermissions('product_manager')).filter(k => suggestedStaffPermissions('product_manager')[k]), ['products']);
  for (const role of ['owner','admin','__proto__','constructor',null,undefined]) {
    assert.equal(Object.values(suggestedStaffPermissions(role)).some(Boolean), false);
  }
});
test('preset edits never mutate the template or another draft', () => {
  const first = suggestedStaffPermissions('operator');
  first.settings = true;
  first.orders = false;
  assert.equal(suggestedStaffPermissions('operator').settings, false);
  assert.equal(suggestedStaffPermissions('operator').orders, true);
});
test('permission changes report grants and revocations, without truthy coercion', () => {
  assert.deepEqual(compareStaffPermissions({orders:true,crm:'true'}, {products:true,crm:true}), {added:['products','crm'], removed:['orders']});
  assert.deepEqual(compareStaffPermissions(null, null), {added:[],removed:[]});
});
test('role-only changes are detected even when all permissions remain identical', () => {
  assert.equal(staffAccessChange({role:'manager',permissions:{}},{role:'operator',permissions:{}}).changed,true);
  assert.equal(staffAccessChange({role:'manager',permissions:{}},{role:'manager',permissions:{}}).changed,false);
});
test('UI requires explicit preset application and confirmation for role edits', () => {
  const source = readFileSync(new URL('../src/components/AdminDashboardPro.jsx', import.meta.url), 'utf8');
  assert.ok(source.includes('permissions: suggestedStaffPermissions(current.role)'));
  assert.ok(source.includes('StaffRoleSuggestion form={staffForm}'));
  assert.ok(source.includes('StaffRoleSuggestion form={editForm}'));
  assert.ok(source.includes('if (change.changed && !window.confirm('));
  assert.ok(source.includes('await verifyStaffMutation(result, { display_name: cleanName, role: editForm.role'));
});

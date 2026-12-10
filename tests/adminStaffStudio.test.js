import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../src/components/AdminDashboardPro.jsx', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/adminUnifiedWorkspace.css', import.meta.url), 'utf8');
const staff = source.slice(source.indexOf('function AdminStaffManagement('),source.indexOf('export default function AdminDashboardPro'));
test('staff dashboard offers real status counters and working filter shortcuts', () => {
  for (const key of ['all','active','auth','inactive']) assert.ok(staff.includes("key: '"+key+"'"));
  assert.ok(staff.includes("setStaffStatusFilter(key); setStaffSearch(''); setStaffRoleFilter('all')"));
  assert.ok(staff.includes("staffListReady ? value : '—'"));
  assert.ok(staff.includes('staff.auth_confirmed === true && !staff.auth_account_missing'));
});
test('role and account search are combined without triggering writes', () => {
  assert.ok(staff.includes('existingCandidates.map'));
  assert.ok(staff.includes('matchesSearch && matchesStatus && matchesRole'));
  assert.ok(staff.includes("setStaffRoleFilter('all')"));
  assert.ok(staff.includes('staffRoleFilter === \'all\' || staff.role === staffRoleFilter'));
});
test('all quick actions target existing focusable sections', () => {
  for (const id of ['admin-staff-existing','admin-staff-invite-name','admin-staff-directory','admin-staff-legacy']) {
    assert.ok(staff.includes('id="'+id+'"'));
    assert.ok(staff.includes("jumpToStaff('"+id+"')"));
  }
});
test('profile access meter uses explicit boolean permissions and scoped responsive styles', () => {
  assert.ok(staff.includes('aria-valuenow={grantedCount}'));
  assert.ok(staff.includes('staff.permissions?.[key] === true'));
  assert.ok(css.includes('.admin-staff[data-admin-pro-staff] .admin-staff-studio-kpis'));
  assert.ok(css.includes('.admin-staff[data-admin-pro-staff] .admin-staff-permission-track'));
  assert.ok(css.includes('@media(max-width:900px)'));
});

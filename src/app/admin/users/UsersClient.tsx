'use client';

import React, { useState } from 'react';
import { saveUser, deleteUser } from '../actions';
import { Plus, Pencil, Trash2, X, Search, UserCheck } from 'lucide-react';
import { Chip, Field, SelectField, Switch } from '../ui';

export default function UsersClient({
  users = [],
}: {
  users?: any[];
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any | null>(null);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  const openModal = (user: any = null) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const q = query.trim().toLowerCase();
  const visible = users.filter(u => {
    const isActive = Boolean(u.is_active);
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'active' && isActive) ||
      (statusFilter === 'inactive' && !isActive);

    const matchesQuery =
      !q ||
      u.name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u.phone?.toLowerCase().includes(q) ||
      u.role?.toLowerCase().includes(q);

    return matchesStatus && matchesQuery;
  });

  return (
    <div>
      <header className="adm-in mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
        <div>
          <h1 className="font-editorial text-[clamp(2.2rem,6vw,3.4rem)] leading-none">Users</h1>
          <p className="adm-dim mt-2.5 text-sm">
            Registered accounts, {users.length} user{users.length === 1 ? '' : 's'}.
          </p>
        </div>
        <button onClick={() => openModal(null)} className="adm-btn adm-btn-primary hidden sm:inline-flex">
          <Plus className="h-4 w-4" /> Add user
        </button>
      </header>

      {/* search + status filter */}
      <div className="adm-in mb-5 space-y-3" style={{ ['--d' as string]: '0.05s' }}>
        <div className="relative">
          <Search className="adm-dim pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            type="search"
            placeholder="Search by name, email, phone, or role"
            className="adm-input !pl-11"
          />
        </div>

        <div className="adm-scroll -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0">
          <button
            type="button"
            className="adm-pill"
            aria-current={statusFilter === 'all'}
            onClick={() => setStatusFilter('all')}
          >
            All
          </button>
          <button
            type="button"
            className="adm-pill"
            aria-current={statusFilter === 'active'}
            onClick={() => setStatusFilter('active')}
          >
            Active
          </button>
          <button
            type="button"
            className="adm-pill"
            aria-current={statusFilter === 'inactive'}
            onClick={() => setStatusFilter('inactive')}
          >
            Inactive
          </button>
        </div>
      </div>

      <section className="adm-glass adm-in p-3 sm:p-4" style={{ ['--d' as string]: '0.1s' }}>
        {visible.length === 0 ? (
          <p className="adm-dim p-8 text-center text-sm">
            {users.length === 0 ? 'No users yet. Tap Add user to create one.' : 'No users match your search.'}
          </p>
        ) : (
          <ul className="space-y-2">
            {visible.map(u => {
              const initial = (u.name || u.email || 'U').charAt(0).toUpperCase();

              return (
                <li key={u.id} className="adm-soft flex items-center gap-3 p-3">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/8 font-serif text-xl font-semibold text-[color:var(--a-gold)]">
                    {initial}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{u.name || 'Unnamed user'}</p>
                    <p className="adm-dim truncate text-xs">
                      {u.email}
                      {u.phone ? ` · ${u.phone}` : ''}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <Chip tone={u.is_active ? 'emerald' : 'neutral'}>
                        {u.is_active ? 'Active' : 'Inactive'}
                      </Chip>
                      {u.role && <Chip tone="gold">{u.role}</Chip>}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                    <button onClick={() => openModal(u)} className="adm-icon" title="Edit" aria-label={`Edit ${u.name || u.email}`}>
                      <Pencil className="h-4 w-4" />
                    </button>
                    <form action={deleteUser}>
                      <input type="hidden" name="id" value={u.id} />
                      <button
                        type="submit"
                        onClick={e => {
                          if (!confirm('Are you sure you want to delete this user?')) e.preventDefault();
                        }}
                        className="adm-icon adm-icon-danger"
                        title="Delete"
                        aria-label={`Delete ${u.name || u.email}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </form>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* floating add button (phones) */}
      <button
        onClick={() => openModal(null)}
        aria-label="Add user"
        className="adm-btn adm-btn-primary fixed bottom-24 right-4 z-30 !h-14 !w-14 !rounded-full !p-0 shadow-2xl sm:hidden"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* form sheet */}
      {isModalOpen && (
        <div className="adm-sheet-bg" onClick={e => e.target === e.currentTarget && closeModal()}>
          <div className="adm-sheet" role="dialog" aria-modal="true" aria-label={editingUser ? 'Edit user' : 'Add user'}>
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="font-editorial text-4xl leading-none">{editingUser ? 'Edit user' : 'New user'}</h2>
              <button onClick={closeModal} className="adm-icon" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              action={async formData => {
                await saveUser(formData);
                closeModal();
              }}
              className="space-y-5"
            >
              {editingUser && <input type="hidden" name="id" value={editingUser.id} />}

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Full name"
                  name="name"
                  required
                  defaultValue={editingUser?.name}
                  placeholder="Ayesha Khan"
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  required
                  defaultValue={editingUser?.email}
                  placeholder="ayesha@example.com"
                />
                <Field
                  label="Phone"
                  name="phone"
                  defaultValue={editingUser?.phone}
                  placeholder="03001234567"
                />
                <SelectField
                  label="Role"
                  name="role"
                  defaultValue={editingUser?.role || 'customer'}
                  options={[
                    ['customer', 'Customer'],
                    ['staff', 'Staff'],
                    ['admin', 'Admin'],
                  ]}
                />
                <Field
                  label={editingUser ? 'New password (optional)' : 'Password'}
                  name="password"
                  type="password"
                  required={!editingUser}
                  placeholder={editingUser ? 'Leave blank to keep current' : '••••••••'}
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-8">
                <Switch
                  name="is_active"
                  label="Active"
                  defaultChecked={editingUser ? Boolean(editingUser.is_active) : true}
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">
                <button type="button" onClick={closeModal} className="adm-btn adm-btn-ghost">
                  Cancel
                </button>
                <button type="submit" className="adm-btn adm-btn-primary">
                  <UserCheck className="h-4 w-4" />
                  {editingUser ? 'Update user' : 'Save user'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
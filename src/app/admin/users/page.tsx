"use client";

import { useState } from "react";
import { Plus, Trash2, Pencil, X } from "lucide-react";
import {
  getAdminUsers,
  saveAdminUsers,
  getCurrentUser,
  roleLabels,
  rolePermissions,
  type AdminUser,
  type UserRole,
} from "@/lib/userData";

const roles: UserRole[] = [
  "super_admin",
  "digital_marketer",
  "copywriter",
  "editor",
  "designer",
  "developer",
];

export default function AdminUsers() {
  const [users, setUsers] = useState<AdminUser[]>(() => getAdminUsers());
  const [currentUserId] = useState<string>(() => {
    const me = getCurrentUser();
    return me?.id ?? "";
  });
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    accessCode: "PS2024",
    role: "copywriter" as UserRole,
  });

  const persist = (updated: AdminUser[]) => {
    setUsers(updated);
    saveAdminUsers(updated);
  };

  const addUser = () => {
    if (!newUser.name || !newUser.email || !newUser.password) return;
    const entry: AdminUser = {
      id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      password: newUser.password,
      accessCode: newUser.accessCode || "PS2024",
      createdAt: new Date().toISOString().split("T")[0],
    };
    const updated = [...users, entry];
    persist(updated);
    setNewUser({ name: "", email: "", password: "", accessCode: "PS2024", role: "copywriter" });
    setShowForm(false);
  };

  const removeUser = (id: string) => {
    if (id === currentUserId) return;
    persist(users.filter((u) => u.id !== id));
  };

  const updateRole = (id: string, role: UserRole) => {
    persist(users.map((u) => (u.id === id ? { ...u, role } : u)));
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#0A1A2F]">Admin Users</h2>
          <p className="text-sm text-slate-500">Create users and assign roles to control what each person can access.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#00B8A9] px-4 py-2 text-sm font-medium text-white hover:bg-[#008F83] transition-colors"
        >
          <Plus size={16} /> Add User
        </button>
      </div>

      {/* Role reference card */}
      <div className="rounded-xl border border-[#E8DCC8] bg-white p-5">
        <h3 className="text-sm font-semibold text-[#0A1A2F]">Role Permissions</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((r) => (
            <div key={r} className="rounded-lg bg-[#F6F4EF] p-3">
              <p className="text-xs font-semibold text-[#0A1A2F]">{roleLabels[r]}</p>
              <p className="mt-1 text-[11px] text-slate-500">{rolePermissions[r].pages.join(" · ")}</p>
            </div>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="rounded-xl border border-[#E8DCC8] bg-white p-5 space-y-4">
          <h3 className="text-sm font-semibold text-[#0A1A2F]">New Admin User</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-slate-600">Name</label>
              <input type="text" value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} className="mt-1 w-full rounded-lg border border-[#E8DCC8] px-3 py-2 text-sm text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Email</label>
              <input type="email" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} className="mt-1 w-full rounded-lg border border-[#E8DCC8] px-3 py-2 text-sm text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Password</label>
              <input type="password" value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} className="mt-1 w-full rounded-lg border border-[#E8DCC8] px-3 py-2 text-sm text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Access Code</label>
              <input type="text" value={newUser.accessCode} onChange={(e) => setNewUser({ ...newUser, accessCode: e.target.value })} placeholder="PS2024" className="mt-1 w-full rounded-lg border border-[#E8DCC8] px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Role</label>
              <select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value as UserRole })} className="mt-1 w-full rounded-lg border border-[#E8DCC8] px-3 py-2 text-sm text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none">
                {roles.map((r) => (
                  <option key={r} value={r}>{roleLabels[r]}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button onClick={() => setShowForm(false)} className="rounded-lg border border-[#E8DCC8] px-4 py-2 text-sm font-medium text-slate-600 hover:bg-[#F6F4EF] transition-colors">Cancel</button>
            <button onClick={addUser} className="rounded-lg bg-[#00B8A9] px-4 py-2 text-sm font-medium text-white hover:bg-[#008F83] transition-colors">Create User</button>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-[#E8DCC8] bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#F6F4EF]">
            <tr>
              <th className="px-5 py-3 text-left font-medium text-slate-600">Name</th>
              <th className="px-5 py-3 text-left font-medium text-slate-600">Email</th>
              <th className="px-5 py-3 text-left font-medium text-slate-600">Role</th>
              <th className="px-5 py-3 text-left font-medium text-slate-600">Access Code</th>
              <th className="px-5 py-3 text-left font-medium text-slate-600">Created</th>
              <th className="px-5 py-3 text-right font-medium text-slate-600"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8DCC8]">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-[#F6F4EF]/50">
                <td className="px-5 py-3 font-medium text-[#0A1A2F]">{u.name}</td>
                <td className="px-5 py-3 text-slate-500">{u.email}</td>
                <td className="px-5 py-3">
                  {editingId === u.id ? (
                    <div className="flex items-center gap-2">
                      <select value={u.role} onChange={(e) => updateRole(u.id, e.target.value as UserRole)} className="rounded-md border border-[#E8DCC8] px-2 py-1 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none">
                        {roles.map((r) => (
                          <option key={r} value={r}>{roleLabels[r]}</option>
                        ))}
                      </select>
                      <button onClick={() => setEditingId(null)} className="text-slate-400 hover:text-slate-600"><X size={14} /></button>
                    </div>
                  ) : (
                    <button onClick={() => setEditingId(u.id)} className="inline-flex items-center gap-1 rounded-full bg-[#00B8A9]/10 px-2.5 py-0.5 text-xs font-medium text-[#00B8A9] hover:bg-[#00B8A9]/20 transition-colors">
                      {roleLabels[u.role]}
                      <Pencil size={10} />
                    </button>
                  )}
                </td>
                <td className="px-5 py-3 text-xs font-mono text-slate-500">{u.accessCode}</td>
                <td className="px-5 py-3 text-slate-500">{u.createdAt}</td>
                <td className="px-5 py-3 text-right">
                  <button
                    onClick={() => removeUser(u.id)}
                    disabled={u.id === currentUserId}
                    className={`rounded-md p-1.5 ${u.id === currentUserId ? "text-slate-200 cursor-not-allowed" : "text-slate-400 hover:bg-red-50 hover:text-red-500"}`}
                    title={u.id === currentUserId ? "Cannot delete yourself" : "Remove"}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export type UserRole =
  | "super_admin"
  | "digital_marketer"
  | "copywriter"
  | "editor"
  | "designer"
  | "developer";

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  password: string;
  accessCode: string;
  avatar?: string;
  createdAt: string;
}

const STORAGE_KEY = "ps_admin_user";
const USERS_KEY = "ps_admin_users";

export const roleLabels: Record<UserRole, string> = {
  super_admin: "Super Admin",
  digital_marketer: "Digital Marketer",
  copywriter: "Copywriter",
  editor: "Editor",
  designer: "Designer",
  developer: "Developer",
};

export const rolePermissions: Record<UserRole, { pages: string[] }> = {
  super_admin: { pages: ["dashboard", "content", "pages", "faq", "insights", "leads", "users", "settings", "integrations"] },
  digital_marketer: { pages: ["dashboard", "content", "pages", "faq", "insights", "leads", "integrations"] },
  copywriter: { pages: ["content", "pages", "faq", "insights"] },
  editor: { pages: ["dashboard", "content", "pages", "faq", "insights", "leads"] },
  designer: { pages: ["content", "pages", "faq", "settings", "insights"] },
  developer: { pages: ["dashboard", "content", "pages", "faq", "insights", "leads", "users", "settings", "integrations"] },
};

export function canAccessPage(role: UserRole, page: string): boolean {
  return rolePermissions[role].pages.includes(page);
}

export function getCurrentUser(): AdminUser | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  try { return JSON.parse(stored); } catch { return null; }
}

export function setCurrentUser(user: AdminUser) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function logoutUser() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem("admin_token");
}

/* Admin users registry (stored in localStorage) */
export function getAdminUsers(): AdminUser[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(USERS_KEY);
  if (!stored) return seedDemoUsers();
  try { return JSON.parse(stored); } catch { return seedDemoUsers(); }
}

export function saveAdminUsers(users: AdminUser[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function seedDemoUsers(): AdminUser[] {
  const users: AdminUser[] = [
    { id: "u1", email: "super@pocketsize.ng", name: "Super Admin", role: "super_admin", password: "admin123", accessCode: "PS2024", createdAt: "2024-01-01" },
    { id: "u2", email: "marketing@pocketsize.ng", name: "Digital Marketer", role: "digital_marketer", password: "admin123", accessCode: "PS2024", createdAt: "2024-01-01" },
    { id: "u3", email: "copy@pocketsize.ng", name: "Copywriter", role: "copywriter", password: "admin123", accessCode: "PS2024", createdAt: "2024-01-01" },
    { id: "u4", email: "editor@pocketsize.ng", name: "Editor", role: "editor", password: "admin123", accessCode: "PS2024", createdAt: "2024-01-01" },
    { id: "u5", email: "designer@pocketsize.ng", name: "Designer", role: "designer", password: "admin123", accessCode: "PS2024", createdAt: "2024-01-01" },
    { id: "u6", email: "dev@pocketsize.ng", name: "Developer", role: "developer", password: "admin123", accessCode: "PS2024", createdAt: "2024-01-01" },
  ];
  if (typeof window !== "undefined") localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return users;
}

export const demoUsers = getAdminUsers;

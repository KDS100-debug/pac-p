"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  BookOpen,
  ChevronDown,
  GraduationCap,
  IndianRupee,
  LayoutDashboard,
  Menu,
  Palette,
  Settings,
  ShoppingBag,
  School,
  Tractor,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Schools", href: "/schools", icon: GraduationCap },
  { label: "School Portal", href: "/school-admin", icon: School },
  { label: "Students", href: "/students", icon: Users },
  { label: "Admissions", href: "/admissions", icon: UserRound },
  { label: "Fees & Payments", href: "/payments", icon: IndianRupee },
  { label: "Examinations", href: "/examinations", icon: BookOpen },
  { label: "Cultural Academy", href: "/academies", icon: Palette },
  { label: "Publications", href: "/publications", icon: BookOpen },
  { label: "Book Rally", href: "/book-rally", icon: ShoppingBag },
  { label: "Amar Pathar", href: "/amar-pathar", icon: Tractor },
  { label: "Reports", href: "/reports", icon: BarChart3 },
  { label: "Staff Directory", href: "/staff", icon: Users },
];

const schoolAdminItems = [
  { label: "Dashboard", section: "dashboard", icon: LayoutDashboard },
  { label: "School Profile", section: "profile", icon: GraduationCap },
  { label: "Classes", section: "classes", icon: BookOpen },
  { label: "Students", section: "students", icon: Users },
  { label: "Admissions", section: "admissions", icon: UserRound },
  { label: "Fees", section: "fees", icon: IndianRupee },
  { label: "Payments", section: "payments", icon: IndianRupee },
  { label: "Examinations", section: "examinations", icon: BookOpen },
  { label: "Marksheets", section: "marksheets", icon: BookOpen },
  { label: "Teachers & Staff", section: "staff", icon: Users },
  { label: "Notifications", section: "notifications", icon: Bell },
  { label: "Reports", section: "reports", icon: BarChart3 },
  { label: "My Account", section: "account", icon: Settings },
];

const schoolInfo: Record<string, { name: string; logo: string }> = {
  bokakhat: { name: "Bokakhat Jatiya Bidyalaya", logo: "/images/SCHOOLS/s1s.png" },
  brahmaputra: { name: "Brahmaputra Jatiya Bidyalaya", logo: "/images/SCHOOLS/s2s.png" },
  mohuramukh: { name: "Mohuramukh Jatiya Bidyalaya", logo: "/images/SCHOOLS/S3s.jpeg" },
};

export function WorkspaceShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const settingsActive = pathname === "/settings";
  const schoolId = pathname.match(/^\/school-admin\/([^/]+)/)?.[1];
  const activeSchool = schoolId ? schoolInfo[schoolId] : undefined;
  const schoolMenu = schoolId ? schoolAdminItems.map((item) => ({
    label: item.label,
    href: `/school-admin/${schoolId}/${item.section}`,
    icon: item.icon,
  })) : null;
  const currentNavItems = schoolMenu ?? navItems;

  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      {menuOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-5">
          <Link href="/" className="flex items-center gap-3">
            <Image src={activeSchool?.logo ?? "/images/Prayas/logo.jpg"} alt={activeSchool ? `${activeSchool.name} logo` : "Prayas Adyayan Chakra logo"} width={44} height={44} className="h-11 w-11 rounded-lg object-contain" priority />
            <div><p className="text-[13px] font-bold leading-tight text-slate-900">{activeSchool?.name ?? "Prayas Adyayan"}</p><p className="text-[13px] font-bold leading-tight text-slate-900">{activeSchool ? "School Workspace" : "Chakra"}</p></div>
          </Link>
          <button className="lg:hidden" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={20} /></button>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {currentNavItems.map((item, index) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <div key={item.label}>
                {!schoolMenu && index === 7 && <p className="mb-2 mt-5 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">Organization</p>}
                <Link href={item.href} aria-current={active ? "page" : undefined} className={`mb-1 flex h-11 items-center gap-3 rounded-lg px-3 text-[14px] font-medium transition ${active ? "bg-[#edf5f0] text-[#166534]" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"}`}>
                  <item.icon size={18} strokeWidth={1.8} />{item.label}
                </Link>
              </div>
            );
          })}
        </nav>
        {!schoolMenu && <div className="border-t border-slate-100 p-3">
          <Link href="/settings" aria-current={settingsActive ? "page" : undefined} className={`flex h-11 items-center gap-3 rounded-lg px-3 text-[14px] font-medium ${settingsActive ? "bg-[#edf5f0] text-[#166534]" : "text-slate-600 hover:bg-slate-50"}`}><Settings size={18} />Settings</Link>
        </div>}
      </aside>

      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-7">
          <div className="flex items-center gap-3">
            <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
            <div><p className="text-[12px] font-medium text-slate-400">{activeSchool ? "School workspace preview" : "Academic Session 2026-27"}</p><p className="text-[15px] font-bold text-slate-900 sm:text-[17px]">{activeSchool?.name ?? "Organization Management"}</p></div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <button aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-500"><Bell size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" /></button>
            <button className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-slate-50">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-[#dfeee4] text-xs font-bold text-[#166534]">{activeSchool ? "—" : "SA"}</div>
              <div className="hidden text-left sm:block"><p className="text-[13px] font-bold leading-tight">{activeSchool ? "Not signed in" : "Super Admin"}</p><p className="text-[11px] text-slate-400">{activeSchool ? "Authentication required" : "Administrator"}</p></div>
              <ChevronDown size={14} className="hidden text-slate-400 sm:block" />
            </button>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}

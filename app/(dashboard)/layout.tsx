
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Building2,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Newspaper,
  Plus,
  Users,
} from "lucide-react";
import { account } from "@/lib/appwrite";

const navigation = [
  { label: "Properties", href: "/admin", icon: Building2 },
  { label: "Upload property", href: "/admin/upload", icon: Plus },
  { label: "Team", href: "/admin/team", icon: Users },
  { label: "Upload team", href: "/admin/team/upload", icon: Users },
  { label: "Hero section", href: "/admin/hero", icon: ImageIcon },
  { label: "Blog", href: "/admin/blog", icon: Newspaper },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [loggingOut, setLoggingOut] = useState(false);

  const logout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await account.deleteSession("current");
      router.replace("/login");
    } catch (error) {
      console.error("Unable to log out:", error);
      setLoggingOut(false);
    }
  };

  const isActive = (href: string) =>
    href === "/admin"
      ? pathname === href || pathname.startsWith("/admin/edit/")
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 lg:flex">

      {/* Desktop sidebar */}
      <aside className="hidden w-72 shrink-0 border-r border-stone-200 bg-white lg:fixed lg:inset-y-0 lg:flex lg:flex-col">

        <div className="flex h-24 items-center gap-3 border-b border-stone-100 px-7">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C65D21] text-white shadow-sm shadow-orange-900/15">
            <LayoutDashboard size={21} />
          </div>

          <div>
            <p className="text-sm font-bold tracking-tight text-stone-900">
              Rolling Stone
            </p>
            <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">
              Realty · Admin
            </p>
          </div>
        </div>

        <div className="px-5 pt-8">
          <p className="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">
            Workspace
          </p>

          <nav className="mt-3 space-y-1.5">
            {navigation.map(({ label, href, icon: Icon }) => {
              const active = isActive(href);

              return (
                <Link
                  key={href}
                  href={href}
                  className={`group flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-[#FFF1E8] text-[#A94B18] shadow-sm"
                      : "text-stone-600 hover:bg-stone-50 hover:text-stone-950"
                  }`}
                >
                  <Icon size={18} strokeWidth={active ? 2.4 : 1.9} />
                  <span>{label}</span>

                  {active && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#C65D21]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-stone-100 p-5">
          <div className="mb-4 rounded-2xl bg-stone-50 p-4">
            <p className="text-xs font-semibold text-stone-800">
              Management portal
            </p>
            <p className="mt-1 text-xs leading-5 text-stone-500">
              Manage property listings, media and company content.
            </p>
          </div>

          <button
            onClick={logout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold text-stone-600 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-wait disabled:opacity-60"
          >
            <LogOut size={18} />
            {loggingOut ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="min-w-0 flex-1 lg:ml-72">

        <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/95 px-4 py-4 backdrop-blur-xl sm:px-7 lg:px-10">

          <div className="flex items-center justify-between gap-4">

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C65D21] text-white lg:hidden">
                <LayoutDashboard size={19} />
              </div>

              <div>
                <p className="text-sm font-bold text-stone-900">
                  Rolling Stone Realty
                </p>
                <p className="text-xs text-stone-500">
                  Admin workspace
                </p>
              </div>
            </div>

            <button
              onClick={logout}
              disabled={loggingOut}
              className="inline-flex items-center gap-2 rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-60 lg:hidden"
            >
              <LogOut size={15} />
              {loggingOut ? "Signing out" : "Sign out"}
            </button>

            <span className="hidden rounded-full bg-[#FFF1E8] px-3 py-1.5 text-xs font-semibold text-[#A94B18] lg:inline-flex">
              Admin portal
            </span>
          </div>

          {/* Mobile navigation */}
          <nav className="mt-4 flex gap-2 overflow-x-auto pb-0.5 lg:hidden">
            {navigation.map(({ label, href, icon: Icon }) => {
              const active = isActive(href);

              return (
                <Link
                  key={href}
                  href={href}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[#C65D21] text-white"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  <Icon size={14} />
                  {label}
                </Link>
              );
            })}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-[1600px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10 lg:py-10">
          {children}
        </main>

      </div>
    </div>
  );
}

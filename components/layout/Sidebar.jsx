"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import {
  LayoutDashboard,
  Calendar,
  Users,
  X,
} from "lucide-react";
import { ROLES } from "@/lib/constants";

const navItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: [ROLES.ADMIN, ROLES.RECEPTIONIST, ROLES.DOCTOR],
  },
  {
    label: "Appointments",
    href: "/dashboard/appointments",
    icon: Calendar,
    roles: [ROLES.ADMIN, ROLES.RECEPTIONIST, ROLES.DOCTOR],
  },
  {
    label: "Users",
    href: "/dashboard/users",
    icon: Users,
    roles: [ROLES.ADMIN],
  },
];

export default function Sidebar({ open, onClose }) {
  const pathname = usePathname();
  const { user } = useSelector((state) => state.auth);

  const filteredNav = navItems.filter((item) =>
    item.roles.includes(user?.role)
  );

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 dark:border-slate-800 dark:bg-slate-950 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-6 dark:border-slate-800">
          <Link href="/dashboard" className="text-lg font-bold text-blue-600">
            AMS
          </Link>
          <button
            onClick={onClose}
            className="rounded-lg p-1 lg:hidden dark:text-slate-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {filteredNav.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-4 dark:border-slate-800">
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-900">
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              {user?.name}
            </p>
            <p className="text-xs capitalize text-slate-500">{user?.role}</p>
          </div>
        </div>
      </aside>
    </>
  );
}

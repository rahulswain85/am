"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Bell } from "lucide-react";
import { markAllRead } from "@/store/slices/notificationSlice";
import { useAdminSocket } from "@/hooks/useSocket";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const { items, unreadCount } = useSelector((state) => state.notifications);

  useAdminSocket();

  const handleToggle = () => {
    setOpen(!open);
    if (!open && unreadCount > 0) {
      dispatch(markAllRead());
    }
  };

  return (
    <div className="relative">
      <button
        onClick={handleToggle}
        className="relative rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 z-50 mt-2 w-80 rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-4 py-3 dark:border-slate-700">
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Notifications
              </h3>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {items.length === 0 ? (
                <p className="px-4 py-6 text-center text-sm text-slate-500">
                  No notifications yet
                </p>
              ) : (
                items.map((item, index) => (
                  <div
                    key={index}
                    className="border-b border-slate-100 px-4 py-3 last:border-0 dark:border-slate-800"
                  >
                    <p className="text-sm text-slate-800 dark:text-slate-200">
                      {item.message}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {new Date(item.timestamp).toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export interface DemoNotification {
  id: string;
  title: string;
  time: string;
  unread: boolean;
}

const DEFAULT_NOTIFICATIONS: DemoNotification[] = [
  {
    id: "notif-1",
    title: "Demo shell preview active — local frontend data only.",
    time: "Local state",
    unread: true,
  },
  {
    id: "notif-2",
    title: "Registration & mission dates remain TBA until confirmed.",
    time: "Event notice",
    unread: true,
  },
];

export function NotificationPanel({
  items = DEFAULT_NOTIFICATIONS,
}: {
  items?: DemoNotification[];
}) {
  const [notifications, setNotifications] = useState(items);
  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`Notifications (${unreadCount} unread)`}
          className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface-0/70 text-platinum-white/85 transition-colors hover:bg-white/10 hover:text-platinum-white"
        >
          <Bell className="h-4 w-4" aria-hidden="true" />
          {unreadCount > 0 ? (
            <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-fire-orange px-1 font-mono text-[9px] font-bold text-cosmic-black">
              {unreadCount}
            </span>
          ) : null}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-2">
        <div className="flex items-center justify-between px-2 py-1.5">
          <DropdownMenuLabel className="p-0">Notifications (Demo)</DropdownMenuLabel>
          {unreadCount > 0 ? (
            <button
              type="button"
              onClick={markAllRead}
              className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] text-metallic-gold hover:underline"
            >
              <CheckCheck className="h-3 w-3" />
              Mark read
            </button>
          ) : null}
        </div>
        <DropdownMenuSeparator />
        <div className="space-y-1 pt-1">
          {notifications.map((item) => (
            <div
              key={item.id}
              className={cn(
                "rounded-lg border px-3 py-2.5 text-xs",
                item.unread
                  ? "border-[color-mix(in_srgb,var(--portal-accent)_40%,transparent)] bg-white/[0.04]"
                  : "border-transparent bg-transparent text-muted-foreground"
              )}
            >
              <p className="leading-snug text-platinum-white/90">{item.title}</p>
              <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                {item.time}
              </p>
            </div>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

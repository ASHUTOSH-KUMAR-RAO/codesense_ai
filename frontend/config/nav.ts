
// frontend/src/config/nav.ts

import { LayoutDashboard, Code2, History, Settings, LucideIcon } from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  disabled?: boolean;
}

export const sidebarLinks: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Code Review",
    href: "/review",
    icon: Code2,
  },
  {
    title: "Review History",
    href: "/history",
    icon: History,
  },
  {
    title: "Settings Panel",
    href: "/settings",
    icon: Settings,
  },
];

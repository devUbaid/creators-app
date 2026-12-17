import {
  BookOpen,
  CalendarDays,
  ChartNoAxesColumn,
  HeartHandshake,
  House,
  Images,
  MessageCircle,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Red count badge (mock). */
  badge?: number;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { label: "Home", href: "/dashboard", icon: House },
      { label: "Bookings", href: "/dashboard/bookings", icon: CalendarDays },
      { label: "Messages", href: "/dashboard/messages", icon: MessageCircle },
      { label: "Analytics", href: "/dashboard/analytics", icon: ChartNoAxesColumn },
    ],
  },
  {
    label: "Main",
    items: [
      { label: "Brands & Work", href: "/dashboard/brands", icon: HeartHandshake, badge: 3 },
      { label: "DM Automation", href: "/dashboard/dm-automation", icon: Zap },
      { label: "Scheduling Posts", href: "/dashboard/scheduling-posts", icon: Images },
    ],
  },
  {
    label: "More",
    items: [
      { label: "Wallet & Earnings", href: "/dashboard/wallet", icon: Wallet },
      { label: "Learn & Earn", href: "/dashboard/learn", icon: BookOpen },
    ],
  },
];

/** Sections that only have a placeholder page for now. */
export const PLACEHOLDER_SECTIONS: Record<string, string> = {
  messages: "Messages",
  analytics: "Analytics",
  brands: "Brands & Work",
  "dm-automation": "DM Automation",
  "scheduling-posts": "Scheduling Posts",
  wallet: "Wallet & Earnings",
  learn: "Learn & Earn",
};

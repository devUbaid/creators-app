import {
  BookOpenIcon,
  CalendarIcon,
  ChartBarIcon,
  HandshakeIcon,
  HouseIcon,
  ImagesIcon,
  ChatCircleDotsIcon,
  WalletIcon,
  LightningIcon,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";

export interface NavItem {
  label: string;
  href: string;
  icon: Icon;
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
      { label: "Home", href: "/dashboard", icon: HouseIcon },
      { label: "Bookings", href: "/dashboard/bookings", icon: CalendarIcon },
      { label: "Messages", href: "/dashboard/messages", icon: ChatCircleDotsIcon },
      { label: "Analytics", href: "/dashboard/analytics", icon: ChartBarIcon },
    ],
  },
  {
    label: "Main",
    items: [
      { label: "Brands & Work", href: "/dashboard/brands", icon: HandshakeIcon, badge: 3 },
      { label: "DM Automation", href: "/dashboard/dm-automation", icon: LightningIcon },
      { label: "Scheduling Posts", href: "/dashboard/scheduling-posts", icon: ImagesIcon },
    ],
  },
  {
    label: "More",
    items: [
      { label: "Wallet & Earnings", href: "/dashboard/wallet", icon: WalletIcon },
      { label: "Learn & Earn", href: "/dashboard/learn", icon: BookOpenIcon },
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

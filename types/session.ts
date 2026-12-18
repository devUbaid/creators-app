export interface SessionUser {
  // empty for phone accounts
  email: string;
  phone?: string;
  firstName: string;
  lastName: string;
  username: string;
  avatarUrl?: string;
}

export type SiteColor = "purple" | "charcoal" | "orange" | "red";
export type SiteFont = "geist" | "figtree" | "dm-sans" | "urbanist";
export interface SiteTheme {
  color: SiteColor;
  font: SiteFont;
}

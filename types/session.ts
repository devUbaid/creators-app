export interface SessionUser {
  /** Empty when the account was created with a mobile number. */
  email: string;
  /** Set when the account was created with a mobile number instead of an email. */
  phone?: string;
  firstName: string;
  lastName: string;
  username: string;
  avatarUrl?: string;
}

/** Look chosen on the 3g "Make it yours" panel. */
export type SiteColor = "purple" | "charcoal" | "orange" | "red";
export type SiteFont = "geist" | "figtree" | "dm-sans" | "urbanist";
export interface SiteTheme {
  color: SiteColor;
  font: SiteFont;
}

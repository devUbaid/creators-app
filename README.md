# Creators.app

A responsive implementation of the Creators.app Figma design. It covers two flows:

1. **Registration and login:** sign in or sign up with email or mobile number, password reset, verification code, profile setup with photo cropping, and a first look at your website.
2. **Bookings:** call requests from fans and brands, upcoming calls and join states, and weekly availability.

Sign-up and login are real: accounts are stored in Postgres with hashed passwords (see [Backend](#backend)). Bookings and availability are demo data that stays in your browser.

- **Live demo:** _added after deployment_
- **Repository:** <https://github.com/devUbaid/creators-app>

## Stack

- Next.js 16 (App Router) with TypeScript
- Tailwind CSS 4, with the design tokens in [`app/globals.css`](app/globals.css)
- `next/font` and `next/image`
- React Hook Form and Zod for forms
- Zustand for state (persisted to `localStorage`)
- Route handlers with Postgres: [Neon](https://neon.tech) when deployed, [PGlite](https://pglite.dev) on a developer's machine
- Phosphor icons, as used in the design file
- No UI component library; the components are in [`components/ui`](components/ui)

## Run it locally

Requires Node.js 20.19+, 22.13+ or 24+.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

No configuration is needed: without `DATABASE_URL`, accounts are kept in a local database in `.data/`, and the demo account is created in it. To use a hosted Postgres instead, or to change the demo values, copy `.env.example` to `.env.local` and edit it.

A deployment needs `DATABASE_URL` set to a Postgres connection string (for example from Neon). The tables are created on the first request.

```bash
npm run build && npm start   # production build
npm run lint
```

## Demo guide

### Accounts and test values

| What | Value |
| --- | --- |
| Existing account | `aanya@example.com` / `Creators@123` |
| Verification code (mobile sign-in) | `123456` |
| Taken username | `aanya` |

### Things to try

- **Log in:** enter the existing email, then the password. "Forgot password?" walks through the reset screens. No email is sent.
- **Sign up with email:** enter any other email and create a password of 8+ characters with a letter, a number and a symbol. Then set up your profile and website. The account is saved, so you can sign out and log in again, also from another device.
- **Sign in with mobile:** choose "Use Mobile Number", enter any 10 to 13 digit number, then the code above. A new number goes to the profile step; a number that already has a profile is logged in.
- **Username taken:** type `aanya` on the profile step to see the error and suggestions.
- **Upload failure:** use an image whose file name contains `fail`, for example `fail.png`.
- **Invalid file:** use a file over 5 MB, or one that is not a PNG or JPG.
- **Bookings:** open **Bookings** for the first-time screen, choose "Set up bookings", then "Save availability". From then on the page shows requests you can view, accept, decline and undo, and Home fills in with them.
- **Unsaved changes:** change the weekly hours, then use a link, the Pricing tab or the browser's Back button.
- **Sign out:** open the account card at the bottom of the sidebar.

### Demo controls

Add `?demo=1` to any dashboard URL, for example `/dashboard/bookings?demo=1`, to get a **Demo** button. It lets you:

- move the mock clock to 10 minutes before the next call, during it or after it, to see the join states and the call pop-up (the pop-up appears on dashboard pages other than Bookings)
- show the first-time Bookings screen again
- reset the demo data

The app runs on a fixed "now" of **Monday, October 5, 2026, 1:45 PM**, so countdowns and dates match the design.

## Backend

### Accounts (stored in Postgres)

| Route | Methods | What it does |
| --- | --- | --- |
| `/api/auth/lookup` | `POST` | Does this email have an account? |
| `/api/auth/signup`, `login`, `logout` | `POST` | Create an account, log in, log out |
| `/api/auth/otp` | `POST` | Verify the code and sign the mobile number's account in |
| `/api/auth/username` | `POST` | Is the username free? Suggests others if not |
| `/api/auth/profile`, `site` | `PUT` | Save the name, username and photo, and the website's colour and font |
| `/api/auth/me` | `GET` | The signed-in account |

- Passwords are stored as salted scrypt hashes.
- The session is a random token in an `httpOnly`, `SameSite=Lax` cookie (`Secure` over HTTPS) that lasts 30 days. The database holds only a hash of it, and logging out deletes it.
- Request bodies are validated with Zod, queries use parameters, and database errors are not shown to the browser.

### Demo APIs (nothing is stored)

| Route | Methods | What it does |
| --- | --- | --- |
| `/api/auth/reset` | `POST` | Accepts a password reset request; no email is sent |
| `/api/avatar` | `POST` | Checks the photo's type and size |
| `/api/availability` | `GET`, `PUT` | Returns the starting hours; validates a save (no overlapping or reversed times) |
| `/api/bookings` | `GET`, `POST` | Returns the starting requests and calls; checks accept, decline, cancel and undo |

Availability and bookings are saved in the browser's `localStorage`, so visitors of the live demo cannot change each other's sample data. If a save or a booking change fails, the app says so and keeps the earlier state.

## Screens

| Route | What is there |
| --- | --- |
| `/` | Lo-fi landing page |
| `/?auth=email`, `phone`, `password`, `reset`, `inbox`, `signup`, `otp`, `profile` | Sign-in and sign-up steps in a modal over the landing page |
| `/onboarding/website` | Website preview with colour and font choices |
| `/dashboard` | Home: totals, requests waiting for a reply and upcoming calls |
| `/dashboard/bookings` | First-time screen, then requests, next call and upcoming calls, with the request drawer and decline and cancel dialogs |
| `/dashboard/bookings/availability` | Weekly hours, copy hours, unavailable days, booking rules |
| `/dashboard/bookings/past` | Placeholder |
| `/dashboard/messages` | Greeting over grey placeholder cards, as drawn behind the call pop-ups |
| Other sidebar items | Placeholders |

`/dashboard/*` and `/onboarding/*` redirect to the sign-in modal when you are signed out. The redirect runs in the browser after asking the server about the session; the pages hold no private data of their own, and the routes that change an account check the session on the server.

## Screenshots

### Desktop (1440 px)

| | |
| --- | --- |
| Landing<br><img src="docs/screenshots/landing-desktop.png" width="420" alt="Landing page"> | Sign in<br><img src="docs/screenshots/sign-in-desktop.png" width="420" alt="Sign-in modal"> |
| Profile setup<br><img src="docs/screenshots/profile-desktop.png" width="420" alt="Profile setup"> | Website preview<br><img src="docs/screenshots/website-builder-desktop.png" width="420" alt="Website preview"> |
| Home<br><img src="docs/screenshots/home-desktop.png" width="420" alt="Dashboard home"> | Bookings, first time<br><img src="docs/screenshots/bookings-intro-desktop.png" width="420" alt="First-time bookings screen"> |
| Bookings<br><img src="docs/screenshots/bookings-desktop.png" width="420" alt="Bookings page"> | Request details<br><img src="docs/screenshots/request-details-desktop.png" width="420" alt="Request details drawer"> |
| Availability<br><img src="docs/screenshots/availability-desktop.png" width="420" alt="Availability page"> | |

### Mobile (375 px)

<p>
<img src="docs/screenshots/landing-mobile.png" width="190" alt="Landing page on a phone">
<img src="docs/screenshots/sign-in-mobile.png" width="190" alt="Sign-in modal on a phone">
<img src="docs/screenshots/profile-mobile.png" width="190" alt="Profile setup on a phone">
<img src="docs/screenshots/website-builder-mobile.png" width="190" alt="Website preview on a phone">
</p>
<p>
<img src="docs/screenshots/home-mobile.png" width="190" alt="Dashboard home on a phone">
<img src="docs/screenshots/bookings-intro-mobile.png" width="190" alt="First-time bookings screen on a phone">
<img src="docs/screenshots/bookings-mobile.png" width="190" alt="Bookings page on a phone">
<img src="docs/screenshots/request-details-mobile.png" width="190" alt="Request details on a phone">
<img src="docs/screenshots/availability-mobile.png" width="190" alt="Availability page on a phone">
</p>

## Decision notes

### Responsive behaviour

The design has desktop frames only, so the smaller layouts are my own. The 1440 px layout follows the frames.

- Below 1024 px the sidebar becomes a drawer behind a menu button.
- Below 1280 px the availability side cards move under the weekly hours.
- On phones, stat cards sit two to a row and each day's hours stack.

I checked the screens at 375, 768, 1024 and 1440 px for sideways overflow.

### Where the frames disagree with each other

- **Bookings header area:** the landing frames draw the stat cards, while the request-panel and decline frames draw the Brands/Fans toggle in their place. The page has both.
- **Sidebar:** some availability frames draw a shorter sidebar. The full one is used everywhere.
- **Availability header:** some frames show "Availability" without tabs, others "Availability & pricing" with tabs. The tabbed version is used everywhere, so content sits lower than in the first group.
- **Request cards:** the fan's message is shown on every card, although one bookings frame omits it.
- **Summary tiles** ("Needs your response", "Upcoming this week", "Earned") appear only after you accept or decline a request.
- **Portraits** show on request cards and upcoming calls, although some frames draw initials.
- **Barter collaborations card:** drawn in one availability frame, shown in every availability state.
- **Home:** the only Figma frames with this greeting (C51, C51b) show grey blocks and are labelled "Any page". Home shows real details in the same layout, designed with the booking components, and the grey version is on Messages.

### Intentionally different from the frames

- A typo is fixed: "GET STARTED · 2 STEPS · 1 OPTIONAL".
- The sidebar shows the signed-in user, not the name drawn in the frames.
- Only dates before the demo "now" are greyed out in the calendar; the frame greys through October 11.
- Countdowns and counts come from the app's data, so they can differ from the frames' sample values.
- The booked-call warning also counts two calls from its frame (Ananya Rao on October 21 and Mamaearth on October 22), which are not in the Upcoming list.
- "Save availability" stays disabled until something changes. It is also active before the first save, and while you edit hours, copy them or add days off, as the frames draw it. Saving with the hours editor open includes the range in it.
- Cancelling calls asks for confirmation and offers Undo.

### Not in the design, so kept minimal

- **Pricing tab, Past calls and other sidebar sections:** placeholders.
- **Brand calls:** the Brands tab and "Schedule a brand call" say they are not part of the demo, as no frame draws what they open.
- **Call room and public booking page:** the Join, Open and "Preview booking page" buttons say they are not part of the demo.
- **Messages I wrote:** the accept confirmation, the wrong-file-type error and the messages for a failed save or booking change.

### Assets and fonts

- Geist throughout, with Manrope for the sidebar's website pill, account card and initials, as in the design file.
- Portraits were extracted from a PDF export of the design.
- The photos in the website preview are 1x crops from the frames, so they are a little soft on high-density screens.

## Known limitations

- Google and Apple sign-in buttons do nothing.
- No email or SMS is sent, and no payment is processed. The password reset screens do not change the password.
- Login attempts are not rate limited.
- Availability and bookings are not saved to the account: they stay in one browser and start afresh when a different account signs in on it.

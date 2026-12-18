# Creators.app

A responsive implementation of the Creators.app Figma design. It covers two flows:

1. **Registration and login:** sign in or sign up with email or mobile number, password reset, verification code, profile setup with photo cropping, and a first look at your website.
2. **Bookings:** call requests from fans and brands, upcoming calls and join states, and weekly availability.

There is no real backend or database. Next.js route handlers mock the APIs, and the browser keeps your data (see [Mock APIs](#mock-apis)).

- **Live demo:** _added after deployment_
- **Repository:** <https://github.com/devUbaid/creators-app>

## Stack

- Next.js 16 (App Router) with TypeScript
- Tailwind CSS 4, with the design tokens in [`app/globals.css`](app/globals.css)
- `next/font` and `next/image`
- React Hook Form and Zod for forms
- Zustand for state (persisted to `localStorage`)
- Phosphor icons, as used in the design file
- No UI component library; the components are in [`components/ui`](components/ui)

## Run it locally

Requires Node.js 20.19+, 22.13+ or 24+.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

The demo credentials work without any configuration. To change them, copy `.env.example` to `.env.local` and edit the values.

```bash
npm run build && npm start   # production build
npm run lint
```

## Demo guide

### Accounts and test values

| What | Value |
| --- | --- |
| Existing account | `aanya@example.com` / `Creators@123` |
| Verification code (mobile sign-up) | `123456` |
| Taken username | `aanya` |

### Things to try

- **Log in:** enter the existing email, then the password. "Forgot password?" walks through the reset screens. No email is sent.
- **Sign up with email:** enter any other email and create a password of 8+ characters with a letter, a number and a symbol. Then set up your profile and website.
- **Sign up with mobile:** choose "Use Mobile Number", enter any 10 to 13 digit number, then the code above.
- **Username taken:** type `aanya` on the profile step to see the error and suggestions.
- **Upload failure:** use an image whose file name contains `fail`, for example `fail.png`.
- **Invalid file:** use a file over 5 MB, or one that is not a PNG or JPG.
- **Bookings:** open **Bookings** for the first-time screen, choose "Set up bookings", then "Save availability". From then on the page shows requests you can view, accept, decline and undo.
- **Unsaved changes:** change the weekly hours, then use a link, the Pricing tab or the browser's Back button.
- **Sign out:** open the account card at the bottom of the sidebar.

### Demo controls

Add `?demo=1` to any dashboard URL, for example `/dashboard/bookings?demo=1`, to get a **Demo** button. It lets you:

- move the mock clock to 10 minutes before the next call, during it or after it, to see the join states and the call pop-up (the pop-up appears on dashboard pages other than Bookings)
- show the first-time Bookings screen again
- reset the demo data

The app runs on a fixed "now" of **Monday, October 5, 2026, 1:45 PM**, so countdowns and dates match the design.

## Mock APIs

| Route | Methods | What it does |
| --- | --- | --- |
| `/api/auth/*` | `POST` | Email lookup, login, sign-up, verification code, password reset and username check |
| `/api/avatar` | `POST` | Checks the photo's type and size |
| `/api/availability` | `GET`, `PUT` | Returns the starting hours; validates a save (no overlapping or reversed times) |
| `/api/bookings` | `GET`, `POST` | Returns the starting requests and calls; checks accept, decline, cancel and undo |

The handlers validate requests but store nothing, so visitors of the live demo cannot change each other's data. The saved state lives in the browser's `localStorage`, and the app starts from the same seed data that the `GET` routes return. If a save or a booking change fails, the app says so and keeps the earlier state.

## Screens

| Route | What is there |
| --- | --- |
| `/` | Lo-fi landing page |
| `/?auth=email`, `phone`, `password`, `reset`, `inbox`, `signup`, `otp`, `profile` | Sign-in and sign-up steps in a modal over the landing page |
| `/onboarding/website` | Website preview with colour and font choices |
| `/dashboard` | Home: greeting over placeholder cards, where the call pop-ups appear |
| `/dashboard/bookings` | First-time screen, then requests, next call and upcoming calls, with the request drawer and decline and cancel dialogs |
| `/dashboard/bookings/availability` | Weekly hours, copy hours, unavailable days, booking rules |
| `/dashboard/bookings/past` | Placeholder |
| `/dashboard/messages` and other sidebar items | Placeholders |

`/dashboard/*` and `/onboarding/*` redirect to the sign-in modal when you are signed out. This guard runs in the browser, which is enough for a mock session but is not real access control.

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
- **Home:** the pop-up frames highlight "Bookings" in the sidebar behind the Home page; the app highlights "Home".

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
- No email or SMS is sent, and no payment is processed.
- Data lives in one browser's `localStorage`; there is no database.

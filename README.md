# Ummah Academy

A responsive, Arabic-first academy website built with React 19, TypeScript, and Vite. Includes local fonts, RTL layouts, program filtering and details, monthly pricing cards, a custom study-plan builder, accessible dialogs, FAQs, and a Facebook booking handoff.

## Noor chatbot

Noor is the academy's Arabic/English browser-based guide, opened with **Ask Noor / اسأل نور**. It answers course, pricing, teacher, children, scheduling and free-trial questions from existing site content, offers course buttons, and opens the existing booking form with the selected course. Visitors can also contact the team on Facebook. Unknown questions receive an explicit fallback.

This is a local, rule-based chatbot, without a generative AI service or API key. Chat messages stay in React memory, survive closing/reopening the panel, and clear on reset, reload or language navigation. No messages are sent or stored remotely. Booking still requires the visitor to review and send their request themselves.

`src/NoorChat.tsx` contains the accessible chat panel; `src/noor.ts` contains question routing and answers; `src/noor.css` contains responsive styles. Run `node scripts/test-noor.mjs` to verify bilingual routing and pricing.

## Development

```sh
npm install
npm run dev
```

```sh
npm run typecheck
npm run build
npm run preview
```

## Content and implementation

- `src/data.ts`: course descriptions, monthly pricing packages, FAQs, and the academy's supplied Facebook URL.
- `src/content.ts`: original headings, paragraphs, navigation, calls to action, and highlights recovered from the supplied HTML without rewriting them.
- `src/english.ts`: English translations of the original Arabic content and interface.
- `src/language.tsx`: shared language state and the EN/AR sliding toggle. Arabic is the default; the visitor's choice is saved in local storage. Switching updates content, document language, text direction, title, and description, including programs, pricing, FAQs, and booking requests.
- `src/App.tsx`: page sections and interaction state.
- `src/components.tsx`: brand, ornaments, accessible native dialogs, and booking flow.
- `src/styles.css`: responsive layouts, design tokens, focus styles, and reduced-motion support.
- `public/images/quran.jpg`: locally hosted Quran photograph from Unsplash, sourced from https://images.unsplash.com/photo-1609599006353-e629aaabfeae.
- `public/images/ummah-logo.jpeg`: the user's supplied Ummah logo, used in the header, footer, and browser icon. CSS frames the original image to avoid excess white space at navigation size.

The supplied HTML ended during the Ijazah course card. The rebuild completes the remaining program content and the sections linked by its navigation. The academy's identity now uses the logo image supplied by the user.

## Source review

- Inline event handlers referenced functions absent from the supplied snippet. React state now owns menus, dialogs, filters, and booking.
- Tailwind was loaded and configured at runtime from a CDN. Vite now produces compiled CSS and JavaScript, with strict TypeScript checks.
- The source used `ummah-200` utility classes without defining that color. Shared CSS design tokens replace the incomplete palette.
- The original logo file was missing, and the document was truncated without the remaining sections or closing markup. The new page is complete and uses the subsequently supplied Ummah logo.
- Accessible dialog behavior, keyboard dismissal, visible focus styles, reduced-motion support, form validation, and responsive layouts are now implemented explicitly.

## Booking and pricing

Booking prepares an Arabic or English message in the browser, with an option to edit the form details. The final **Copy request and open Messenger** action copies the message and opens `https://m.me/61556695183429`, using the page ID resolved from the academy's supplied Facebook share link. An alternative **Copy request and open Facebook page** action copies the same message and opens the academy's page; visitors choose **Message**, then paste and send the request. They can also follow the page and interact with its posts themselves. All site Facebook links use the direct page address, `https://www.facebook.com/profile.php?id=61556695183429`. Messenger handles app opening or its web/login fallback. A separate copy button and selectable message remain available if clipboard access fails. No request is sent automatically, no personal data is persisted, and no reservation is confirmed by the website.

The pricing cards offer 4, 8, or 12 monthly 30-minute lessons for USD 24, 48, or 72, respectively (USD 6 per lesson). The hero and each card show USD 8 struck through beside USD 6 and a limited-time label. Each card includes its supplied features and opens a free-trial request with the correct package, price, lesson count, and duration. The balanced package is visually highlighted. No checkout or automatic paid subscription is created.

The expandable custom-plan builder retains the 30/45/60-minute duration options. Prices for 45- and 60-minute lessons are confirmed separately with the academy; they are not extrapolated from the 30-minute packages. A selected package's trial request keeps its duration fixed at 30 minutes.

## Deployment

`npm run build` produces a static `dist/` folder suitable for a static host. `.openai/hosting.json` contains the private Sites deployment configuration. The photo, icon, and fonts are hosted with the site; external visitor navigation leads to the academy's Facebook page or Messenger conversation.

# Marathi wedding invitation

Run `npm ci` and `npm run dev` to preview. Run `npm run build` for the production files in `dist`. With the dev server on port 5173 and Chrome installed, `npm test` captures the twelve sections and checks five screen widths.

## Family configuration

Edit `src/weddingConfig.ts` to replace the bracketed names, sample photographs, ceremony details and media. Supply the wedding timestamp with the IST offset, for example `YYYY-MM-DDTHH:mm:ss+05:30`. The countdown shows dashes until a date is supplied. Set the family’s verified Maps link and embed URL. Until then the map illustration opens an address search. Share and QR actions use the current site URL unless overridden. The PDF action opens the print layout when no PDF file is configured.

The opening artwork was generated for this invitation. Supporting images are sample details from the supplied design reference. The invitation includes a scratch-to-reveal greeting and uses the supplied `public/sar-sukhachi-shravani.mp3` track, configured in `src/weddingConfig.ts`.

## Supabase

Run `supabase.sql` once in a new Supabase project. Copy `.env.example` to `.env.local` and fill in the project URL and **publishable** key. Restart the dev server. The forms confirm success only after the database accepts an insert.

Create an admin account in Supabase Authentication. Assign `{"wedding_admin":true}` to its **app_metadata** using a trusted server-side admin tool. Sign in at `/admin` to view responses and moderate wishes. Public visitors can read approved wishes. RSVP records are available to administrators.

## Hosting

Import the project into Vercel as a Vite application and supply the two public Supabase environment variables. The included Vercel configuration serves the admin route on direct navigation. Set the confirmed public domain in the wedding configuration if sharing should always use that canonical URL.

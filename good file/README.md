# Greenfil Services Limited website

Next.js 16, TypeScript, Tailwind CSS 4. Built from the approved Figma designs.

## Run it
```bash
npm install
cp .env.example .env.local      # then fill in the values
npm run dev                     # http://localhost:3000
npm run build && npm start      # production check
```

## Deploy on Vercel
1. Push this folder to a GitHub repository and import it in Vercel.
2. Add the variables from `.env.example` in Vercel > Settings > Environment Variables.
3. Deploy, then add the domain in Vercel > Domains.

## How enquiries work
The form posts to `/api/enquiry`, which validates the data, blocks bots (hidden spam field and a rate limit) and emails the enquiry to `ENQUIRY_TO_EMAIL` through Resend. The visitor's address is the reply-to, so you can answer directly.
Afterwards the visitor lands on `/enquiry/sent`, which has a "Send these details on WhatsApp" button that opens WhatsApp with the enquiry already written. WhatsApp cannot be sent automatically without the paid WhatsApp Business API, so the visitor taps send.
Without `RESEND_API_KEY` enquiries are only printed to the console in development and rejected in production, so set it before launch.

## Where to edit things
- Text, phone numbers, addresses, products, projects, FAQs: `src/lib/content.ts`
- Photos: `public/images/photos/NN.jpg` (keep the file names). Where each is used: `src/lib/images.ts` and the `photo:` fields in `content.ts`
- Colours and type scale: `src/app/globals.css`
- Hero speed: `interval` and `fade` on `HeroCarousel` in `src/app/page.tsx` (2 to 5 seconds)

## Confirm before launch
1. Which phone number is on WhatsApp (`NEXT_PUBLIC_WHATSAPP_NUMBER`).
2. Several project photos (Wawa, Osogbo, Top Crowns, Lekki, Magboro, Ikorodu) are matched by appearance. Replace them with the real photo of each project.
3. Product photos for household biogas, the biodigester and industrial systems are stand-ins. The biodigester drawing from the Figma file is not included.
4. The photos are small phone copies. Replace them with original camera files for sharper results.
5. Performance claims (35 years, 50-70% cheaper, 24 and 48 hours, WHO/EPA design guidelines) come from the company profile. The owner must be able to support them.
6. Add a privacy notice if enquiry data will be kept.

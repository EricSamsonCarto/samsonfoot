# To-do (Eric)

## 1. Google Search Console (do first, 15 minutes)

The site doesn't show up in Google yet, not even for its own name (check by searching `site:samsonfoot.com`). This gets it indexed and shows what people search to find it.

- [ ] https://search.google.com/search-console → **Add property → Domain** → `samsonfoot.com`
- [ ] Add the TXT record it gives you in Netlify (**Domains → samsonfoot.com → DNS settings → Add new record**), then **Verify**
- [ ] **Sitemaps** → submit `sitemap-index.xml`
- [ ] **URL inspection** on the homepage → **Request indexing**
- [ ] https://www.bing.com/webmasters → **Import from Google Search Console** (Bing also feeds DuckDuckGo and Yahoo)

## 2. Google Business Profile (once Dad makes you a manager)

- [ ] Website `https://samsonfoot.com/`, hours Tue–Thu 9–5, phone 207-458-1809
- [ ] Appointment link `https://samsonfoot.com/contact/`
- [ ] Services: heel pain and plantar fasciitis, bunions, ankle sprains, diabetic foot care, Achilles tendon, hammertoes, flat feet, neuromas, calluses and corns, foot and ankle surgery
- [ ] Description: podiatrist and board-certified foot and ankle surgeon in Oakland, direct care, serving Waterville and central Maine
- [ ] Add the office photos Dad sends
- [ ] Get the review QR code for Dad's checkout sign and cards (**Ask for reviews**)
- [ ] No keywords in the business name (Google suspends listings for it), and change one core detail (name, address, category) at a time

## 3. Directory profiles

They copy his NPI record (now fixed) and will update on their own eventually. Claiming them is faster and adds the website link. Some will want his NPI number or a verification call to the office.

- [ ] Healthgrades: https://www.healthgrades.com/physician/dr-richard-samson-34r4m
- [ ] Sharecare: https://www.sharecare.com/doctor/dr-richard-t-samson (shows Waterville and 207-872-6010)
- [ ] Everyday Health: https://www.everydayhealth.care/providers/775104/dr-richard-t-e-samson-dpm (old address)
- [ ] Vitals: https://www.vitals.com/doctors/richard-samson-s0teur
- [ ] MediFind: https://www.medifind.com/doctors/richard-t-samson/11075677 (lists him as a general surgeon)
- [ ] Yelp: https://biz.yelp.com
- [ ] Apple Business Connect: https://businessconnect.apple.com (Apple Maps and Siri)
- [ ] Bing Places: https://www.bingplaces.com (imports from Google)

## 4. Contact form (decide before moving to Cloudflare)

Netlify Forms isn't covered by a HIPAA BAA, and it stops working once the site leaves Netlify.

- **A. A form service that signs a BAA (recommended).** First ask Dad whether his records or billing system has a patient portal or online intake (Tebra does); that's already covered. Otherwise compare Jotform (BAA on Gold and up), Hushmail for Healthcare and IntakeQ, and get the BAA in writing.
- **B. Free:** a small Cloudflare Worker that emails each message to the office, with Turnstile to block spam. No BAA, same as today, so the "no medical details" note stays.
- **C. No form:** phone and fax only.

## 5. Move to Cloudflare

Same domain and page addresses, so rankings and listings carry over, and Netlify keeps serving the site until the nameservers switch. Use **Workers** (Cloudflare's pick for new sites), not Pages. The free plan covers it.

**Repo (Claude can do this)**

- [ ] A 404 page, plus `wrangler.jsonc` with assets `./dist` and `"not_found_handling": "404-page"`
- [ ] The new contact form from section 4
- [ ] In `public/_headers`: `Strict-Transport-Security: max-age=31536000` (Netlify sends it today) and long caching for `/_astro/*`

**Cloudflare**

- [ ] **Workers & Pages → Create → Import a repository**. Build `npm run build`, deploy `npx wrangler deploy`, variable `NODE_VERSION` = `24`
- [ ] Test the `*.workers.dev` address: every page, the map, the form, and `/nope/` (should show the 404 page)
- [ ] **Add a domain** → samsonfoot.com → Free plan. Check that the Search Console TXT record came across; there's no email or anything else to copy.

**Switch**

- [ ] Hover → samsonfoot.com → **Nameservers**: replace Netlify's with the two Cloudflare gives you. Netlify keeps serving until the change spreads (up to 24 hours).
- [ ] When Cloudflare shows **Active**: Worker → **Settings → Domains & Routes** → add `samsonfoot.com` and `www.samsonfoot.com`
- [ ] **Rules → Redirect Rules** → "Redirect from WWW to root" template (301), and **SSL/TLS → Edge Certificates → Always Use HTTPS**
- [ ] Check:
  - `http` → `https` and `www` → bare domain, both 301
  - `/office` → `/office/`
  - a made-up page returns 404
  - `curl -I` shows the headers from `_headers`
  - a test form message arrives

**Transfer the domain from Hover (once it's Active)**

- [ ] Hover: turn off **Transfer Lock** and copy the **Authorization Code**
- [ ] Cloudflare: **Domain Registration → Transfer Domains** → paste the code. You pay for one extra year at cost.
- [ ] Approve Hover's transfer email to finish faster; otherwise it completes in about 5 days

**Clean up**

- [ ] After 1–2 weeks without problems, delete the Netlify site and remove the domain from Netlify
- [ ] Watch Search Console's **Pages** report for a few weeks

**SEO risk:** Google sees addresses and pages, so if both stay the same the move is invisible. What would hurt:
- missing pages answering "200 OK" (the 404 setup prevents it)
- `www` or `http` not redirecting, which gives Google two copies of the site
- days of downtime
- renaming pages during the move

Leave Cloudflare's bot and firewall settings at their defaults so Google's crawler gets through.

## 6. Google Ads (later, optional)

- [ ] Wait 4–6 weeks after Search Console is running, and check it first
- [ ] Create the account under Dad's (or the business's) Google login with you as admin, linked to the Business Profile
- [ ] Count phone calls as results. Don't put Google's tracking tag on the site: it's a HIPAA risk on a medical contact form, and Google bans health remarketing anyway.
- [ ] Put "direct pay, no insurance needed" in the ad text

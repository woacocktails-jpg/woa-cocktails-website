# WOA 2.0 — market landing pages

This draft adds two evergreen, English-language pages for each planned market. The production site is unchanged until the branch is merged and deployed.

| Market | Bartending | Mixology |
| --- | --- | --- |
| Chicago | /chicago/ | /chicago/mixology-classes/ |
| San Francisco | /san-francisco/ | /san-francisco/mixology-classes/ |
| Los Angeles | /los-angeles/ | /los-angeles/mixology-classes/ |
| Boston | /boston/ | /boston/mixology-classes/ |
| Austin | /austin/ | /austin/mixology-classes/ |
| Dallas | /dallas/ | /dallas/mixology-classes/ |
| Houston | /houston/ | /houston/mixology-classes/ |

## Editing the pages

- `src/data/expansion-markets.ts`: individual page headlines, editorial content, use cases, local service areas, image selection, FAQs, and layout choices. Each page has four unique existing WOA portfolio photos. None is represented as a completed booking in the new city.
- `src/components/ExpansionMarketPage.astro`: consistent WOA palette, fonts, navigation, responsive editorial layouts, service scope and CTAs.
- The English site footer links each market to its bartending page. Paired service pages link to each other.
- CTA links on the 14 pages (including navigation and footer contact actions) open the dedicated expansion form, Tally `1WE98Q`, in an on-page dialog with a standalone link and a direct-email fallback. Only these pages use the new form; NYC and Miami retain Tally `2ERkDj`. City and service are passed as `city` and `service` query parameters. The live form contains both services and all seven cities; visitors currently select them manually until corresponding hidden fields/default answers are configured in Tally.
- A confirmed Tally submission from the embedded expansion form emits the existing consent-gated `woa_lead_submit` event with the form ID and landing-page city/service; no response contents are sent to analytics. Verify the GTM/Ads conversion configuration separately.
- English-only pages omit a Spanish alternate and language switch until translations exist. Their canonical URLs, titles, descriptions, share images, Service structured data and sitemap use the existing Astro site conventions.

## Before production release

- Confirm staffing coverage, local services, event alcohol/venue and insurance requirements, and founder/instructor availability by market.
- Confirm pricing, booking minimums, travel charges and notice period internally. New market pricing is quoted per event; the draft does not promise full-service mobile bars or individual hands-on workshops.
- The published expansion Tally form has been checked for both services and all seven cities. If preselection is desired, configure hidden fields named exactly `city` and `service` and use them as default answers for the dropdown and multiple-choice blocks respectively. Test after publishing the form settings. Verify notification delivery and the conversion upon a real or approved test inquiry; no real test inquiry was submitted.
- Review image selections and the 14 pages in the Vercel preview if available. The gallery uses existing site photography; city-specific photography can be substituted as it becomes available.
- Confirm whether to translate the new pages and update nationwide wording on the homepage and main service/pricing pages before launch.

## Local review

Run `npm ci` then `npm run build` and `npm run preview`. The main-site build and existing pricing guard passed; the 14 pages were visited at 1440 px and 390 px widths in Chromium, including image loading, FAQ expansion, canonical URLs and paired service links.

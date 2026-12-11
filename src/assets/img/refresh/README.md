# WOA refresh photography

Add the approved WOA photos to this folder using the WebP filenames below.
The build uses the current WOA image in each slot until its replacement exists.
Astro generates responsive WebP variants from these source files.

| File | Placement | Crop to review |
| --- | --- | --- |
| `home-hero.webp` | Homepage hero | Full bleed with text over the image, including on narrow screens |
| `mixology-classes.webp` | Classes hero and homepage service card | Tall hero and wide card |
| `miami-hero.webp` | Miami hero | Split desktop hero and 4:5 mobile crop |
| `miami-staffing.webp` | Miami Bartending & Staffing card | 16:10 crop with the WOA team in service |
| `miami-full-service-mobile-bar.webp` | Miami Full-Service Mobile Bar card | 16:10 crop with the complete bar setup visible |
| `miami-mojito-cart.webp` | Miami Mojito Cart card | 16:10 crop of a WOA bartender handling a mint-garnished cocktail |
| `bartending-staffing.webp` | Homepage staffing card and Staffing closing banner | Wide card and full-width banner |
| `full-service-mobile-bar.webp` | Mobile Bar setup feature and homepage service card | Tall feature and wide card |
| `bar-consulting.webp` | Consulting feature on Brand & Hospitality Experiences | Editorial feature crop |

Set English and Spanish descriptions of the supplied photos in `src/data/refresh-photos.ts`
for the Miami hero, Classes hero, Mobile Bar feature, and Consulting feature.
The Miami Bar Rentals card keeps its existing photograph.
The homepage hero, service card images, and Staffing closing banner use empty alt
text because the surrounding copy already identifies the content.

Add approved Ripmart and ilili marks as `public/client-logos/ripmart.webp` and
`public/client-logos/ilili.webp`. Match the presentation of the existing marks.
Their readable names already appear on both homepages.

# WOA refresh photography

Add the approved WOA photos to this folder using the WebP filenames below.
The build uses the current WOA image in each slot until its replacement exists.
Astro generates responsive WebP variants from these source files.

| File | Placement | Crop to review |
| --- | --- | --- |
| `home-hero.webp` | Homepage hero | Full bleed with text over the image |
| `home-hero-mobile.webp` | Homepage hero on phones | Square crop from the same original that keeps both cocktails visible |
| `home-mixology-classes.webp` | Homepage Mixology Classes card | Wide crop of the corporate workshop and mixing stations |
| `mixology-classes.webp` | Classes hero | Tall composition with the bartender and cocktail pour |
| `miami-hero.webp` | Miami hero | Split desktop hero and 4:5 mobile crop |
| `miami-staffing.webp` | Miami Bartending & Staffing card | 16:10 crop with the WOA team in service |
| `miami-full-service-mobile-bar.webp` | Optional Miami-only Full-Service Mobile Bar image | 16:10 crop. The card currently uses the same photo as the Mobile Bar setup feature |
| `miami-mojito-cart.webp` | Miami Mojito Cart card | 16:10 crop focused on the bartender zesting lime over an iced highball |
| `home-bartending-staffing.webp` | Homepage staffing card | Wide crop of the bartender preparing a cocktail in front of guests |
| `bartending-staffing.webp` | Staffing closing banner | Full-width banner |
| `full-service-mobile-bar.webp` | Mobile Bar setup feature and Miami Full-Service Mobile Bar card | Tall feature and wide card |
| `brand-experiences-hero.webp` | Brand & Hospitality Experiences hero, Bar Takeovers panel | Keep the glass and the bartender’s hand in view |
| `bar-consulting-hero.webp` | Brand & Hospitality Experiences hero, Bar Consulting panel | Keep the highball in view beneath the heading |
| `bar-consulting.webp` | Consulting feature on Brand & Hospitality Experiences | Editorial feature crop |

Keep English and Spanish descriptions current in `src/data/refresh-photos.ts`.
The Staffing closing banner is a decorative background. The Miami Bar Rentals card
keeps its existing photograph.

Add approved Ripmart and ilili marks as `public/client-logos/ripmart.webp` and
`public/client-logos/ilili.webp`. Match the presentation of the existing marks.
Their readable names already appear on both homepages.

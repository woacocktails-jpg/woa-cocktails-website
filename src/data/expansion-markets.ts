// Market-specific editorial copy and existing WOA image selections.
// Each English city/service page references four unique source photos.
import type { ImageMetadata } from 'astro';
import photo0 from '../assets/img/staff-shake.jpg';
import photo1 from '../assets/img/new-york-full-bar.webp';
import photo2 from '../assets/img/staff-jeimy.webp';
import photo3 from '../assets/img/mb-solana.jpg';
import photo4 from '../assets/img/class-hero.webp';
import photo5 from '../assets/img/class-guest.webp';
import photo6 from '../assets/img/hero-bridge.jpg';
import photo7 from '../assets/img/founder-hector.jpg';
import photo8 from '../assets/img/refresh/home-bartending-staffing.webp';
import photo9 from '../assets/img/mb-hero-puma.webp';
import photo10 from '../assets/img/refresh/brand-experiences-hero.webp';
import photo11 from '../assets/img/ny-promo-indoor.jpg';
import photo12 from '../assets/img/refresh/mixology-classes.webp';
import photo13 from '../assets/img/class-corporate.webp';
import photo14 from '../assets/img/cocktail-beet-pom.webp';
import photo15 from '../assets/img/refresh/bar-consulting-hero.webp';
import photo16 from '../assets/img/bx-takeover-present.jpg';
import photo17 from '../assets/img/miami/custom-cocktail.webp';
import photo18 from '../assets/img/miami-couple.jpg';
import photo19 from '../assets/img/new-york-residential.webp';
import photo20 from '../assets/img/svc-class.jpg';
import photo21 from '../assets/img/class-brand.webp';
import photo22 from '../assets/img/refresh/bar-consulting.webp';
import photo23 from '../assets/img/cocktail-pomegranate.jpg';
import photo24 from '../assets/img/refresh/miami-staffing.webp';
import photo25 from '../assets/img/ev-opening-wine.webp';
import photo26 from '../assets/img/miami/staffing.webp';
import photo27 from '../assets/img/gal-rooftop-portrait.jpg';
import photo28 from '../assets/img/refresh/bartending-staffing.webp';
import photo29 from '../assets/img/gal-rooftop-bartender.jpg';
import photo30 from '../assets/img/hero-pour.jpg';
import photo31 from '../assets/img/cocktail-hector-mocktail.webp';
import photo32 from '../assets/img/mb-lobby-shake.jpg';
import photo33 from '../assets/img/bx-takeover-shake.jpg';
import photo34 from '../assets/img/svc-popup.jpg';
import photo35 from '../assets/img/miami/mint-cocktail.webp';
import photo36 from '../assets/img/bx-takeover-popup.webp';
import photo37 from '../assets/img/miami/outdoor-event.webp';
import photo38 from '../assets/img/cocktail-sunset-marg.webp';
import photo39 from '../assets/img/founder-fabio.jpg';
import photo40 from '../assets/img/refresh/miami-hero.webp';
import photo41 from '../assets/img/mb-wedding-cane.jpg';
import photo42 from '../assets/img/miami/drink-service.webp';
import photo43 from '../assets/img/cocktail-ruby.jpg';
import photo44 from '../assets/img/founders-cheers.jpg';
import photo45 from '../assets/img/cocktail-woa-classic.webp';
import photo46 from '../assets/img/miami-sunset.jpg';
import photo47 from '../assets/img/miami/mojito.webp';
import photo48 from '../assets/img/ev-happyhour-bar.webp';
import photo49 from '../assets/img/mb-team-brick.jpg';
import photo50 from '../assets/img/refresh/miami-gallery-welcome-service.webp';
import photo51 from '../assets/img/new-york-mocktail-service.webp';
import photo52 from '../assets/img/new-york-cocktails.webp';
import photo53 from '../assets/img/miami/coconut-service.webp';
import photo54 from '../assets/img/refresh/miami-mojito-cart.webp';
import photo55 from '../assets/img/bx-takeover-menu.jpg';

export type ExpansionService = 'bartending' | 'mixology';
export type Photo = { src: ImageMetadata; alt: string };
export type ExpansionPage = {
  layout: 'split' | 'reverse' | 'wide'; gallery: 'trio' | 'feature' | 'strip';
  headline: string; subheading: string; intro: string; section: string;
  hero: [string, string]; cards: [string, string, string, string][];
  question: string; answer: string;
};
export type ExpansionMarket = {
  slug: string; city: string; state: string; areas: string;
  bartending: ExpansionPage; mixology: ExpansionPage;
};
const photos: Record<string, ImageMetadata> = {
  "staff-shake.jpg": photo0,
  "new-york-full-bar.webp": photo1,
  "staff-jeimy.webp": photo2,
  "mb-solana.jpg": photo3,
  "class-hero.webp": photo4,
  "class-guest.webp": photo5,
  "hero-bridge.jpg": photo6,
  "founder-hector.jpg": photo7,
  "refresh/home-bartending-staffing.webp": photo8,
  "mb-hero-puma.webp": photo9,
  "refresh/brand-experiences-hero.webp": photo10,
  "ny-promo-indoor.jpg": photo11,
  "refresh/mixology-classes.webp": photo12,
  "class-corporate.webp": photo13,
  "cocktail-beet-pom.webp": photo14,
  "refresh/bar-consulting-hero.webp": photo15,
  "bx-takeover-present.jpg": photo16,
  "miami/custom-cocktail.webp": photo17,
  "miami-couple.jpg": photo18,
  "new-york-residential.webp": photo19,
  "svc-class.jpg": photo20,
  "class-brand.webp": photo21,
  "refresh/bar-consulting.webp": photo22,
  "cocktail-pomegranate.jpg": photo23,
  "refresh/miami-staffing.webp": photo24,
  "ev-opening-wine.webp": photo25,
  "miami/staffing.webp": photo26,
  "gal-rooftop-portrait.jpg": photo27,
  "refresh/bartending-staffing.webp": photo28,
  "gal-rooftop-bartender.jpg": photo29,
  "hero-pour.jpg": photo30,
  "cocktail-hector-mocktail.webp": photo31,
  "mb-lobby-shake.jpg": photo32,
  "bx-takeover-shake.jpg": photo33,
  "svc-popup.jpg": photo34,
  "miami/mint-cocktail.webp": photo35,
  "bx-takeover-popup.webp": photo36,
  "miami/outdoor-event.webp": photo37,
  "cocktail-sunset-marg.webp": photo38,
  "founder-fabio.jpg": photo39,
  "refresh/miami-hero.webp": photo40,
  "mb-wedding-cane.jpg": photo41,
  "miami/drink-service.webp": photo42,
  "cocktail-ruby.jpg": photo43,
  "founders-cheers.jpg": photo44,
  "cocktail-woa-classic.webp": photo45,
  "miami-sunset.jpg": photo46,
  "miami/mojito.webp": photo47,
  "ev-happyhour-bar.webp": photo48,
  "mb-team-brick.jpg": photo49,
  "refresh/miami-gallery-welcome-service.webp": photo50,
  "new-york-mocktail-service.webp": photo51,
  "new-york-cocktails.webp": photo52,
  "miami/coconut-service.webp": photo53,
  "refresh/miami-mojito-cart.webp": photo54,
  "bx-takeover-menu.jpg": photo55,
};
export function expansionPhoto(path: string, alt: string): Photo {
  if (!photos[path]) throw new Error('Missing expansion photo: ' + path);
  return { src: photos[path], alt };
}
export const expansionMarkets: ExpansionMarket[] = [
  {
    "slug": "chicago",
    "city": "Chicago",
    "state": "Illinois",
    "areas": "Downtown Chicago, the Loop, River North, West Loop and surrounding areas",
    "bartending": {
      "layout": "split",
      "gallery": "trio",
      "headline": "A polished pour for Chicago.",
      "subheading": "Professional bartending for corporate receptions, conferences and private events.",
      "intro": "From a West Loop dinner to a downtown conference reception, bring confident cocktail service to the room without adding a complicated bar package. Our approach is built around your guest count, service timeline and venue.",
      "section": "Hospitality that works with your agenda.",
      "cards": [
        [
          "Corporate receptions",
          "A composed welcome, efficient service and a smooth transition between speeches, networking and dinner.",
          "new-york-full-bar.webp",
          "Bartender working behind a white event bar"
        ],
        [
          "Conferences & client events",
          "Bartenders for beverage stations at scheduled breaks, evening receptions and client gatherings.",
          "mb-solana.jpg",
          "WOA bartenders serving at an indoor corporate reception with guests"
        ],
        [
          "Private celebrations",
          "Professional service for milestones, dinners and wedding receptions using your venue’s bar.",
          "refresh/bar-consulting-hero.webp",
          "Contemporary clear cocktail in a tall glass over ice with a green garnish"
        ]
      ],
      "hero": [
        "staff-shake.jpg",
        "Bartender shaking a cocktail behind a warmly lit bar"
      ],
      "question": "Can you work with a conference venue’s existing bar?",
      "answer": "Yes. We plan around the venue’s bar and service rules; share the venue, guest count and timeline so we can confirm staffing and equipment requirements."
    },
    "mixology": {
      "layout": "reverse",
      "gallery": "feature",
      "headline": "The cocktail hour, reimagined.",
      "subheading": "Interactive cocktail demonstrations for Chicago teams and private groups.",
      "intro": "Give an offsite, client dinner or conference a shared moment outside the usual agenda. A WOA mixologist guides your guests through two or three drinks, revealing why each technique and ingredient matters.",
      "section": "A memorable break from business.",
      "cards": [
        [
          "Team connection",
          "A relaxed group activity with questions, guided tasting and optional volunteer participation.",
          "class-guest.webp",
          "Two participants with cocktail shakers"
        ],
        [
          "Classic technique",
          "Explore the balance, dilution and presentation behind timeless drinks.",
          "hero-bridge.jpg",
          "Golden cocktail with a pale foam top"
        ],
        [
          "An elegant finish",
          "Bring the session into a reception or private gathering with a menu shaped around the occasion.",
          "founder-hector.jpg",
          "A ruby-red cocktail served over ice"
        ]
      ],
      "hero": [
        "class-hero.webp",
        "Participants and instructor together around a cocktail station"
      ],
      "question": "Can the demonstration fit between conference sessions?",
      "answer": "We can propose a focused 60–90 minute format and adapt the run of show around your confirmed venue schedule."
    }
  },
  {
    "slug": "san-francisco",
    "city": "San Francisco",
    "state": "California",
    "areas": "San Francisco, the Bay Area, Palo Alto, Menlo Park and nearby Silicon Valley communities",
    "bartending": {
      "layout": "wide",
      "gallery": "feature",
      "headline": "Great ideas deserve great hospitality.",
      "subheading": "Bartending services for San Francisco tech events, startups and corporate teams.",
      "intro": "Make space for the conversations that matter. WOA coordinates professional bartenders for product launches, investor receptions, office celebrations and networking events, with service designed around the pace of your program.",
      "section": "Built for the way innovative teams gather.",
      "cards": [
        [
          "Product launches",
          "Keep drinks flowing while the focus stays on the product, presentation and guests.",
          "mb-hero-puma.webp",
          "Bartender at a retail brand activation with guests and a staffed beverage station"
        ],
        [
          "Investor & networking receptions",
          "Attentive cocktail service for relationship-driven gatherings and executive mixers.",
          "refresh/brand-experiences-hero.webp",
          "A suited bartender setting an orange cocktail in a stemmed glass on a bar"
        ],
        [
          "Office celebrations",
          "Approachable, professional service with beer, wine, cocktails or a zero-proof menu as arranged.",
          "staff-jeimy.webp",
          "Guests smiling, chatting and enjoying drinks together at a WOA reception"
        ]
      ],
      "hero": [
        "refresh/home-bartending-staffing.webp",
        "A bartender pouring a red cocktail in front of guests"
      ],
      "question": "Can you staff a startup office without a permanent bar?",
      "answer": "We can work with a suitable client-provided beverage station. Tell us about the workspace, access, water, glassware and supplies so we can align the staffing plan."
    },
    "mixology": {
      "layout": "split",
      "gallery": "trio",
      "headline": "Make something worth sharing.",
      "subheading": "Founder-led mixology experiences for Bay Area tech teams and corporate offsites.",
      "intro": "An interactive demonstration gives colleagues a chance to slow down, taste, ask questions and learn something new together. Designed for shared stations rather than individual kits, this format is easy to fit into an office gathering or retreat.",
      "section": "A team experience with room for curiosity.",
      "cards": [
        [
          "Team-building sessions",
          "Bring engineering, sales and leadership teams together around the same creative activity.",
          "class-corporate.webp",
          "Group of participants raising drinks"
        ],
        [
          "The science of balance",
          "Discover how temperature, texture, sweetness and acidity transform a cocktail.",
          "cocktail-beet-pom.webp",
          "Beet and pomegranate cocktail"
        ],
        [
          "Zero-proof inclusion",
          "Discuss non-alcoholic variations so more of the team can take part.",
          "cocktail-hector-mocktail.webp",
          "WOA bartender presenting a ruby-red mocktail"
        ]
      ],
      "hero": [
        "refresh/mixology-classes.webp",
        "Mixologist straining a cocktail from an individual demonstration station"
      ],
      "question": "Do we need to set up a workstation for every employee?",
      "answer": "No. The experience uses a small number of shared demonstration stations, with optional guest participation; individual hands-on kits are not part of this format."
    }
  },
  {
    "slug": "los-angeles",
    "city": "Los Angeles",
    "state": "California",
    "areas": "Los Angeles, West Hollywood, Beverly Hills, Santa Monica and nearby communities",
    "bartending": {
      "layout": "reverse",
      "gallery": "feature",
      "headline": "A well-made drink. A lasting impression.",
      "subheading": "Premium bartending for Los Angeles brand events, private parties and creative gatherings.",
      "intro": "Whether your event is a private dinner, a showroom preview or a celebration for a creative team, beverage service should feel like part of the experience. We recommend the bartender team and service rhythm for your setting.",
      "section": "For occasions with a point of view.",
      "cards": [
        [
          "Fashion, beauty & lifestyle",
          "Service aligned with the visual identity and guest experience of your activation.",
          "miami/custom-cocktail.webp",
          "A carefully presented custom cocktail"
        ],
        [
          "Industry & creative gatherings",
          "Professional bartenders for launch parties, screenings and agency receptions at your venue.",
          "miami-couple.jpg",
          "Guests enjoying drinks at a social gathering"
        ],
        [
          "Private entertaining",
          "Attentive bar service for intimate celebrations and residence events.",
          "new-york-residential.webp",
          "Bartender preparing drinks in an indoor event setting"
        ]
      ],
      "hero": [
        "bx-takeover-present.jpg",
        "Mixologist presenting a stemmed cocktail from behind the bar"
      ],
      "question": "Can our event planner or creative agency coordinate directly with WOA?",
      "answer": "Absolutely. Share the event brief, venue and service requirements; we will align the proposed staffing and beverage plan with your coordinator."
    },
    "mixology": {
      "layout": "wide",
      "gallery": "strip",
      "headline": "The art of the perfect pour.",
      "subheading": "Live cocktail experiences for Los Angeles brands, creators and private hosts.",
      "intro": "Turn a campaign gathering, creator event or dinner into a sensory experience. A WOA co-founder leads a curated demonstration with thoughtful drinks, techniques and storytelling tailored to your audience.",
      "section": "A cocktail moment worth remembering.",
      "cards": [
        [
          "Brand storytelling",
          "Use a demonstration menu inspired by your theme, palette or guest experience.",
          "class-brand.webp",
          "Beverage professionals at a branded event table"
        ],
        [
          "Visual craft",
          "Explore techniques and finishing touches that make a drink as expressive as it tastes.",
          "refresh/bar-consulting.webp",
          "Fine aromatic mist sprayed over a cocktail"
        ],
        [
          "Private groups",
          "Make a small group celebration feel personal through guided tasting and conversation.",
          "cocktail-pomegranate.jpg",
          "A pomegranate cocktail"
        ]
      ],
      "hero": [
        "svc-class.jpg",
        "Guests watching a bartender pour cocktails at a demonstration"
      ],
      "question": "Can you design the demonstration around a brand’s theme?",
      "answer": "Yes. Share your visual direction and key message; we can propose the drinks, presentation and participation format. Any branding or production requirements are quoted separately."
    }
  },
  {
    "slug": "boston",
    "city": "Boston",
    "state": "Massachusetts",
    "areas": "Boston, Cambridge, Seaport, Back Bay and nearby communities",
    "bartending": {
      "layout": "split",
      "gallery": "strip",
      "headline": "Thoughtful service for important gatherings.",
      "subheading": "Boston bartending for institutions, biotech teams and professional events.",
      "intro": "For a leadership reception, university alumni gathering or scientific conference, the bar should be seamless, discreet and well timed. WOA plans a professional bartender service that complements the occasion and the venue’s requirements.",
      "section": "Professional service, grounded in care.",
      "cards": [
        [
          "Institutional receptions",
          "Organized beverage service for eligible university, alumni and professional association events.",
          "ev-opening-wine.webp",
          "A hospitality professional beside an outdoor beverage station"
        ],
        [
          "Biotech & healthcare gatherings",
          "Polished hospitality for team celebrations, symposia receptions and executive meetings.",
          "miami/staffing.webp",
          "Hospitality team in white shirts at a beverage station"
        ],
        [
          "Private dinners",
          "A considered cocktail, wine or non-alcoholic service for your guests.",
          "ny-promo-indoor.jpg",
          "Bartender at an indoor bar with bottles and service supplies"
        ]
      ],
      "hero": [
        "refresh/miami-staffing.webp",
        "A bartender pouring sparkling wine into a flute"
      ],
      "question": "Can you work within institutional alcohol and event policies?",
      "answer": "We coordinate with your organizer and venue before confirming a booking, including their alcohol, age, insurance and service requirements."
    },
    "mixology": {
      "layout": "reverse",
      "gallery": "trio",
      "headline": "A closer look at cocktail craft.",
      "subheading": "Boston mixology demonstrations for corporate teams, conferences and private occasions.",
      "intro": "An instructor-led experience that is part conversation, part tasting and part craft. Invite your team to discover how ingredients work together, watch practical bar techniques and enjoy a thoughtful break from the day’s program.",
      "section": "A format that invites conversation.",
      "cards": [
        [
          "Research & corporate teams",
          "A structured, welcoming group session for colleagues and leadership teams.",
          "refresh/bartending-staffing.webp",
          "Two WOA beverage professionals at a station with glassware, citrus and bar tools"
        ],
        [
          "Technique & ingredients",
          "Explore the fundamentals of preparation and flavor pairing in an accessible format.",
          "gal-rooftop-portrait.jpg",
          "Bartender demonstrating a long pour into a cocktail glass"
        ],
        [
          "Inclusive menus",
          "Build a thoughtful cocktail and zero-proof tasting around the group.",
          "new-york-mocktail-service.webp",
          "Bartender handing a guest a zero-proof drink at a WOA event"
        ]
      ],
      "hero": [
        "hero-pour.jpg",
        "WOA mixologist measuring an ingredient with a jigger"
      ],
      "question": "Is a non-alcoholic program possible?",
      "answer": "Yes. We can propose a zero-proof demonstration or include non-alcoholic options where suitable for your group and venue."
    }
  },
  {
    "slug": "austin",
    "city": "Austin",
    "state": "Texas",
    "areas": "Austin, Downtown, East Austin, the Domain and nearby communities",
    "bartending": {
      "layout": "reverse",
      "gallery": "strip",
      "headline": "Good energy. Effortless service.",
      "subheading": "Austin event bartenders for tech teams, creative agencies and social gatherings.",
      "intro": "Austin events have their own rhythm. From a conference after-party to a creative agency celebration, our bartender-only service is designed to meet the guest experience without adding unnecessary complexity to your production.",
      "section": "From first arrivals to the last toast.",
      "cards": [
        [
          "Conference after-parties",
          "Service planned around guest flow and a reception-style drink menu.",
          "bx-takeover-shake.jpg",
          "Two smiling bartenders shaking cocktails"
        ],
        [
          "Creative activations",
          "Cocktail and mocktail service coordinated with your brand event or creative concept.",
          "svc-popup.jpg",
          "A bartender focused on preparing a cocktail"
        ],
        [
          "Private events",
          "A flexible bartender team for your celebration and existing venue or home bar.",
          "miami/mint-cocktail.webp",
          "A bright cocktail with fresh mint"
        ]
      ],
      "hero": [
        "mb-lobby-shake.jpg",
        "A bartender shaking a cocktail at a contemporary station"
      ],
      "question": "Are short reception-style events possible?",
      "answer": "Yes, we can recommend staffing for the length and pace of the event. Booking minimums and any setup or breakdown time are confirmed in your proposal."
    },
    "mixology": {
      "layout": "wide",
      "gallery": "feature",
      "headline": "A creative break with a cocktail twist.",
      "subheading": "Interactive cocktail demonstrations for Austin offsites, creative teams and private groups.",
      "intro": "Get people talking with a live mixology session built around fresh ingredients, good techniques and an approachable atmosphere. Guests watch, taste, ask questions and selected volunteers can join the action.",
      "section": "Not another ordinary team activity.",
      "cards": [
        [
          "Creative teams",
          "A lively shared experience for agency teams and company celebrations.",
          "gal-rooftop-bartender.jpg",
          "Three people preparing cocktails together at an outdoor beverage station"
        ],
        [
          "Fresh flavors",
          "Hands-on moments for selected guests and an introduction to flavor construction.",
          "cocktail-sunset-marg.webp",
          "Orange cocktail with fresh mint and a citrus garnish"
        ],
        [
          "A relaxed gathering",
          "Make a private occasion or business retreat a little more memorable.",
          "miami/outdoor-event.webp",
          "Guests socializing and celebrating together at an outdoor event"
        ]
      ],
      "hero": [
        "bx-takeover-popup.webp",
        "Two WOA mixologists working together at a bar"
      ],
      "question": "How much space does the experience need?",
      "answer": "A suitable counter or table for two or three shared demonstration stations, room for the audience and access to water and service supplies are typically needed. We confirm the layout when planning."
    }
  },
  {
    "slug": "dallas",
    "city": "Dallas",
    "state": "Texas",
    "areas": "Dallas, Highland Park, Plano, Frisco, Uptown and nearby communities",
    "bartending": {
      "layout": "reverse",
      "gallery": "trio",
      "headline": "Make every toast feel considered.",
      "subheading": "Private event and corporate bartending services in Dallas.",
      "intro": "For a private estate celebration, wedding reception or leadership dinner, attentive bartending makes guests feel cared for. WOA builds a staffing plan to suit the guest list, venue and style of service.",
      "section": "Quietly exceptional hospitality.",
      "cards": [
        [
          "Weddings & milestones",
          "Thoughtful cocktail-hour and reception service for wedding parties and special celebrations.",
          "mb-wedding-cane.jpg",
          "Two formally dressed WOA bartenders ready to serve drinks at a wedding reception"
        ],
        [
          "Private residences",
          "Professional bartenders working with your home or event venue’s setup.",
          "miami/drink-service.webp",
          "Drink service for guests"
        ],
        [
          "Corporate entertaining",
          "Reliable staffing for intimate executive dinners, client receptions and celebrations.",
          "cocktail-ruby.jpg",
          "Bartender preparing drinks during an event"
        ]
      ],
      "hero": [
        "refresh/miami-hero.webp",
        "WOA bartender at a refined indoor beverage counter with glassware and chilled bottles"
      ],
      "question": "Do you provide the furniture and full mobile bar?",
      "answer": "This Dallas service is bartending staffing. The host or venue supplies the suitable bar and equipment; any additional requirements must be arranged and confirmed separately."
    },
    "mixology": {
      "layout": "split",
      "gallery": "strip",
      "headline": "Treat your guests to the art of mixology.",
      "subheading": "Curated cocktail demonstrations for Dallas hosts and corporate groups.",
      "intro": "Add a signature experience to an executive dinner, milestone celebration or company event. Your instructor presents a small curated menu, explains the craft and brings selected guests into the demonstration.",
      "section": "An elegant experience, made personal.",
      "cards": [
        [
          "Private entertaining",
          "A polished interactive moment for dinner parties and milestone gatherings.",
          "cocktail-woa-classic.webp",
          "A WOA Classic cocktail"
        ],
        [
          "Executive occasions",
          "Give clients and leadership teams a chance to connect in a refined setting.",
          "miami-sunset.jpg",
          "Guests and a bartender sharing a moment at a beverage station"
        ],
        [
          "Curated flavors",
          "A focused tasting with recipes chosen around the tone of your event.",
          "miami/mojito.webp",
          "A bright mint and citrus cocktail"
        ]
      ],
      "hero": [
        "founder-fabio.jpg",
        "WOA co-founder Fabio Perez smiling while shaking a cocktail"
      ],
      "question": "Can this be a feature inside a private dinner?",
      "answer": "Yes. We can plan the demonstration before dinner, during cocktail hour or as a separate experience, subject to your venue and schedule."
    }
  },
  {
    "slug": "houston",
    "city": "Houston",
    "state": "Texas",
    "areas": "Houston, Downtown, the Galleria, River Oaks, the Woodlands and nearby communities",
    "bartending": {
      "layout": "split",
      "gallery": "feature",
      "headline": "The details make the difference.",
      "subheading": "Houston bartending for corporate hospitality, conferences and private events.",
      "intro": "When clients, international colleagues or executive teams come together, the beverage experience should feel effortless. We coordinate bartending staffing for receptions and celebrations using the space and setup at your venue.",
      "section": "Hospitality that keeps your event moving.",
      "cards": [
        [
          "Energy & business events",
          "A dependable beverage service plan for networking receptions and leadership gatherings.",
          "mb-team-brick.jpg",
          "A beverage service team posed together"
        ],
        [
          "Healthcare & professional meetings",
          "Thoughtful staffing for receptions and eligible professional events with venue coordination.",
          "refresh/miami-gallery-welcome-service.webp",
          "Bartender handing a citrus drink to a guest"
        ],
        [
          "Private celebrations",
          "A polished approach for dinner parties, business milestones and social events.",
          "miami/coconut-service.webp",
          "Guests gathering around a bartender as fresh coconut drinks are served"
        ]
      ],
      "hero": [
        "ev-happyhour-bar.webp",
        "Bartender wearing an apron at a prepared beverage station"
      ],
      "question": "Can you coordinate around a hotel or conference venue’s requirements?",
      "answer": "Yes. Share the venue’s rules, service schedule and bar facilities; we confirm the staffing scope and any vendor or insurance requirements before booking."
    },
    "mixology": {
      "layout": "reverse",
      "gallery": "trio",
      "headline": "Bring the room together, one recipe at a time.",
      "subheading": "Founder-led mixology demonstrations for Houston businesses and private events.",
      "intro": "Designed for corporate retreats, client entertainment and group celebrations, this experience brings cocktail technique and conversation into a focused live demonstration. Guests can watch, taste and join selected moments without needing their own kit.",
      "section": "An engaging experience with a clear format.",
      "cards": [
        [
          "Leadership & client entertainment",
          "Give guests a fresh shared activity during a retreat or reception.",
          "founders-cheers.jpg",
          "WOA co-founders sharing a toast at a warmly lit bar"
        ],
        [
          "Guided preparation",
          "Learn how professional mixing methods influence flavor and texture.",
          "refresh/miami-mojito-cart.webp",
          "Bartender finishing a highball with lime zest"
        ],
        [
          "Taste & discovery",
          "A small menu selected for the audience, with zero-proof options available by arrangement.",
          "bx-takeover-menu.jpg",
          "A colorful lineup of cocktails and a printed menu"
        ]
      ],
      "hero": [
        "new-york-cocktails.webp",
        "Two beverage professionals finishing drinks at a prepared station"
      ],
      "question": "How far in advance should we request a session?",
      "answer": "Please inquire well in advance. Founder-led experiences are individually scheduled, and we confirm the date, travel logistics, venue needs and proposal before accepting a reservation."
    }
  }
];

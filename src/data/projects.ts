// data/projects.ts

export interface Project {
  slug: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string[];
  heroImage?: string;
  hasDeviceFrame?: boolean;
  containHeroImage?: boolean;
  heroImages?: string[];
  logoSrc?: string;        // Dark mode logo (or default)
  logoLightSrc?: string;   // Light mode logo (optional)
  meta: {
    product: string;
    role: string;
    timeline: string;
    skills: string;
    team: string;
  };
  linkText?: string;
  linkUrl?: string;
  sections: Section[];
}

export interface UserFlowStep {
  number: number;
  title: string;
  description: string;
}

export type Section =
  | { type: "text"; title?: string; body: string[] }
  | { type: "bullets"; title?: string; body?: string[]; items?: BulletItem[] }
  | { type: "bullet-grid"; items: GridItem[] }
  | { type: "nested-features"; items: NestedFeatureItem[] }
  | { type: "image"; src: string; alt: string; caption?: string; deviceFrame?: boolean }
  | { type: "divider" }
  | { type: "user-flow"; title?: string; steps: UserFlowStep[] };

export interface BulletItem {
  title: string;
  body?: string;
}

export interface GridItem {
  icon: string;
  title: string;
}

export interface NestedFeatureItem {
  icon: string;
  title: string;
  body: string;
}

// Helper function to get project by slug
export function getProject(slug: string): Project | undefined {
  return projects.find(project => project.slug === slug);
}

// Helper function to get all projects
export function getAllProjects(): Project[] {
  return projects;
}

const projects: Project[] = [
  // Project 1: IRCTC Redesign
  {
    slug: "irctc-redesign",
    tag: "Personal",
    title: "IRCTC Rail Connect",
    subtitle: "Redesigning India's most-used train booking app",
    description: [
      "A personal redesign concept that reimagines IRCTC Rail Connect with a cleaner UI, faster booking flow, and a design system that finally feels native to mobile."
    ],
    heroImages: [
      "/images/irctc/irctc-hero-1.png",
      "/images/irctc/irctc-hero-2.png",
      "/images/irctc/irctc-hero-3.png",
    ],
    logoSrc: "/images/irctc/irctc-logo.svg",
    meta: {
      product: "IRCTC Rail Connect Redesign",
      role: "Product Designer",
      timeline: "2025",
      skills: "Mobile UX, UI Design, Design Systems",
      team: "Solo — Personal Project"
    },
    linkText: "View on Dribbble",
    linkUrl: "https://dribbble.com/shots/26903028-IRCTC-Rail-Connect-Mobile-App-Redesign",
    sections: [
      {
        type: "text",
        title: "Problem: 800,000 daily bookings. Still feels like 2012.",
        body: [
          "IRCTC is critical infrastructure for India — but the app feels like a website squeezed into a phone. Cluttered layouts, unclear hierarchy, and too many steps to book a simple ticket made it the perfect redesign challenge."
        ]
      },
      {
        type: "bullets",
        title: "Key findings",
        items: [
          { title: "Search is buried under promotions and banners" },
          { title: "Train cards pack too much — fares and availability are hard to compare quickly" },
          { title: "The booking flow breaks at passenger details — too many redundant steps" },
          { title: "Inconsistent UI makes the app feel untrustworthy at the payment stage" }
        ]
      },
      {
        type: "text",
        title: "Solution: Three screens. One clear job each.",
        body: [
          "Home searches faster. Listings compare easier. Passenger details flow without friction. Every decision was about reducing steps, not features."
        ]
      },
      {
        type: "bullet-grid",
        items: [
          { icon: "/images/irctc/icons/check-circle.svg", title: "Task-first home screen with recent searches" },
          { icon: "/images/irctc/icons/cards.svg", title: "Scannable train cards with color-coded availability" },
          { icon: "/images/irctc/icons/text.svg", title: "Clean typography hierarchy across all screens" },
          { icon: "/images/irctc/icons/apple.svg", title: "Consistent iOS-inspired design system" },
          { icon: "/images/irctc/icons/star.svg", title: "Streamlined passenger details and checkout" }
        ]
      },
      {
        type: "text",
        title: "Impact",
        body: [
          "The information was always there. It just needed structure. A redesign that proves IRCTC doesn't need new features — it needs a UI that respects the user's time."
        ]
      }
    ]
  },

  // Project 2: AuraPass
  {
    slug: "aurapass",
    tag: "Personal",
    title: "AuraPass",
    subtitle: "Your wallet. Every card. One place.",
    description: [
      "AuraPass is a personal iOS app concept that lets users digitise every card they carry — visiting cards, company IDs, debit, credit, loyalty, and more — and store them directly in Apple Wallet. Clean, secure, and done in three steps."
    ],
    heroImage: "/images/aurapass/aurapass-2.gif",
    hasDeviceFrame: true,
    logoSrc: "/images/aurapass/aurapass-logo.svg",
    meta: {
      product: "AuraPass iOS App",
      role: "Product Designer",
      timeline: "2025–2026",
      skills: "Mobile UX, UI Design, Design Systems, Prototyping",
      team: "Solo — Personal Project"
    },
    linkText: "View on Dribbble",
    linkUrl: "#",
    sections: [
      {
        type: "text",
        title: "Problem: Wallets are full. Phones should fix that.",
        body: [
          "Most people carry 8–12 cards daily. Physical cards get lost, fade, or stay forgotten at home. Digital alternatives either require complex setup or don't integrate with the native wallet experience people already use. AuraPass fills that gap — a single app to digitise, organise, and carry every card natively in Apple Wallet."
        ]
      },
      {
        type: "bullets",
        title: "Key findings",
        items: [
          { title: "People forget cards more than they lose them", body: "The card exists — it's just in a drawer, another bag, or another wallet." },
          { title: "Card scanning apps feel clunky and untrustworthy", body: "Most existing tools have poor UI and unclear data handling — users abandon during setup." },
          { title: "Apple Wallet is trusted but hard to populate", body: "Users love Wallet for boarding passes and bank cards but have no easy way to add custom cards." },
          { title: "First impressions matter for professional cards", body: "Sharing a visiting card digitally needs to feel premium, not like a screenshot." }
        ]
      },
      {
        type: "text",
        title: "Solution: Scan front. Scan back. Done.",
        body: [
          "AuraPass simplifies card digitization into a three-step flow — photograph the front, photograph the back, preview and save to Apple Wallet. The entire experience is designed to feel native to iOS, with zero friction and full privacy."
        ]
      },
      {
        type: "user-flow",
        title: "User Flow",
        steps: [
          { number: 1, title: "Sign in", description: "Email or Apple ID — no password required" },
          { number: 2, title: "Photograph front", description: "Capture the face of your card" },
          { number: 3, title: "Photograph back", description: "Flip and capture the reverse side" },
          { number: 4, title: "Preview and customise", description: "Fill pass details, choose card colours" },
          { number: 5, title: "Save to Apple Wallet", description: "One tap — card lives on your lock screen" }
        ]
      },
      {
        type: "nested-features",
        items: [
          {
            icon: "/images/aurapass/icons/key.svg",
            title: "Login that respects the platform",
            body: "Two options only — Email and Sign in with Apple. No forms, no passwords, no friction. The login screen carries the AuraPass brand with a bold wordmark and a neon-accented card visual that sets the tone immediately."
          },
          {
            icon: "/images/aurapass/icons/add.svg",
            title: "Card-first home screen",
            body: "The home screen opens directly to an add-card prompt. No onboarding carousels, no empty state filter. Users understand the app in one glance and act immediately."
          },
          {
            icon: "/images/aurapass/icons/camera.svg",
            title: "Step-by-step scan flow",
            body: "A clear progress indicator (1 of 3, 2 of 3, 3 of 3) guides users through front capture, back capture, and card preview — with the option to retake at each step. No guesswork."
          },
          {
            icon: "/images/aurapass/icons/customisation.svg",
            title: "Pass customisation built in",
            body: "Step 3 lets users fill pass details and choose card colours before saving — so every card in Wallet feels intentional, not just a photo dump."
          }
        ]
      },
      // {
      //   type: "image",
      //   src: "/images/projects/aurapass-app-screens.png",
      //   alt: "AuraPass app screens showing card scanning and wallet integration",
      //   caption: "From scan to Wallet — the complete AuraPass experience"
      // },
      {
        type: "divider"
      },
      {
        type: "text",
        title: "Future Opportunities",
        body: [
          ""
        ]
      },
      {
        type: "bullet-grid",
        items: [
          { icon: "/images/aurapass/icons/NFC.svg", title: "NFC tap-to-share for visiting cards" },
          { icon: "/images/aurapass/icons/qrcode.svg", title: "QR code generation per card" },
          { icon: "/images/aurapass/icons/Frame-4.svg", title: "Card expiry reminders" },
          { icon: "/images/aurapass/icons/android.svg", title: "Android + Google Wallet support" },
          { icon: "/images/aurapass/icons/team.svg", title: "Team / company card management" },
          { icon: "/images/aurapass/icons/cloud.svg", title: "iCloud sync across devices" }
        ]
      },
      {
        type: "divider"
      },
      {
        type: "text",
        title: "Every card you own. Always on you.",
        body: [
          "AuraPass turns a physical friction point into a 10-second digital action. By integrating directly with Apple Wallet, it lives exactly where users already look — no new hardware required."
        ]
      }
    ]
  },

  // Project 3: Printable WebApp
  {
    slug: "printable-web",
    tag: "Shipped",
    title: "Printable WebApp",
    subtitle: "Building a modern digital experience for local printing",
    description: [
      "I led the design of Printable — a web-based platform that reimagines how users discover print shops, upload files, customize settings, and place print orders online. What started as a simple platform later grew into a full product ecosystem, with the web experience serving as the foundation for a broader mobile-first vision."
    ],
    heroImage: "/images/printable-webapp/printable-webapp.webm",
    containHeroImage: true,
    logoSrc: "/images/printable-app/printable-darkmode-logo.svg",
    logoLightSrc: "/images/printable-app/printable-lightmode-logo.svg",
    meta: {
      product: "Printable Web App",
      role: "Product Designer",
      timeline: "Q1 2025 - Present",
      skills: "UX Research, Product Strategy, Wireframing, User Flows, UI Design, Interaction Design, Prototyping",
      team: "Sonal Ingle, Ankita Paghadal, Sai Naik, Vaishnavi Nayak, Anjali Singh"
    },
    linkText: "View More",
    linkUrl: "#",
    sections: [
      {
        type: "text",
        title: "Problem: Printing workflows still feel outdated",
        body: [
          "Even in 2025, most local printing services depend entirely on offline communication — WhatsApp forwards, walk-ins, and phone calls just to confirm a price. Users placing orders for assignments, resumes, or business materials often found the experience slow, inconsistent, and unnecessarily complicated.",
          "At the same time, local print shops had no digital systems to manage incoming orders, communicate with customers, or scale their operations. Both sides of the transaction were stuck in a workflow that hadn't changed in decades."
        ]
      },
      {
        type: "bullets",
        title: "Key findings",
        items: [
          {
            title: "Printing is deeply fragmented",
            body: "A single print order required users to jump across cloud storage apps, messaging apps, maps, payment apps, and a phone call — with no single place to manage the full journey."
          },
          {
            title: "Technical settings create real friction",
            body: "Most users had never heard of bleed, duplex, DPI, or color profiles. Encountering these terms mid-order caused confusion, mistakes, and abandoned sessions."
          },
          {
            title: "Transparency was completely missing",
            body: "Users felt anxious after sending files to vendors. No pricing upfront, no estimated completion time, no confirmation — just a message on WhatsApp and a hope it would work out."
          },
          {
            title: "Vendors lacked any digital infrastructure",
            body: "Most local print shops managed orders through manual notes, WhatsApp threads, and offline payment systems — making it impossible to scale or serve customers efficiently."
          }
        ]
      },
      {
        type: "text",
        title: "Solution: A digital-first printing platform",
        body: [
          "Printable introduced a centralized web platform where users could upload files, customize print preferences, compare nearby vendors, place orders, and track progress — all in one place. The experience was modeled after modern delivery and marketplace platforms to feel immediately familiar."
        ]
      },
      {
        type: "bullet-grid",
        items: [
          { icon: "/images/printable-webapp/icons/upload.svg", title: "Upload from anywhere\nDrive, Photos, Files, PDFs" },
          { icon: "/images/printable-webapp/icons/edit.svg", title: "Simple print customization\nVisual settings with live preview" },
          { icon: "/images/printable-webapp/icons/parcel.svg", title: "Nearby shop discovery\nDistance, price, ratings, ETA" },
          { icon: "/images/printable-webapp/icons/discovery.svg", title: "Real-time order tracking\nFrom upload to pickup, live updates" }
        ]
      },
      {
        type: "nested-features",
        items: [
          {
            icon: "/images/printable-webapp/icons/mobile.svg",
            title: "Simplifying complex print settings",
            body: "Traditional printing is full of technical terminology that most users simply don't understand. Removing those terms without losing important functionality required a careful balance.\n\nWe introduced visual selection patterns, rewrote labels in plain language, applied smart defaults for common use cases, and used progressive disclosure to hide advanced options until users needed them. The result felt approachable even for first-time users."
          },
          {
            icon: "/images/printable-webapp/icons/upload.svg",
            title: "Building trust during file uploads",
            body: "Users uploading CVs, legal documents, and personal files needed reassurance at every step. We focused heavily on clear upload progress indicators, file previews before submission, transparent pricing shown upfront, and explicit confirmation states throughout the order flow.\n\nTrust wasn't a feature — it was woven into every interaction."
          }
        ]
      },
      {
        type: "image",
        src: "/images/printable-webapp/design-system4.png",
        alt: "Printable web app dashboard and order management interface",
      },
      {
        type: "divider"
      },
      {
        type: "text",
        title: "Impact: Rethinking an everyday offline experience",
        body: [
          "Printable demonstrated how a traditionally offline, fragmented process could be transformed into a coherent digital product through focused UX research and intentional design decisions.",
          "The platform reduced manual workflows for vendors, gave users visibility and control they'd never had before, and proved that even commodity services like printing could benefit from a modern product experience. The web exploration directly shaped the direction of the broader Printable ecosystem."
        ]
      }
    ]
  },

  // Project 4: Printable Mobile App
  {
    slug: "printable-mobile",
    tag: "Beta",
    title: "Printable App",
    subtitle: "AI-powered mobile printing made simple",
    description: [
      "I led the design of Printable — a mobile-first printing app that lets users upload documents, customize settings, discover nearby print shops, and place orders directly from their phones. The goal was to replace fragmented, outdated printing workflows with something as simple as ordering food from an app."
    ],
    heroImage: "/images/printable-app/printable-app.gif",
    hasDeviceFrame: true,
    logoSrc: "/images/printable-app/printable-darkmode-logo.svg",
    logoLightSrc: "/images/printable-app/printable-lightmode-logo.svg",
    meta: {
      product: "Printable Mobile App",
      role: "Product Designer",
      timeline: "Q1 2025 - Present",
      skills: "Mobile UX, Product Design, User Research, Interaction Design, Prototyping, Design Systems",
      team: "Sonal Ingle, Vaishnavi Nayak, Anjali Singh"
    },
    linkText: "View More",
    linkUrl: "#",
    sections: [
      {
        type: "text",
        title: "Problem: Printing from mobile still feels like 2010",
        body: [
          "Most people printing from their phones rely on WhatsApp forwards, confusing desktop-style interfaces, or walking into a shop with no idea of pricing. Around 3 in 4 mobile users have abandoned a print task mid-way due to friction in the process.",
          "We saw this as a clear opportunity — if food, rides, and groceries can be ordered in under 2 minutes from a phone, why can't printing?"
        ]
      },
      {
        type: "bullets",
        title: "Key findings",
        items: [
          {
            title: "Speed is everything",
            body: "Most users wanted to complete a print order in under 3 minutes — any extra step was seen as a reason to abandon."
          },
          {
            title: "Print settings cause anxiety",
            body: "Terms like DPI, bleed, and margin confused non-technical users. Most just wanted \"normal printing\" without making decisions they didn't understand."
          },
          {
            title: "The workflow is scattered",
            body: "A typical user opened 4–5 different apps just to send one file to a print shop — gallery, cloud storage, WhatsApp, Maps, then a call to confirm."
          },
          {
            title: "Trust and pricing transparency matter",
            body: "Users didn't send sensitive files without knowing where they'd end up. Clear pricing and confirmations were critical to building confidence."
          }
        ]
      },
      {
        type: "text",
        title: "Solution: Printing as simple as ordering food",
        body: [
          "Printable collapses a 5-app workflow into a single, linear mobile flow — upload, customize, pick a shop, pay, and track. Every decision was made to remove friction, not add features."
        ]
      },
      {
        type: "bullet-grid",
        items: [
          { icon: "/images/printable-app/icons/upload.svg", title: "Upload from anywhere\nDrive, Photos, Files, PDFs" },
          { icon: "/images/printable-app/icons/edit.svg", title: "Simple print customization\nVisual settings with live preview" },
          { icon: "/images/printable-app/icons/parcel.svg", title: "Nearby shop discovery\nDistance, price, ratings, ETA" },
          { icon: "/images/printable-app/icons/discovery.svg", title: "Real-time order tracking\nFrom upload to pickup, live updates" }
        ]
      },
      {
        type: "nested-features",
        items: [
          {
            icon: "/images/printable-app/icons/foot-print.svg",
            title: "Reducing friction on small screens",
            body: "From the start, we insisted that users complete orders without scrolling through walls of settings.\n\nMobile screens forced us to think in layers — progressive disclosure, bottom sheets, and smart defaults did the heavy lifting so users only saw what they needed, when they needed it."
          },
          {
            icon: "/images/printable-app/icons/bag.svg",
            title: "Building trust during file uploads",
            body: "Users uploading personal documents — CVs, legal papers, ID copies — needed reassurance. We designed clear upload progress states, file previews, automatic deletion confirmations, and transparent pricing breakdowns to make every step feel safe and in-control."
          },
          {
            icon: "/images/printable-app/icons/key.svg",
            title: "Matching the familiar mental model",
            body: "Rather than inventing new patterns, we leaned into delivery app conventions users already knew — vendor cards, ETAs, order status screens. This reduced the learning curve to near zero for first-time users."
          },
          {
            icon: "/images/printable-app/icons/mobile.svg",
            title: "Hiding Private space on your phone",
            body: "'Hang on… Isn't it kind of obvious to have a \"Private\" section on your phone?' For those seeking a more heightened level of privacy, they have the option to hide their private spaces automatically when they are not using it."
          }
        ]
      },
      {
        type: "image",
        src: "/images/printable-app/printable-app-hero.webm",
        alt: "Printable mobile app screens showing the complete printing flow",
        deviceFrame: true
      },
      {
        type: "divider"
      },
      {
        type: "text",
        title: "Impact: Printing reimagined for mobile users",
        body: [
          "Printable transforms a traditionally offline, friction-heavy task into a modern mobile experience. Early user testing showed that users completed their first print order in under 4 minutes with no guidance — compared to an average of 18 minutes using their previous methods.",
          "The app is currently in active development with pilot vendor partnerships being established in Nagpur."
        ]
      }
    ]
  }
];

export default projects;
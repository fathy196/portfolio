export const site = {
  name: "Fathy Abdelkader",
  role: "Backend Developer",
  tagline: "PHP · Laravel · REST APIs",
  url: "https://fathy196.github.io/portfolio",
  location: "Egypt",
  email: "fathyabdelkader8@gmail.com",
  phone: "+20 106 427 4581",
  github: "https://github.com/fathy196",
  linkedin: "https://www.linkedin.com/in/fathy-abdelkader-4a47b1224/",
  cv: "/Fathy-Abdelkader-Backend-Dev-CV.pdf",
  formspree: "https://formspree.io/f/xkgrdkyb",
  description:
    "Fathy Abdelkader is a Backend Developer based in Egypt, building scalable web applications and RESTful APIs with PHP, Laravel, and MySQL. Explore projects, experience, and skills.",
  summary:
    "Backend Developer with 2+ years of experience designing, building, and maintaining scalable web applications and RESTful APIs using PHP, Laravel, and MySQL. I care about clean architecture, secure and well-tested code, and fast, reliable systems — from payment gateway integrations to queues, caching, and CI/CD.",
  keywords: [
    "Fathy Abdelkader",
    "Backend Developer",
    "Laravel Developer",
    "PHP Developer",
    "Backend Developer Egypt",
    "Laravel Developer Egypt",
    "REST API Developer",
    "MySQL",
    "Microservices",
    "Payment Gateway Integration",
    "Travel Booking Platform",
    "Recommendation Engine",
    "E-commerce Marketplace",
  ],
};

export type Job = {
  title: string;
  company: string;
  location: string;
  start: string; // ISO yyyy-mm
  end: string | null;
  points: string[];
};

export const experience: Job[] = [
  {
    title: "Backend Developer",
    company: "Data Pulse",
    location: "Egypt",
    start: "2026-05",
    end: null,
    points: [
      "Built the backend of PlanGo, a bilingual (Arabic/English) travel booking platform, with Laravel 12 and MySQL across 80+ models and three API surfaces: customer, admin, and travel provider.",
      "Engineered a smart package recommendation engine that builds a complete, priced trip from user preferences using weighted multi-criteria scoring of destinations.",
      "Integrated NDC airline flight search and booking, Zentrum hotel availability and rates, and Paymob payments, with commission-based pricing.",
      "Implemented JWT authentication, roles and permissions, real-time notifications with Laravel Reverb, booking vouchers, and queued hotel content sync jobs.",
      "Built the backend of Mogwharat, a Saudi multi-vendor gold & jewelry marketplace with live gold-based pricing, merchant subscriptions, MyFatoorah payments, SMSA shipping, and influencer commissions.",
      "Built UGARIT end to end — Laravel API, React dashboard, landing page, and Flutter app for a multilingual AI translation platform — and the backend of Voygo, an AI trip planner, both powered by Google Gemini.",
      "Covered PlanGo's core booking and package flows with 100+ PHPUnit feature test files.",
    ],
  },
  {
    title: "Backend Developer",
    company: "morb7",
    location: "Mansoura, Egypt",
    start: "2025-06",
    end: "2026-06",
    points: [
      "Built and enhanced multiple Laravel web applications, delivering new features and refactoring legacy code.",
      "Developed RESTful APIs and internal microservices, and server-rendered views with Blade.",
      "Worked on Jahzha, a Saudi shipping aggregator (Jul 2025 – Mar 2026): integrated shipping carrier APIs, built a dynamic monthly invoicing system for postpaid companies, and built the company dashboard, roles and permissions, and the Jahzha for Business website.",
      "Built and grew the Afaq Al-Syola classified ads & escrow brokerage platform (Jun 2025 – Jun 2026), integrated it with Jahzha for shipping, and migrated its legacy production database into the new system.",
      "Integrated third-party services, payment gateways, and external APIs to automate business workflows.",
      "Managed deployments, CI/CD pipelines, and Linux server configuration.",
    ],
  },
  {
    title: "Freelance Backend Developer",
    company: "Self-employed",
    location: "Cairo, Egypt",
    start: "2023",
    end: null,
    points: [
      "Delivered custom web applications for clients across e-commerce, booking, and service industries.",
      "Integrated Stripe, Paymob, Moyasar, and Tabby payments plus OAuth social logins (Google, Facebook, GitHub).",
      "Handled hosting, deployment, notifications (SMTP, Firebase), and ongoing maintenance.",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  description: string;
  liveUrl?: string;
  repo?: string; // public GitHub link, if any
  highlights: { title: string; text: string }[];
  engineTitle?: string;
  engineIntro?: string;
  engine?: { title: string; text: string }[]; // optional "how it works" steps
  weightsTitle?: string;
  weights?: { label: string; value: number }[];
  integrations?: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "ugarit",
    name: "UGARIT",
    tagline: "Multilingual AI translation platform — full-stack build",
    company: "Data Pulse",
    role: "Full-stack Developer (Laravel, React, Flutter)",
    period: "2026",
    summary:
      "AI translation platform that translates text, voice, images, and documents between many languages with automatic language detection — built end to end: Laravel API, React admin dashboard, landing page, and Flutter mobile app.",
    description:
      "UGARIT is an AI-powered translation app for the Saudi market. Users sign in with their phone number and translate text, speech, photos, and documents between many languages in chat-style threads, on a free ad-supported plan or paid ad-free plans, with an Arabic and English interface. I built the whole product from A to Z: the Laravel backend, the React admin dashboard, the landing page, and the Flutter mobile app — from the AI translation pipeline to subscriptions, usage metering, invoicing, and reports.",
    liveUrl: "https://front.kazamiza.com/ugarit/",
    highlights: [
      {
        title: "Flutter mobile app",
        text: "Cross-platform app with phone sign-in, chat-style translation threads, voice recording and text-to-speech, history and favorites, subscriptions, ads, and push notifications in Arabic and English.",
      },
      {
        title: "React dashboard & landing page",
        text: "Admin dashboard in React and TypeScript with live alerts, roles, CMS, and reports, plus a bilingual marketing landing page.",
      },
      {
        title: "AI translation pipeline",
        text: "Text, rewrite, voice, image, and document translation between many languages with automatic source-language detection, powered by Google Gemini, with structured JSON output validated against schemas and every AI request's cost logged.",
      },
      {
        title: "Subscriptions & invoicing",
        text: "Plans with quotes, checkout, upgrades, scheduled downgrades, admin grants, and expiry reminders, plus bilingual PDF invoices and tax — behind a payment gateway abstraction.",
      },
      {
        title: "Usage metering",
        text: "Per-service limits for each plan, usage counters and alerts, and bonus uses earned from rewarded ads verified on the server.",
      },
      {
        title: "Real-time admin dashboard",
        text: "Roles, permissions, and activity logs; live alerts over Laravel Reverb; CMS for plans, services, languages, and pages; and CSV reports for users, usage, and sales requests.",
      },
      {
        title: "Accounts & push notifications",
        text: "Phone OTP with JWT and refresh tokens, device management, personal data export and account deletion, and Firebase push sent to every device in its own language.",
      },
    ],
    integrations: ["Google Gemini AI", "Firebase Cloud Messaging", "Google AdMob", "Laravel Reverb"],
    stack: ["Laravel 12", "PHP", "MySQL", "React", "TypeScript", "Flutter", "Laravel Reverb", "Google Gemini"],
  },
  {
    slug: "voygo",
    name: "Voygo",
    tagline: "AI trip planner for Gulf travelers",
    company: "Data Pulse",
    role: "Backend Developer",
    period: "2026",
    summary:
      "Smart travel-planning platform where travelers answer a few questions and AI builds a day-by-day plan with verified places, budgets, and booking links — plus destination matching, an AI assistant, and travel tools.",
    description:
      "Voygo helps travelers from Saudi Arabia and the Gulf plan trips that fit their taste and budget. Google Gemini generates a full itinerary, which is checked against real places and priced in SAR, while travelers can match destinations to their preferences, chat with an AI assistant, and use practical tools on the road. I built the Laravel API that serves the website and the iOS and Android apps, plus the admin dashboard.",
    liveUrl: "https://front.kazamiza.com/voygo/",
    highlights: [
      {
        title: "AI itinerary generation",
        text: "Day-by-day plans with activities, expenses, and a budget split, generated by Gemini from structured prompts and JSON schemas, with revisions, translation, and PDF export.",
      },
      {
        title: "Destination matching",
        text: "A questionnaire that ranks destinations with a weighted score and hard exclusions for flights, visas, budget, and special requests, plus monthly destination rankings and comparisons.",
      },
      {
        title: "AI assistant with tools",
        text: "A chat assistant that can create and edit plans, search destinations, and answer FAQs by calling backend tools, with replies streamed in real time over Laravel Reverb.",
      },
      {
        title: "Verified, real-world data",
        text: "Places checked with the Google Places API, flight lookup and tracking, weather, live exchange rates, prayer times and Qibla, holidays, embassies, and emergency numbers.",
      },
      {
        title: "Plan unlocking & points",
        text: "Free plans show the first days, and full plans unlock through packages, subscriptions, or a points ledger protected with row-level locks.",
      },
      {
        title: "Background & scheduled work",
        text: "A dedicated AI queue for Gemini jobs and scheduled tasks for subscriptions, destination rankings, exchange rates, holidays, and flight, trip, and prayer notifications.",
      },
    ],
    integrations: ["Google Gemini AI", "Google Places API", "Flight data API", "Weather & exchange-rate APIs", "Firebase Cloud Messaging"],
    stack: ["Laravel 12", "PHP", "MySQL", "JWT", "Laravel Reverb", "Queues", "PHPUnit", "Google Gemini"],
  },
  {
    slug: "plan-go",
    name: "PlanGo",
    tagline: "Smart travel package platform",
    company: "Data Pulse",
    role: "Backend Developer",
    period: "2026",
    summary:
      "Bilingual travel booking platform with a smart recommendation engine that builds a complete, priced trip — flights, hotels, transfers, and a day-by-day program — from a traveller's preferences.",
    description:
      "PlanGo lets travellers book ready-made packages or generate a fully custom trip in one request. I built the Laravel backend that powers the customer app, the admin dashboard, and the travel provider portal — including the dynamic package engine, live flight and hotel integrations, payments, and real-time notifications.",
    liveUrl: "https://plango.sa/ar/",
    highlights: [
      {
        title: "Smart package recommendation engine",
        text: "Turns a few preferences — destination, dates, nights, trip type, travellers, hotel stars — into a complete itinerary with live prices in a single API call.",
      },
      {
        title: "Live flights & hotels",
        text: "NDC airline search and booking for international and domestic legs, plus Zentrum hotel availability with polygon and radius-based region search.",
      },
      {
        title: "Payments & commissions",
        text: "Paymob checkout with configurable commission markup applied to hotel and package pricing.",
      },
      {
        title: "Three API surfaces",
        text: "Customer, admin, and provider APIs with JWT authentication, roles & permissions, bookings, vouchers, invoices, and reports.",
      },
      {
        title: "Real-time & background work",
        text: "Real-time notifications with Laravel Reverb, and queued jobs that sync hotel content for cities and destinations.",
      },
      {
        title: "Bilingual & tested",
        text: "Full Arabic/English content and responses, covered by 100+ PHPUnit feature test files.",
      },
    ],
    engineTitle: "How the recommendation engine works",
    engineIntro:
      "A traveller picks a country or city, departure date, number of nights, trip type, travellers, and optional hotel stars, breakfast, and ground services. The engine then builds and prices the whole trip in one request:",
    engine: [
      {
        title: "Filter candidates",
        text: "Keep only active destinations that are open in the travel season (including year-wrapping seasons) and match the chosen trip type.",
      },
      {
        title: "Score each destination",
        text: "Compute a weighted score from popularity, route proximity, nights fit, travel time, and trip-type match. Weights are configurable by the admin.",
      },
      {
        title: "Build the route",
        text: "Pick the best-scoring anchor city, then chain the closest suitable destinations — the number of cities depends on the trip length.",
      },
      {
        title: "Distribute the nights",
        text: "Split the requested nights across cities while respecting each city's minimum, maximum, and recommended stay.",
      },
      {
        title: "Price it live",
        text: "Search flights (NDC), select the best-value hotel rooms (Zentrum), and add airport transfers, city-to-city cars, and program activities with commission.",
      },
      {
        title: "Handle the edge cases",
        text: "Early-morning arrivals trigger early check-in or a transit-hotel night, flights are skipped when the traveller is already in the city, and long single-city stays get two hotels.",
      },
    ],
    weightsTitle: "Destination score weights (admin-configurable)",
    weights: [
      { label: "Destination popularity", value: 50 },
      { label: "Route proximity", value: 25 },
      { label: "Nights fit", value: 15 },
      { label: "Travel time", value: 5 },
      { label: "Trip type match", value: 5 },
    ],
    integrations: ["NDC airline API", "Zentrum Hub hotels", "Paymob payments", "Laravel Reverb"],
    stack: ["Laravel 12", "PHP", "MySQL", "JWT", "Laravel Reverb", "Queues", "Laravel Excel", "PHPUnit"],
  },
  {
    slug: "mogwharat",
    name: "Mogwharat",
    tagline: "Multi-vendor gold & jewelry marketplace",
    company: "Data Pulse",
    role: "Backend Developer",
    period: "2026",
    summary:
      "Saudi multi-vendor marketplace where jewelry stores sell gold and silver pieces priced live from the daily gold market — with merchant subscriptions, used-gold buy-back, influencer commissions, and paid ads.",
    description:
      "Mogwharat connects leading jewelry brands in Saudi Arabia with customers on one bilingual (Arabic/English) platform. I built the Laravel backend behind the customer storefront, the merchant portal, and the admin dashboard — including live metal pricing, payments, shipping, wallets, and commissions.",
    liveUrl: "https://front.kazamiza.com/mogwharat/",
    highlights: [
      {
        title: "Live gold-based pricing",
        text: "A scheduled job pulls gold and silver prices from metals.dev for every karat, and each product is re-priced automatically from its weight, making cost, and merchant margin.",
      },
      {
        title: "Multi-vendor merchant portal",
        text: "Merchants subscribe to monthly or yearly packages, manage products and variants, offers, orders, shipping companies, staff permissions, wallets, and bank accounts.",
      },
      {
        title: "Payments, shipping & wallets",
        text: "MyFatoorah checkout, SMSA shipping with tracking, and merchant and admin wallets where funds are released when an order is delivered.",
      },
      {
        title: "Influencer commission system",
        text: "Influencers get discount codes; when an order using their code is delivered, the commission is credited to their wallet automatically and they can request payouts.",
      },
      {
        title: "Used-gold buy-back",
        text: "Customers sell their old gold or silver by karat and weight at the daily used-metal price and book a pickup, with status updates by notification and email.",
      },
      {
        title: "Engagement & trust features",
        text: "Paid merchant consultations with real-time chat, reviews and ratings, merchant follows, loyalty coins, stolen-jewelry reports, paid ad placements, and photography bookings.",
      },
    ],
    engineTitle: "How live pricing works",
    engineIntro: "Product prices are never stored as a fixed number — they follow the gold market:",
    engine: [
      {
        title: "Fetch market prices",
        text: "A scheduled command calls the metals.dev API and stores the price per gram for 24K, 22K, 21K, 18K gold and 925 silver.",
      },
      {
        title: "Price every product",
        text: "Price = (gold price per gram + making cost per gram + merchant profit per gram) × weight, plus tax — calculated per product and per variant.",
      },
      {
        title: "Apply offers & coupons",
        text: "Merchant offers, platform coupons, and influencer codes are applied at checkout before payment through MyFatoorah.",
      },
      {
        title: "Release funds on delivery",
        text: "Once the order is delivered, the merchant's share, platform fees, and any influencer commission are credited to the right wallets.",
      },
    ],
    integrations: ["metals.dev prices", "MyFatoorah payments", "SMSA shipping", "Firebase notifications"],
    stack: ["Laravel 12", "PHP", "MySQL", "JWT", "Laravel Reverb", "Laravel Excel", "Firebase FCM", "Google OAuth"],
  },
  {
    slug: "jahzha",
    name: "Jahzha",
    tagline: "Shipping aggregator & B2B logistics brokerage",
    company: "morb7",
    role: "Backend Developer",
    period: "Jul 2025 – Mar 2026",
    summary:
      "Saudi shipping platform that integrates with local and international carriers so individuals and businesses can compare rates, book, pay, print labels, and track parcels in one place.",
    description:
      "Jahzha is a shipping aggregator and logistics broker in Saudi Arabia. Instead of contracting carriers one by one, customers and merchants enter their shipment details, compare live offers from a network of 100+ carriers, pay from a prepaid wallet, and track the parcel to delivery. At morb7 I worked on the shipping-carrier integrations, a dynamic monthly invoicing system for postpaid companies, the company dashboard with roles and permissions, and the Jahzha for Business website.",
    liveUrl: "https://company.jahzha.com.sa/",
    highlights: [
      {
        title: "Shipping carrier integrations",
        text: "Integrated local and international carriers through their APIs to fetch live rates, create shipments, generate shipping labels, and sync tracking statuses — behind one common interface so new carriers can be added easily.",
      },
      {
        title: "Company dashboard",
        text: "Built the dashboard businesses use to create and manage shipments, compare carrier offers, follow tracking, and manage their wallet balance and shipping history.",
      },
      {
        title: "Dynamic monthly invoicing",
        text: "For companies on monthly postpaid packages, an invoice opens automatically with their first shipment of the month, collects every shipment until the month ends, and then locks the account from new shipments until the invoice is paid.",
      },
      {
        title: "Roles & permissions",
        text: "Implemented role-based access control so each company can add team members and control exactly what every user can see and do.",
      },
      {
        title: "Jahzha for Business website",
        text: "Built the company-facing website (company.jahzha.com.sa) with service pages, sign-up and login, billing and subscription details, and FAQs.",
      },
    ],
    engineTitle: "How a shipment flows",
    engine: [
      { title: "Enter the shipment", text: "The customer sets origin and destination (domestic or international) plus the parcel weight and size." },
      { title: "Compare carrier offers", text: "The backend requests rates from the integrated carriers and returns them ranked by price and delivery time." },
      { title: "Book & pay", text: "The customer picks a carrier and pays online or from their wallet; the shipment is created with the carrier through its API." },
      { title: "Label & tracking", text: "A shipping label is generated for drop-off or pickup, and status updates are tracked until delivery." },
    ],
    integrations: ["Shipping carrier APIs", "Wallet payments (Mada, Visa, Apple Pay)", "Shipment tracking"],
    stack: ["Laravel", "PHP", "MySQL", "REST APIs", "Carrier API Integration", "Roles & Permissions", "Billing & Invoicing"],
  },
  {
    slug: "afaq-alsyola",
    name: "Afaq Al-Syola",
    tagline: "Classified ads & escrow trade brokerage platform",
    company: "morb7",
    role: "Backend Developer",
    period: "Jun 2025 – Jun 2026",
    summary:
      "Saudi classified-ads marketplace with a trusted brokerage service that holds the buyer's payment until the deal is completed, connected to Jahzha for shipping.",
    description:
      "Afaq Al-Syola combines classified ads across many categories with a trade brokerage (wasata) service: the platform acts as an independent middleman between buyer and seller and releases the money only when the deal is completed on the agreed terms. I built the backend system at morb7 and kept growing it over a year — including connecting it to Jahzha for shipping and migrating the legacy production database into the new system.",
    liveUrl: "https://www.afaqalsyola.com.sa/",
    highlights: [
      {
        title: "Classified ads marketplace",
        text: "Ads across services, cars, electronics, furniture, jobs, tools, and more, with featured listings, city filters, and sorting by price, rating, and views.",
      },
      {
        title: "Escrow brokerage flow",
        text: "Brokerage requests where the platform holds the buyer's payment, tracks the deal, and releases funds to the seller after confirmation, with fees, commissions, and dispute handling.",
      },
      {
        title: "Jahzha shipping integration",
        text: "Connected the platform to Jahzha through its API so brokered deals can be shipped and tracked through Jahzha's network of carriers.",
      },
      {
        title: "Legacy database migration",
        text: "Migrated and merged Afaq's existing production database into the new system, keeping users, ads, and transaction history intact.",
      },
      {
        title: "Web & mobile API",
        text: "One backend serving the website and the iOS and Android apps.",
      },
    ],
    engineTitle: "How a brokered deal works",
    engine: [
      { title: "Open a brokerage request", text: "Buyer and seller agree on a deal from an ad, and a brokerage request is opened with the agreed terms." },
      { title: "Buyer pays the platform", text: "The buyer's payment is held by Afaq as an independent middleman instead of going straight to the seller." },
      { title: "Ship through Jahzha", text: "When the item needs delivery, the shipment is created and tracked through the Jahzha integration." },
      { title: "Confirm & release", text: "After the buyer confirms receipt, the platform releases the money to the seller minus fees; disputes follow the platform's resolution policy." },
    ],
    integrations: ["Jahzha shipping API", "Payment gateway", "iOS & Android apps"],
    stack: ["Laravel", "PHP", "MySQL", "REST APIs", "Data Migration", "Third-party API Integration"],
  },
  {
    slug: "sahrah-oud",
    name: "Sahrah Oud",
    tagline: "Evening events & entertainment services marketplace",
    company: "Data Pulse",
    role: "Backend Developer",
    period: "2026",
    summary:
      "Bilingual marketplace for evening gatherings: venues publish lounges, events, and artists for booking, and service providers sell packages — with wallet escrow, subscriptions, and accounting sync to Daftra.",
    description:
      "Sahrah Oud connects customers with evening entertainment. Venue companies list lounges and events with their artists, customers book and review them, and service providers offer packages that customers order. I built the Laravel backend behind the customer app, the provider and company apps, and the admin panel, including payments held in a wallet until orders are completed and automatic invoicing in Daftra.",
    liveUrl: "https://sahratoud.com/",
    highlights: [
      {
        title: "Four-sided platform",
        text: "Separate APIs and auth for customers, service providers, and venue companies, plus an admin panel with roles and permissions, CMS pages, geography, orders, bookings, and withdrawals.",
      },
      {
        title: "Events & bookings",
        text: "Companies manage lounges, events, event artists, and features; customers book events, favourite and review them, and companies follow bookings and statistics.",
      },
      {
        title: "Wallet escrow & withdrawals",
        text: "Customer payments are held in a wallet, released to the provider when an order is completed and refunded on cancellation — all inside database transactions with commission and VAT.",
      },
      {
        title: "Daftra accounting integration",
        text: "Each order creates the client and a VAT invoice for the platform commission in Daftra and records its payment, through retrying queued jobs that are safe to re-run.",
      },
      {
        title: "Subscriptions",
        text: "Subscription packages for companies and providers, with a daily job that expires ended subscriptions.",
      },
      {
        title: "Messaging & notifications",
        text: "Real-time chat over Socket.IO, OTP and SMS via 4Jawaly, Firebase push notifications, and in-app notifications in Arabic and English.",
      },
    ],
    engineTitle: "How a service order works",
    engine: [
      { title: "Order a package", text: "The customer picks a provider's package and pays by wallet, card, or bank transfer." },
      { title: "Hold the payment", text: "The amount is held in escrow in the wallet while the provider accepts, starts, and completes the order." },
      { title: "Complete & release", text: "On completion the provider's share is released to their wallet after commission and VAT; cancellations are refunded." },
      { title: "Invoice in Daftra", text: "A queued job registers the client and issues the commission invoice and payment in Daftra automatically." },
    ],
    integrations: ["Daftra accounting", "4Jawaly SMS", "Firebase FCM", "Socket.IO chat"],
    stack: ["Laravel", "PHP", "MySQL", "JWT", "Queues", "Redis", "Laravel Excel", "Socket.IO"],
  },
  {
    slug: "hisn",
    name: "Hisn",
    tagline: "Islamic azkar, books & reminders app",
    company: "Data Pulse",
    role: "Backend Developer",
    period: "2026",
    summary:
      "Bilingual Islamic app with daily azkar, duas, a library of Islamic books with audio and explanations, smart reminders, and prayer times — powered by a Laravel API and an admin dashboard.",
    description:
      "Hisn is a free, ad-free Islamic companion app: morning and evening azkar with their evidence, a digital tasbeeh counter, duas, books such as Hisn Al-Muslim organised into chapters and sections, recitations, and reminder notifications. I built the Laravel backend that serves the mobile app and the admin dashboard used to manage all of its content.",
    liveUrl: "https://hisnsa.com/",
    highlights: [
      {
        title: "Islamic books library",
        text: "Books organised into chapters, sections, and content entries with Arabic and English text, audio, references, vocabulary, explanations, and target counts — with large PDF uploads in chunks.",
      },
      {
        title: "Azkar & duas",
        text: "Azkar with several target counts and duas by category, with dhikr content imported from an external Islamic API by a console command.",
      },
      {
        title: "Arabic-aware search",
        text: "One search across books, content, azkar, and duas that ignores diacritics and Arabic letter variants.",
      },
      {
        title: "Scheduled push notifications",
        text: "Firebase notifications sent by a scheduler every minute for one-time and daily reminders, plus replies to user inquiries sent straight to the device.",
      },
      {
        title: "Admin dashboard & analytics",
        text: "Sanctum-secured dashboard for content, FAQs, pages, and settings, with app analytics such as most-viewed sections by device.",
      },
    ],
    integrations: ["Firebase FCM", "Islamic content API"],
    stack: ["Laravel 12", "PHP", "MySQL", "Sanctum", "Firebase", "Pest"],
  },
];

// The interactive "Try the projects yourself" section on the home page.
// "live" sites load in an iframe; "photo" sites block embedding (X-Frame-Options),
// so they show full-page screenshots from /public/shots/<slug>-desktop.jpg and -phone.jpg.
export type ShowcaseItem = { slug: string; short: string; embed: "live" | "photo"; points: string[] };

export const showcase: ShowcaseItem[] = [
  {
    slug: "plan-go",
    short: "Travel packages priced live",
    embed: "live",
    points: [
      "A recommendation engine that scores destinations, chains them into a route and splits the nights.",
      "Live NDC flights, Zentrum hotels and Paymob checkout with commission pricing.",
      "Three APIs over 80+ models, covered by 100+ feature test files.",
    ],
  },
  {
    slug: "voygo",
    short: "AI trip planner",
    embed: "live",
    points: [
      "Gemini drafts day-by-day plans from structured prompts and JSON schemas.",
      "Every suggested place is checked against Google Places before travellers see it.",
      "A chat assistant that edits plans by calling backend tools, streamed over Reverb.",
    ],
  },
  {
    slug: "ugarit",
    short: "AI translation, built end to end",
    embed: "live",
    points: [
      "Text, voice, photo and document translation with automatic language detection.",
      "I built the Laravel API, React dashboard, this landing page and the Flutter app.",
      "Per-plan usage limits, subscriptions and bilingual PDF invoices.",
    ],
  },
  {
    slug: "mogwharat",
    short: "Gold marketplace, live pricing",
    embed: "live",
    points: [
      "Every product is re-priced from the day's gold rate for its karat, weight, making cost and margin.",
      "Merchant subscriptions, MyFatoorah payments and SMSA shipping.",
      "Wallets that release money to merchants and influencers on delivery.",
    ],
  },
  {
    slug: "jahzha",
    short: "Compare 100+ shipping carriers",
    embed: "photo",
    points: [
      "Carrier APIs behind one interface for rates, labels and tracking.",
      "Monthly postpaid invoices that lock new shipments until they're paid.",
      "The company dashboard and its roles and permissions.",
    ],
  },
  {
    slug: "afaq-alsyola",
    short: "Classified ads with escrow",
    embed: "live",
    points: [
      "The platform holds the buyer's payment until the deal is done, then pays the seller.",
      "Brokered deals ship through the Jahzha API.",
      "Migrated the old production database without losing any history.",
    ],
  },
  {
    slug: "sahrah-oud",
    short: "Booking musicians and venues",
    embed: "photo",
    points: [
      "Separate APIs for customers, service providers and venues, plus an admin panel.",
      "Wallet escrow with commission and VAT, refunded on cancellation.",
      "Daftra invoices issued by queued jobs that are safe to retry.",
    ],
  },
  {
    slug: "hisn",
    short: "Azkar, books and reminders",
    embed: "photo",
    points: [
      "Search that ignores Arabic diacritics and letter variants.",
      "A library of books split into chapters, with audio and explanations.",
      "Reminders pushed through Firebase by a scheduler that runs every minute.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["PHP", "SQL", "JavaScript", "TypeScript", "Dart", "HTML", "CSS"] },
  { group: "Frameworks", items: ["Laravel", "Livewire", "Filament", "Blade", "React", "Flutter", "Bootstrap"] },
  { group: "APIs & Auth", items: ["RESTful APIs", "JWT", "Sanctum", "OAuth (Google, Facebook, GitHub, LinkedIn)", "WebSockets / Reverb"] },
  { group: "Payments", items: ["Paymob", "MyFatoorah", "Stripe", "Moyasar", "Tabby", "PayPal"] },
  { group: "AI", items: ["LLM integration", "Structured AI output", "AI tool calling", "AI cost tracking", "Prompt engineering"] },
  {
    group: "Integrations",
    items: [
      "Accounting systems",
      "Flight booking",
      "Hotel booking",
      "Shipping carriers",
      "SMS gateways",
      "WhatsApp messaging",
      "Push notifications",
      "Mobile ads",
      "Maps & places",
      "Live market prices",
    ],
  },
  { group: "Databases", items: ["MySQL", "SQLite", "SQL Server", "Redis", "Eloquent ORM", "Query Optimization"] },
  { group: "Architecture", items: ["OOP", "SOLID", "MVC / HMVC", "Design Patterns", "Microservices", "Queues & workers"] },
  { group: "Testing & Tools", items: ["PHPUnit", "Pest", "Postman", "Xdebug", "Git & GitHub", "GitHub Actions", "CI/CD", "Docker", "Linux"] },
];

export const education = {
  degree: "Bachelor of Computer Science (Artificial Intelligence)",
  school: "Mansoura University",
  period: "2020 – 2024",
  note: "Grade: Very Good · Graduation project “Go Smart” graded A",
};

export const courses = [
  { name: "Backend Development Program", org: "CCIC, Mansoura University", period: "Jul 2023 – Oct 2023" },
  { name: "30 Days to Learn Laravel", org: "Laracasts", period: "May 2024 – Jun 2024" },
  { name: "Transact-SQL with SQL Server", org: "MaharaTech", period: "" },
];

const monthFmt = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });
export const fmtMonth = (ym: string | null) =>
  !ym ? "Present" : ym.length === 4 ? ym : monthFmt.format(new Date(`${ym}-01T00:00:00Z`));

export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

// Relative to metadataBase (which already includes the /portfolio base path).
export const ogImages = [{ url: "og.png", width: 1200, height: 630, alt: `${site.name} — ${site.role}` }];

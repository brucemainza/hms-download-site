/**
 * Everything the site says, in one place, so wording changes never touch
 * components.
 */

export const site = {
  name: "HMS",
  title: "HMS: find your next home in Zambia",
  description:
    "Boarding houses, rentals and homes for sale across Zambia. Search on a live map, pay with mobile money, or list your own place. Download the Android app.",
  kicker: "Android app · Lusaka, Zambia",
} as const;

export const nav = [
  { label: "The app", href: "#app" },
  { label: "Screens", href: "#screens" },
  { label: "Download", href: "#download" },
] as const;

/** The hero headline, one entry per line; `accent` lines are italic serif. */
export const heroLines: { text: string; accent?: boolean }[] = [
  { text: "Find" },
  { text: "your next" },
  { text: "home", accent: true },
  { text: "in Zambia." },
];

export const heroIntro =
  "Boarding houses, rentals and homes for sale, searched on a live map, paid for with mobile money, and listed by anyone.";

export const marquee = [
  "Boarding houses",
  "Rentals",
  "Homes for sale",
  "Mobile money",
  "Live map",
  "Lusaka",
  "120 Hz smooth",
  "List your place",
];

export const features = [
  {
    number: "01",
    title: "Discover",
    body: "Browse boarding houses, rentals and homes for sale with real photos, prices and amenities, and filter by the areas you care about.",
  },
  {
    number: "02",
    title: "Map",
    body: "Every listing sits on the map. Your own town shows at the top, and any area, road or landmark is a search away.",
  },
  {
    number: "03",
    title: "Pay",
    body: "Book rooms and rentals with Airtel Money, MTN Money or Zamtel Kwacha. Buying? Call, WhatsApp or text the seller.",
  },
  {
    number: "04",
    title: "List",
    body: "Anyone can list. Add photos, set a price and pin the exact spot on the map in a few minutes.",
  },
] as const;

export interface Screen {
  src: string;
  alt: string;
  caption: string;
}

export const screens: Screen[] = [
  { src: "/media/screens/onboarding1.webp", alt: "Onboarding: Find your next home", caption: "Welcome" },
  { src: "/media/screens/home.webp", alt: "Home screen with search and listings", caption: "Home" },
  { src: "/media/screens/home_collapsed.webp", alt: "Home scrolled, showing the current town", caption: "Your town" },
  { src: "/media/screens/map.webp", alt: "Map of listings across Lusaka", caption: "Map" },
  { src: "/media/screens/filters.webp", alt: "Filters with location, price and amenities", caption: "Filters" },
  { src: "/media/screens/onboarding2.webp", alt: "Onboarding: See it on the map", caption: "On the map" },
  { src: "/media/screens/onboarding3.webp", alt: "Onboarding: Pay with mobile money", caption: "Mobile money" },
  { src: "/media/screens/onboarding4.webp", alt: "Onboarding: List your property", caption: "List yours" },
  { src: "/media/screens/login.webp", alt: "Sign in screen", caption: "Sign in" },
];

export const installSteps = [
  { number: "01", title: "Scan or tap", body: "Point your camera at the code, or tap the download button on your phone." },
  { number: "02", title: "Allow the install", body: "Android asks once to allow installs from your browser. Choose Allow." },
  { number: "03", title: "Open HMS", body: "Tap Open. You are in: find, map, pay and list." },
] as const;

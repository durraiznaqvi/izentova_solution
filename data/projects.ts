export type Shot = { src: string; alt: string; w: number; h: number };

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  card: { src: string; alt: string };
  tagline: string;
  intro: string;
  facts: { label: string; value: string }[];
  link: { href: string; label: string };
  layout: "wide" | "phone";
  shots: Shot[];
  problem: string;
  approach: string;
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: "zubis-nursery",
    title: "Zubi's Nursery",
    category: "Website Development",
    summary:
      "A warm, easy-to-navigate website for a childcare nursery, designed around the idea of a nurturing environment where little minds grow, explore, and flourish.",
    card: { src: "/work/card-nursery.webp", alt: "Zubi's Nursery website homepage" },
    tagline: "A calm, family-friendly website for an EYFS-inspired nursery",
    intro:
      "The site covers what a prospective family needs: the Curiosity Approach and Hygge-inspired ethos, an EYFS curriculum from the Baby Room to Preschool, the food philosophy and daily meals, and hours, fees and funding.",
    facts: [
      { label: "Client", value: "Zubi's Nursery" },
      { label: "Role", value: "Website design and build" },
      { label: "Sector", value: "Childcare and early education" },
      { label: "Built with", value: "React, CSS, RAG, Zanderio AI, Hostinger" },
    ],
    link: { href: "https://www.zubisnursery.com/", label: "Visit zubisnursery.com" },
    layout: "wide",
    shots: [
      { src: "/work/nursery-home.webp", alt: "Homepage", w: 1400, h: 600 },
      { src: "/work/nursery-about.webp", alt: "About Us page", w: 1400, h: 613 },
      { src: "/work/nursery-curriculum.webp", alt: "Curriculum page", w: 1400, h: 607 },
      { src: "/work/nursery-food.webp", alt: "Healthy Eating page", w: 1400, h: 610 },
      { src: "/work/nursery-admissions.webp", alt: "Admissions and Fees page", w: 1400, h: 605 },
    ],
    problem:
      "The nursery had no website. Interested parents couldn't learn about it, see what a day there looked like, or get in touch beyond word of mouth and a phone number.",
    approach:
      "We designed and built a welcoming homepage and dedicated pages for About Us, Curriculum, Healthy Eating, and Admissions and Fees, with a clear \"Book Visit\" action throughout, natural tones and simple navigation.",
    outcome:
      "Parents can now see the curriculum and daily routine, check hours, fees and funding, and book a visit from the site, giving new families a clear first point of contact.",
  },
  {
    slug: "sports-science-academy",
    title: "Sports Science Academy",
    category: "Website Design & Development",
    summary:
      "A pre-launch product landing page introducing a non-wearable athlete management system, built to establish credibility and generate interest ahead of launch.",
    card: { src: "/work/card-academy.webp", alt: "Sports Science Academy landing page" },
    tagline: "Train with awareness. Progress with purpose.",
    intro:
      "Sports Science is developing a non-wearable athlete management system focused on human movement and biomechanics. The landing page gives the product a strong digital identity and a clear point of contact ahead of launch.",
    facts: [
      { label: "Client", value: "Sports Science" },
      { label: "Role", value: "Website design and development" },
      { label: "Sector", value: "Sports and sports technology" },
      { label: "Built with", value: "Node.js, React, CSS, Render, AI Agents" },
    ],
    link: { href: "https://sportsscienceacademy.onrender.com/", label: "Visit the live site" },
    layout: "wide",
    shots: [
      { src: "/work/academy-home.webp", alt: "Homepage", w: 1400, h: 643 },
      { src: "/work/academy-movement.webp", alt: "Movement section", w: 1400, h: 644 },
      { src: "/work/academy-profile.webp", alt: "Athlete Profile section", w: 1400, h: 646 },
      { src: "/work/academy-assistant.webp", alt: "Assistant section", w: 1400, h: 654 },
      { src: "/work/academy-early-access.webp", alt: "Early Access section", w: 1400, h: 650 },
    ],
    problem:
      "An innovative product was in development with no platform to introduce it to sports organisations. The technical concept had to be clear and credible without overstating pre-launch capabilities.",
    approach:
      "We designed and built a focused, product-led landing page that explains the concept in accessible language: what the product is, the problem it addresses and how to connect with the team.",
    outcome:
      "Sports Science now has a professional digital presence to introduce its technology, build awareness and start conversations ahead of launch.",
  },
  {
    slug: "sports-science-academy-app",
    title: "Sports Science Academy App",
    category: "App Development",
    summary:
      "An AI-powered movement analysis app that helps athletes understand, improve, and track their performance.",
    card: { src: "/work/card-app.webp", alt: "Three screens from the Sports Science Academy app" },
    tagline: "Understand. Improve. Perform.",
    intro:
      "Movement capture, evidence-based coaching and assessment reporting in one athlete-facing app, part of the wider Sports Science Academy platform.",
    facts: [
      { label: "Client", value: "Sports Science" },
      { label: "Role", value: "App development" },
      { label: "Sector", value: "Sports and sports technology" },
      { label: "Built with", value: "Python, Computer Vision, AI/ML, Pose Estimation, Biomechanics" },
    ],
    link: { href: "https://sportsscienceacademy.onrender.com/", label: "Learn more at the website" },
    layout: "phone",
    shots: [
      { src: "/work/app-onboarding.webp", alt: "Onboarding", w: 589, h: 1280 },
      { src: "/work/app-home.webp", alt: "Motion tracking and workout logging", w: 560, h: 1217 },
      { src: "/work/app-coach.webp", alt: "AI coach", w: 560, h: 1217 },
      { src: "/work/app-report.webp", alt: "Movement assessment report", w: 560, h: 1217 },
    ],
    problem:
      "Sports Science needed a non-wearable athlete management system that could analyse human movement and biomechanics without sensors or additional hardware.",
    approach:
      "We built a custom platform from the ground up: human skeleton detection, movement tracking, biomechanical analysis, athlete profiles and data management, and centralised athlete monitoring.",
    outcome:
      "A scalable foundation for athlete assessment and biomechanics, designed to evolve with the needs of athletes, coaches and sports organisations.",
  },
];

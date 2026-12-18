export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://mohammadmoin.vercel.app"
).replace(/\/+$/, "");

/* Self-hosted 680×680 profile image used by Person structured data. */
export const PROFILE_IMAGE = "/assets/profile.webp";
export const SOCIAL_IMAGE = "/opengraph-image";

export const siteMetadata = {
  title:
    "Mohammad Moin | Software Engineering Consultant & Corporate Technology Trainer",
  description:
    "Mohammad Moin is an independent software engineering consultant and corporate technology trainer in Bengaluru, India. He helps organizations build maintainable web and mobile products, modernize frontend architecture, and develop engineering capability through practical corporate training.",
  keywords: [
    "Mohammad Moin",
    "Mohammad Moin software engineer",
    "Mohammad Moin consultant",
    "Mohammad Moin corporate trainer",
    "software engineering consultant Bengaluru",
    "freelance software consultant India",
    "corporate technology trainer India",
    "frontend architecture consultant",
    "React consultant",
    "Angular consultant",
    "React Native consultant",
    "TypeScript consultant",
    "Node.js consultant",
    "enterprise application architecture",
    "engineering team training",
    "Angular corporate training",
    "React corporate training",
    "Node.js corporate training",
  ],
};

const personId = `${SITE_URL}/#person`;

export const personSchema = {
  "@type": "Person",
  "@id": personId,
  name: "Mohammad Moin",
  alternateName: "Moin",
  url: SITE_URL,
  image: `${SITE_URL}${PROFILE_IMAGE}`,
  email: "mailto:mohammadmoin.tech@gmail.com",
  sameAs: [
    "https://github.com/mdmoin7",
    "https://www.linkedin.com/in/mohammadmoin/",
  ],
  jobTitle: "Independent Software Engineering Consultant & Corporate Technology Trainer",
  description: siteMetadata.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Software Engineering",
    "Frontend Architecture",
    "React",
    "Angular",
    "React Native",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "NestJS",
    "Next.js",
    "Nx Monorepo",
    "Micro Frontends",
    "Module Federation",
    "Microsoft Azure",
    "Terraform",
    "Microsoft Entra ID",
    "Dataverse",
    "Enterprise Application Architecture",
    "Artificial Intelligence",
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "RAG Systems",
    "Vector Search",
    "Corporate Technology Training",
    "Engineering Enablement",
    "Curriculum Design",
  ],
};

export const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/about#profile`,
  url: `${SITE_URL}/about`,
  name: "About Mohammad Moin",
  description:
    "Professional profile of Mohammad Moin, an independent software engineering consultant and corporate technology trainer.",
  mainEntity: { "@id": personId },
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Mohammad Moin",
  description: siteMetadata.description,
  publisher: { "@id": personId },
};

export function getJsonLd() {
  return [
    { "@context": "https://schema.org", ...personSchema },
    { "@context": "https://schema.org", ...websiteSchema },
  ];
}

import type { NextConfig } from "next";

const legacySlugs = [
  [
    "https-daddieshinor-com-how-to-build-a-personal-brand",
    "how-to-build-a-personal-brand",
  ],
  [
    "https-daddieshinor-com-should-you-shave-before-a-date",
    "should-you-shave-before-a-date",
  ],
  [
    "from-ajegunles-hustle-to-ibadans-grind-how-i-built-fynaro-from-nothing",
    "from-ajegunle-to-building-fynaro",
  ],
  [
    "welcome-to-daddieshinor-the-art-of-building-failing-and-rising-again",
    "welcome-to-daddieshinor",
  ],
  [
    "16-signs-youre-a-dangerous-person",
    "16-signs-youre-a-dangerous-person-quiet-power-most-people-miss",
  ],
  [
    "16-signs-you-are-an-attractive-person",
    "16-signs-youre-an-attractive-person-and-dont-even-realize-it",
  ],
];

const legacyArticles = [
  "the-art-of-becoming-unavailable",
  "dreaming-out-loud-reclaiming-aspirations",
  "how-gym-discipline-helped-me-level-up-in-tech-growth",
  "before-you-stress-about-your-goals",
  "tech-has-made-us-gods-but-we-still-dont-know-what-to-do-with-power",
  "be-so-productive-until-it-feels-illegal-tips",
  "smartphone-productivity-your-phone-is-smarter-than-how-you-use-it",
];

const nextConfig: NextConfig = {
  images: {
    qualities: [70, 75, 85],
    remotePatterns: [
      { protocol: "https", hostname: "daddieshinor.com" },
      { protocol: "https", hostname: "api.daddieshinor.com" },
      { protocol: "https", hostname: "www.daddieshinor.com" },
      { protocol: "https", hostname: "i0.wp.com" },
      { protocol: "https", hostname: "i1.wp.com" },
      { protocol: "https", hostname: "i2.wp.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "http", hostname: "daddieshinor.com" },
      { protocol: "http", hostname: "api.daddieshinor.com" },
    ],
  },

  async redirects() {
    return [
      {
        source: "/category/life-and-real-talk",
        destination: "/life",
        permanent: true,
      },
      {
        source: "/about-daddieshinor",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/category/uncategorized/tech-and-creativity",
        destination: "/tech",
        permanent: true,
      },

      ...legacySlugs.flatMap(([oldSlug, newSlug]) => [
        {
          source: `/${oldSlug}`,
          destination: `/essays/${newSlug}`,
          permanent: true,
        },
        {
          source: `/essays/${oldSlug}`,
          destination: `/essays/${newSlug}`,
          permanent: true,
        },
      ]),

      ...legacyArticles.map((slug) => ({
        source: `/${slug}`,
        destination: `/essays/${slug}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
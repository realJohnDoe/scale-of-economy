// --- Types ---
export type Source = {
  name: string;
  url: string;
};

export type CircleData = {
  id: number;
  name: string;
  groupPredicate:
  | "living in"
  | "living in the"
  | "working at"
  | "working at the"
  | "attending"
  | "associated with"
  | null;
  numberOfPersons: number;
  turnOverPredicate?: string;
  yearlyTurnOver: number;
  context?: string;
  /** A short fun fact, shown below the context. Not every entity has one. */
  trivia?: {
    text: string;
    source: Source;
  };
  imageFileName: string | null;
  sources: Source[];
};

const EARN_PREDICATE = "earning each day"
const STORE_PREDICATE = "bringing in each day"
const COUNTRY_PREDICATE = "generating each day"
const COMPANY_PREDICATE = "turning over each day"

// --- Constants ---
export const circlesData: CircleData[] = [
  {
    id: 1,
    name: "You",
    groupPredicate: null,
    numberOfPersons: 1,
    turnOverPredicate: EARN_PREDICATE,
    yearlyTurnOver: 54400,
    imageFileName: "images/you.webp",
    sources: [
      {
        name: "Statista",
        url: "https://www.statista.com/statistics/416207/average-annual-wages-germany-y-on-y-in-euros/"
      },
      {
        name: "ECB",
        url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html"
      }
    ],
  },
  {
    id: 2,
    name: "A typical Family",
    groupPredicate: "living in",
    numberOfPersons: 3,
    turnOverPredicate: EARN_PREDICATE,
    yearlyTurnOver: 108800,
    imageFileName: "images/family.webp",
    sources: [
      {
        name: "Statista",
        url: "https://www.statista.com/statistics/416207/average-annual-wages-germany-y-on-y-in-euros/"
      },
      {
        name: "ECB",
        url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html"
      }
    ],
  },
  {
    id: 3,
    name: "A typical circle of friends",
    groupPredicate: null,
    numberOfPersons: 30,
    turnOverPredicate: EARN_PREDICATE,
    yearlyTurnOver: 816000,
    imageFileName: "images/friends.webp",
    sources: [
      {
        name: "Statista",
        url: "https://www.statista.com/statistics/416207/average-annual-wages-germany-y-on-y-in-euros/"
      },
      {
        name: "ECB",
        url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html"
      }
    ],
  },
  {
    id: 7,
    name: "an average Walmart store",
    groupPredicate: "working at",
    numberOfPersons: 191,
    turnOverPredicate: STORE_PREDICATE,
    yearlyTurnOver: 64970000,
    imageFileName: "images/walmart.webp",
    trivia: {
      text: "With about 2.1 million staff, Walmart is the world's largest private employer",
      source: {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Walmart",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Walmart",
      },
    ],
  },
  {
    id: 8,
    name: "Germany",
    groupPredicate: "living in",
    numberOfPersons: 83467000,
    turnOverPredicate: COUNTRY_PREDICATE,
    yearlyTurnOver: 5470000000000,
    imageFileName: "images/germany.webp",
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Germany"
      }
    ],
  },
  {
    id: 9,
    name: "Bosch",
    groupPredicate: "working at",
    numberOfPersons: 413000,
    turnOverPredicate: COMPANY_PREDICATE,
    yearlyTurnOver: 102830000000,
    imageFileName: "images/bosch.webp",
    trivia: {
      text: "About 94% of Bosch is owned by a charity, the Robert Bosch Stiftung",
      source: {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Bosch_(company)",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Bosch_(company)"
      },
      {
        name: "Bosch",
        url: "https://www.bosch.com/company/annual-report/"
      },
      {
        name: "ECB",
        url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html"
      }
    ],
  },
  {
    id: 10,
    name: "China",
    groupPredicate: "living in",
    numberOfPersons: 1404000000,
    turnOverPredicate: COUNTRY_PREDICATE,
    yearlyTurnOver: 21546000000000,
    imageFileName: "images/china.webp",
    trivia: {
      text: "China makes more than half of the world's steel",
      source: {
        name: "worldsteel",
        url: "https://worldsteel.org/media/press-releases/2025/december-2024-crude-steel-production-and-2024-global-totals/",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/China",
      },
    ],
  },
  {
    id: 11,
    name: "India",
    groupPredicate: "living in",
    numberOfPersons: 1480000000,
    turnOverPredicate: COUNTRY_PREDICATE,
    yearlyTurnOver: 4060000000000,
    imageFileName: "images/india.webp",
    trivia: {
      text: "India produces more milk than any other country",
      source: {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/List_of_countries_by_milk_production",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/India",
      },
    ],
  },
  {
    id: 12,
    name: "World",
    numberOfPersons: 8300000000,
    yearlyTurnOver: 128000000000000,
    groupPredicate: "living in the",
    imageFileName: "images/world.webp",
    trivia: {
      text: "The world's population passed 8 billion in November 2022",
      source: {
        name: "UNFPA",
        url: "https://www.unfpa.org/press/worlds-population-hits-8-billion-people-un-calls-solidarity-advancing-sustainable-development",
      },
    },
    sources: [
      {
        name: "Wikipedia (population)",
        url: "https://en.wikipedia.org/wiki/World_population",
      },
      {
        name: "Wikipedia (economy)",
        url: "https://en.wikipedia.org/wiki/World_economy",
      },
    ],
  },
  {
    id: 13,
    name: "Elon Musk",
    numberOfPersons: 1,
    yearlyTurnOver: 812000000000,
    groupPredicate: null,
    imageFileName: "images/elon.webp",
    trivia: {
      text: "In June 2026, Musk became the first trillionaire, after SpaceX went public",
      source: {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Wealth_of_Elon_Musk",
      },
    },
    sources: [
      {
        name: "Forbes",
        url: "https://www.forbes.com/profile/elon-musk/",
      },
    ],
  },
  {
    id: 14,
    name: "USA",
    numberOfPersons: 342000000,
    yearlyTurnOver: 32600000000000,
    groupPredicate: "living in the",
    imageFileName: "images/usa.webp",
    trivia: {
      text: "The US dollar is on one side of almost 90% of all currency trades",
      source: {
        name: "BIS",
        url: "https://www.bis.org/statistics/rpfx25_fx.htm",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/United_States",
      },
    ],
  },
  {
    id: 15,
    name: "Amazon",
    numberOfPersons: 1576000,
    yearlyTurnOver: 717000000000,
    groupPredicate: "working at",
    imageFileName: "images/amazon.webp",
    trivia: {
      text: "AWS brings in under a fifth of Amazon's revenue, but most of its profit",
      source: {
        name: "Amazon",
        url: "https://ir.aboutamazon.com/news-release/news-release-details/2025/Amazon-com-Announces-Fourth-Quarter-Results/default.aspx",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Amazon_(company)",
      },
    ],
  },
  {
    id: 16,
    name: "State Grid Corporation of China",
    numberOfPersons: 1361000,
    yearlyTurnOver: 555000000000,
    groupPredicate: "working at the",
    imageFileName: "images/state-grid.webp",
    trivia: {
      text: "State Grid supplies electricity to more than a billion people",
      source: {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/State_Grid_Corporation_of_China",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/State_Grid_Corporation_of_China",
      },
    ],
  },
  {
    id: 17,
    name: "Africa",
    numberOfPersons: 1470000000,
    yearlyTurnOver: 3560000000000,
    groupPredicate: "living in",
    imageFileName: "images/africa.webp",
    trivia: {
      text: "Africa is the youngest continent: half its people are under 20",
      source: {
        name: "Pew Research",
        url: "https://www.pewresearch.org/short-reads/2026/05/19/5-facts-about-africas-population-growth/",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Economy_of_Africa",
      },
    ],
  },
  {
    id: 18,
    name: "Stuttgart",
    numberOfPersons: 609000,
    yearlyTurnOver: 80240000000,
    groupPredicate: "living in",
    imageFileName: "images/stuttgart.webp",
    trivia: {
      text: "Both Mercedes-Benz and Porsche are headquartered in Stuttgart",
      source: {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Stuttgart",
      },
    },
    sources: [
      {
        name: "Statistik BW",
        url: "https://www.statistik-bw.de/volkswirtschaft-und-branchen/gesamtwirtschaft-und-konjunktur/volkswirtschaftliche-gesamtrechnungen/",
      },
      {
        name: "ECB",
        url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html",
      },
    ],
  },
  {
    id: 19,
    name: "OpenAI",
    numberOfPersons: 4500,
    yearlyTurnOver: 13100000000,
    groupPredicate: "working at",
    imageFileName: "images/open-ai.webp",
    trivia: {
      text: "OpenAI was founded in 2015 as a non-profit research lab",
      source: {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/OpenAI",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/OpenAI",
      },
    ],
  },
  {
    id: 20,
    name: "Malawi",
    groupPredicate: "living in",
    numberOfPersons: 23000000,
    yearlyTurnOver: 18300000000,
    imageFileName: "images/malawi.webp",
    trivia: {
      text: "Tobacco is Malawi's biggest export, bringing in around half of its export earnings",
      source: {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Tobacco_industry_in_Malawi",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Malawi",
      },
    ],
  },
  {
    id: 22,
    name: "Ukraine",
    groupPredicate: "living in",
    numberOfPersons: 32400000,
    yearlyTurnOver: 229000000000,
    imageFileName: "images/ukraine.webp",
    trivia: {
      text: "Before 2022, Ukraine was the world's largest exporter of sunflower oil",
      source: {
        name: "CBI",
        url: "https://www.cbi.eu/market-information/natural-ingredients-cosmetics/what-impact-war-ukraine-exports-vegetable-oils",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Ukraine",
      },
    ],
  },
  {
    id: 23,
    name: "European Union",
    groupPredicate: "living in the",
    numberOfPersons: 452000000,
    yearlyTurnOver: 22800000000000,
    imageFileName: "images/eu.webp",
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/European_Union",
      },
    ],
  },
  {
    id: 24,
    name: "The Lego Group",
    groupPredicate: "working at the",
    numberOfPersons: 31282,
    yearlyTurnOver: 10760000000,
    imageFileName: "images/lego.webp",
    trivia: {
      text: "Lego makes around 300 million tiny tyres a year, a Guinness World Record",
      source: {
        name: "Guinness",
        url: "https://www.guinnessworldrecords.com/world-records/100909-largest-tyre-manufacture-per-annum",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/The_Lego_Group",
      },
      {
        name: "ECB (DKK)",
        url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-dkk.en.html",
      },
      {
        name: "ECB (USD)",
        url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html",
      },
    ],
  },
  {
    id: 25,
    name: "an average Aldi store",
    groupPredicate: "working at",
    numberOfPersons: 23,
    yearlyTurnOver: 10020000,
    imageFileName: "images/aldi.webp",
    trivia: {
      text: "Since 1960, Aldi has been two separate companies: Aldi Nord and Aldi Süd",
      source: {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Aldi",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Aldi",
      },
      {
        name: "Wikipedia (Trader Joe's)",
        url: "https://en.wikipedia.org/wiki/Trader_Joe%27s",
      },
    ],
  },
  {
    id: 26,
    name: "an average Ikea store",
    groupPredicate: "working at",
    numberOfPersons: 437,
    yearlyTurnOver: 100000000,
    imageFileName: "images/ikea.webp",
    trivia: {
      text: "IKEA is Ingvar Kamprad, Elmtaryd, Agunnaryd: its founder, his farm and his village",
      source: {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/IKEA",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/IKEA",
      },
      {
        name: "Ikea",
        url: "https://www.ikea.com/global/en/our-business/how-we-work/year-in-review-fy25/",
      },
      {
        name: "ECB",
        url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html",
      },
    ],
  },
  {
    id: 27,
    name: "Cristiano Ronaldo",
    groupPredicate: null,
    numberOfPersons: 1,
    yearlyTurnOver: 275000000,
    imageFileName: "images/ronaldo.webp",
    trivia: {
      text: "In 2020, Ronaldo became the first footballer to earn $1 billion in his career",
      source: {
        name: "Euronews",
        url: "https://www.euronews.com/2020/06/05/cristiano-ronaldo-is-first-footballer-to-earn-more-than-1-billion",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Forbes_list_of_the_world%27s_highest-paid_athletes",
      },
    ],
  },
  {
    id: 28,
    name: "an average Taylor Swift concert",
    groupPredicate: "attending",
    numberOfPersons: 67785,
    yearlyTurnOver: 5089468750,
    imageFileName: "images/taylor-swift.webp",
    trivia: {
      text: "The Eras Tour was the first concert tour to gross more than $2 billion",
      source: {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/The_Eras_Tour",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/List_of_highest-grossing_concert_tours",
      },
    ],
  },
  {
    id: 29,
    name: "Extreme Poverty",
    groupPredicate: "living in",
    numberOfPersons: 831000000,
    yearlyTurnOver: 909945000000,
    imageFileName: "images/extreme-poverty.webp",
    trivia: {
      text: "In 1990, more than a third of humanity lived in extreme poverty",
      source: {
        name: "Our World in Data",
        url: "https://ourworldindata.org/extreme-poverty",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Extreme_poverty",
      },
    ],
  },
  {
    id: 30,
    name: "NASA",
    groupPredicate: "working at",
    numberOfPersons: 21000,
    yearlyTurnOver: 24400000000,
    imageFileName: "images/nasa.webp",
    trivia: {
      text: "In 1966, NASA got 4.4% of the US federal budget; today it gets under 0.5%",
      source: {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Budget_of_NASA",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/NASA",
      },
    ],
  },
  {
    id: 31,
    name: "Stanford University",
    groupPredicate: "associated with",
    numberOfPersons: 38200,
    yearlyTurnOver: 8900000000,
    imageFileName: "images/stanford.webp",
    trivia: {
      text: "Google, Hewlett-Packard and Yahoo were all started by Stanford students",
      source: {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Stanford_University",
      },
    },
    sources: [
      {
        name: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Stanford_University",
      },
    ],
  },
];

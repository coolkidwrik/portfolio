// Friends' portfolio sites, shown on the Friends page (src/pages/friendsPage.tsx).
// To add someone, add one entry. Ask them first, and let them write their own tagline.
export interface Friend {
  name: string;
  /** Full URL of their site, including https:// */
  url: string;
  /** One short line, ideally in their own words, e.g. "Backend developer, UBC CS". */
  tagline?: string;
}

export const friends: Friend[] = [
  {
    name: "Shahrukh Islam Prithibi",
    url: "https://shahrukhprithibi.vercel.app/",
    tagline: "Data Scientist | Data Analyst | BI Developer | Analytics Engineer",
  },
  {
      name: "Joel Bonnie",
      url: "https://joelcasper.com",
      tagline: "Distributed systems and Machine Learning ",
  },
  {
      name: "Erik Wang",
      url: "https://www.erik.wang/",
  },
  {
    name: "Minh Vu",
    url: "https://minhvu.dev",
  },
];

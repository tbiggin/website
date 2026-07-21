import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    author: "Taylor Biggin",
    url: "https://biggin.ca",
    title: "biggin.ca",
    description: "Practical thinking on product strategy, AI, product marketing, and organizational systems. Frameworks and insights for solving complex business problems.",
    ogImage: "default-og.jpg",
    lang: "en",
    dir: "ltr",
  },
  posts: {
    perPage: 5,
    perIndex: 3,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: false,
    dynamicOgImage: true,
    showArchives: false,
    showTags: false,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: false,
  },
  socials: [
    { name: "linkedin", url: "https://www.linkedin.com/in/tbiggin/" },
    { name: "mail",     url: "hello" },
  ],
});
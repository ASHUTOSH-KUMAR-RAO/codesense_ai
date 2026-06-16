
// frontend/src/config/site.ts

export const siteConfig = {
  name: "CodeSense AI",
  description: "AI-powered real-time code review framework with RAG semantic pipelines.",
  url: "http://localhost:3000",
  ogImage: "https://codesense.ai/og.png",
  links: {
    github: "https://github.com/ashutosh-kumar-rao/codesense-ai",
  },
  creator: "Ashutosh Kumar Rao",
};

export type SiteConfig = typeof siteConfig;

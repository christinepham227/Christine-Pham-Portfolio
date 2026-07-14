export type Thought = {
  id: string;
  title: string;
  date: string;
  description: string;
  readTime: string;
};

export const thoughts: Thought[] = [
  {
    id: "enterprise-ux-fails",
    title: "Why enterprise UX fails: it's not the users, it's the brief",
    date: "May 2026",
    readTime: "5 min read",
    description:
      "Most enterprise tools aren't hard to use because users are resistant to change — they're hard to use because the design brief assumed IT requirements were user requirements. The fix starts upstream.",
  },
  {
    id: "90-second-rule",
    title: "The 90-second rule: designing for field workers",
    date: "March 2026",
    readTime: "4 min read",
    description:
      "When I interviewed factory floor workers for a defect reporting tool, the single most important insight wasn't a workflow — it was a constraint. Nobody had more than 90 seconds. That shaped everything.",
  },
  {
    id: "design-culture-solo",
    title: "On building design culture without a design team",
    date: "January 2026",
    readTime: "6 min read",
    description:
      "Leading design at a company where you're the only designer means your most important skill isn't craft — it's teaching others how to think about the user. Here's how I did it.",
  },
  {
    id: "auction-ux",
    title: "What auctions taught me about urgency in UX",
    date: "October 2025",
    readTime: "4 min read",
    description:
      "Live vehicle auctions are one of the most psychologically rich environments I've studied. Competition, transparency, and time pressure aren't features — they're the product. And designing them is harder than it looks.",
  },
  {
    id: "ai-first-draft",
    title: "AI is a first draft tool. Humans make the final decision.",
    date: "August 2025",
    readTime: "5 min read",
    description:
      "After designing an AI workflow for our product team, I landed on one principle that changed how everyone worked. It's not about replacing thinking — it's about knowing where AI fits in the process.",
  },
];

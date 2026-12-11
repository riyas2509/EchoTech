export interface FAQItem {
  question: string;
  answer: string;
  hasLink?: boolean;
  linkText?: string;
  linkHref?: string;
  isExternal?: boolean;
}

export const faqItems: FAQItem[] = [
  {
    question: "What is EchoTech?",
    answer: "EchoTech is a human-centric technology company that researches, designs, and develops intelligent technologies and innovative products to empower individuals, enhance human capabilities, and simplify complex challenges."
  },
  {
    question: "What does human-centric technology mean at EchoTech?",
    answer: "It means building technology that strengthens human agency. We value human control, transparency, meaningful outcomes, responsible intelligence, accessibility, and informed decision-making."
  },
  {
    question: "What is EchoTech's core philosophy?",
    answer: "Technology should empower humanity, not diminish human agency."
  },
  {
    question: "What is EchoNote?",
    answer: "EchoNote is EchoTech's active project management product. It is designed to help teams plan projects, manage tasks and dependencies, collaborate, track progress, and improve work visibility. Meeting intelligence, where available, supports project workflows rather than defining the product.",
    hasLink: true,
    linkText: "Explore EchoNote",
    linkHref: "https://echonote-25.vercel.app/",
    isExternal: true
  },
  {
    question: "How does EchoTech approach research and product development?",
    answer: "We investigate problems, review evidence, test assumptions, and assess feasibility and strategic fit before committing to product development. We distinguish demonstrated results from hypotheses and avoid presenting future plans as current capabilities."
  },
  {
    question: "How can I contact EchoTech?",
    answer: "For general inquiries, product conversations, enterprise discussions, or partnerships, contact the EchoTech team through our Contact page or at riya@echotechai.in.",
    hasLink: true,
    linkText: "Contact EchoTech",
    linkHref: "/contact",
    isExternal: false
  }
];

export const topics = ["Brand partnership", "Speaking", "Production", "Press", "Just saying hi"] as const;
export const budgets = ["Under $5k", "$5k–$15k", "$15k–$30k", "$30k+"] as const;

export const contactPage = {
  metadata: {
    title: "Contact",
    description: "Collaborations, speaking, press or just a hello.",
  },
  hero: {
    eyebrow: "Contact",
    title: "Say hello. I read everything.",
    description: "Collaborations, speaking, press or a simple thank-you, all welcome.",
    image: "/images/portrait-studio.jpg",
    metaTag: "BOOKING DESK · < 48H",
    stats: [
      { label: "Reply SLA", value: "< 48h" },
      { label: "2027 slots", value: "Open" },
    ],
  },
  emailLabel: "Email",
  locationLabel: "Based in",
  calendarHeading: "Booking Calendar",
  socialsHeading: "Find me on",
  faqHeading: "Quick answers",
  formCopy: {
    nameLabel: "Your name",
    namePlaceholder: "Jane Doe",
    emailLabel: "Email",
    emailPlaceholder: "jane@brand.com",
    topicLabel: "What's this about?",
    budgetLabel: "Estimated budget (optional)",
    messageLabel: "Message",
    messagePlaceholder: "Tell me about your idea, timeline and deliverables…",
    submitLabel: "Send message",
    submittingLabel: "Sending…",
    dispatchingLabel: "Dispatching your brief…",
    etaBadge: "ETA: < 48h",
  },
} as const;

export const bookingAvailability = [
  { label: "Q1 2027", status: "Limited", tone: "amber" as const },
  { label: "Q2 2027", status: "Open", tone: "teal" as const },
  { label: "Q3 2027", status: "Open", tone: "teal" as const },
  { label: "Q4 2027", status: "Open", tone: "teal" as const },
] as const;

export const contactFaqs = [
  {
    id: "reply",
    question: "How fast will you reply?",
    answer:
      "Within 48 hours on weekdays. If I'm off-grid on a shoot, my team (hello@) will keep things moving.",
  },
  {
    id: "budget",
    question: "Do I need a fixed budget to reach out?",
    answer: "No. Share the goal and the timeline, and I'll propose a few formats at different price points.",
  },
  {
    id: "press",
    question: "Where can press find assets?",
    answer:
      "The Collab page has a media kit with bio, stats and approved imagery. Email for high-resolution files.",
  },
  {
    id: "travel",
    question: "Are you available for on-location campaigns?",
    answer: "Yes. I take on 6 to 8 destination campaigns a year, booked 3 to 4 months ahead.",
  },
] as const;

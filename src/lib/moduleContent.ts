/**
 * The page text for the 11 programme modules, taken from each module's teaching
 * slides. The course page uses it wherever a course's own description, learning
 * points or lessons have not been filled in yet in the admin.
 */
export interface ModuleContent {
  number: number;
  title: string;
  match: RegExp;
  description: string;
  outcomes: string[];
  lessons: string[];
}

export const MODULE_CONTENT: ModuleContent[] = [
  {
    number: 1,
    title: "Foundations of the Event Industry",
    match: /foundations of the event industry/i,
    description:
      "Every great event career starts with understanding the industry you are in. This module takes you from where events began to where the industry is today, especially across Africa. You will learn the main types of events and what each one needs, the roles behind every event, and the professional standards and ethics that separate a true event professional from someone who simply helps out.",
    outcomes: [
      "How events grew from a human tradition into a professional industry, including the cultural roots of African events",
      "How to classify events by purpose, audience, format and scale, and how each type shapes budget, team, timeline and risk",
      "The key roles in event management, which roles are essential, and how careers grow in this industry",
      "The state of the African events industry today: the opportunities, the challenges and the career paths",
      "The professional standards and ethics that clients, vendors, staff and guests expect, and how to handle common ethical dilemmas",
    ],
    lessons: [
      "History and Evolution of Events",
      "Types of Events and Their Characteristics",
      "The Event Professional: Roles and Responsibilities",
      "The Event Industry Landscape in Africa",
      "Professional Standards and Ethics",
    ],
  },
  {
    number: 2,
    title: "Event Planning and Management",
    match: /event planning and management/i,
    description:
      "Great events do not happen by luck. They follow a process. This module walks you through how professionals plan an event, from the first client call to the post-event review. You will learn to run a proper client consultation, build a realistic budget, choose and negotiate with vendors, create a timeline that works, and plan for the things that could go wrong.",
    outcomes: [
      "The full event planning process, stage by stage, and the key documents and decisions at each stage",
      "How to run a client consultation that uncovers what the client really needs, and turn it into a written brief",
      "How to build an event budget, separate fixed and variable costs, and track spending as you plan",
      "How to source, compare and negotiate with vendors, and what every vendor contract must include",
      "How to build a master timeline by working backwards from the event date",
      "How to spot risks early, rank them, and build contingency plans before event day",
    ],
    lessons: [
      "The Event Planning Process, From Concept to Execution",
      "Client Consultation, Briefs and Needs Assessment",
      "Budgeting and Financial Planning for Events",
      "Vendor Sourcing, Negotiation and Contract Management",
      "Timeline Development and Project Management",
      "Risk Management and Contingency Planning",
    ],
  },
  {
    number: 3,
    title: "Event Design and Guest Experience",
    match: /event design and guest experience/i,
    description:
      "A beautiful room is not about how much you spend. It is about how well you design. This module teaches the design principles, colour theory and space planning that make an event look polished and feel effortless for guests. You will learn to map the full guest journey and turn a client's vague ideas into a mood board that every vendor can follow.",
    outcomes: [
      "The five design principles (balance, proportion, emphasis, rhythm and unity) and why they matter more than budget",
      "How to build a balanced colour palette using the 60-30-10 rule, with cultural colour meanings in mind",
      "How to plan floor layouts, guest flow and sightlines, and avoid bottlenecks",
      "How to map a guest's full journey and design memorable moments while removing friction",
      "How to build a mood board that gets client approval and briefs every vendor clearly",
    ],
    lessons: [
      "Design Principles and Aesthetic Theory for Events",
      "Colour Theory and Visual Harmony",
      "Spatial Planning and Guest Flow",
      "Guest Journey Mapping and Experience Design",
      "Mood Boards and Concept Development",
    ],
  },
  {
    number: 4,
    title: "Event Operations and Production",
    match: /event operations and production/i,
    description:
      "This is where plans become reality. This module covers the technical and on-the-day side of events: what a venue really needs to support your design, the basics of staging, sound, lighting and AV, and how to run setup, show time and breakdown like a professional. You will learn to speak confidently with technical vendors and keep the event running when things change.",
    outcomes: [
      "How to turn an event design into a list of technical requirements, and check what a venue can actually support",
      "The basics of staging, audio, lighting and AV, and the right questions to ask technical vendors",
      "How to schedule a setup day with several vendors and run a proper final walkthrough before the doors open",
      "How to build a run of show, manage cues and handle delays in real time",
      "How to manage breakdown, sign off vendors, reconcile the budget and capture lessons for next time",
    ],
    lessons: [
      "Production Planning and Technical Requirements",
      "Staging, Audio, Lighting and AV Fundamentals",
      "On-Site Logistics and Setup Management",
      "Run of Show and Day-Of Coordination",
      "Breakdown, Vendor Sign-Off and Post-Production Wrap-Up",
    ],
  },
  {
    number: 5,
    title: "The Eventpreneur: Building Your Business",
    match: /eventpreneur/i,
    description:
      "Talent gets you started. Structure keeps you in business. This module is for planners, decorators and event professionals who are ready to stop running on hustle and start building a real business. You will learn how to set up the right structure, find a niche that pays, build a brand that clients trust, price for profit, win clients and put simple systems in place.",
    outcomes: [
      "How to choose the right business structure and find a niche where your strengths meet real demand",
      "How to write a positioning statement that tells clients who you serve and why you are different",
      "How to build a brand and portfolio that win trust, even with only a few events behind you",
      "How to price your services for profit, build clear packages and defend your prices without discounting",
      "How to attract clients, run a sales conversation and build a steady flow of referrals",
      "How to set up contracts, tools and simple systems so that the business does not run on memory",
    ],
    lessons: [
      "Business Foundations: Structure, Niche and Positioning",
      "Building Your Brand and Portfolio",
      "Pricing Your Services and Packages",
      "Client Acquisition and Sales",
      "Setting Up Systems: Contracts, Tools and Operations",
    ],
  },
  {
    number: 6,
    title: "Business Strategy and Operations",
    match: /business strategy and operations/i,
    description:
      "Being busy is not the same as growing. This module helps you step back from the day-to-day hustle and run your event business with a plan. You will learn to set clear goals, find what is holding back your capacity, hire and delegate well, track the numbers that matter, and choose a growth path that fits your business.",
    outcomes: [
      "The difference between strategy and day-to-day operations, and how to build a one-page strategic plan",
      "How to run a SWOT analysis and set clear, time-bound goals for your business",
      "How to spot operational bottlenecks and plan capacity so that you do not overcommit",
      "When to hire, who to hire first, and how to delegate without losing quality",
      "Which performance measures actually matter, and how to use them to make decisions",
      "How to choose a growth path and compete on value, not just on price",
    ],
    lessons: [
      "Strategic Planning for Event Businesses",
      "Operations Management and Scaling",
      "Team Building, Hiring and Delegation",
      "Performance Metrics and KPIs",
      "Growth Strategy and Competitive Positioning",
    ],
  },
  {
    number: 7,
    title: "Finance, Pricing and Legal Compliance",
    match: /finance,? pricing and legal/i,
    description:
      "Many talented event professionals lose money, not because of their work, but because of how they manage money and risk. This module gives you the financial and legal foundations every event business needs: reading your numbers, protecting your cash flow, staying compliant, writing contracts that protect you, and knowing when insurance matters.",
    outcomes: [
      "How to read the three core financial statements and keep business and personal money separate",
      "The difference between profit and cash in hand, and how to set up a simple weekly bookkeeping routine",
      "How to structure payment schedules, send professional invoices and follow up on late payments",
      "The main tax and regulatory obligations an event business may face, and when to get professional advice",
      "The contract clauses that limit your liability, and how insurance protects your business",
    ],
    lessons: [
      "Financial Statements and Money Management Basics",
      "Cash Flow, Invoicing and Payment Collection",
      "Taxes and Regulatory Compliance for Event Businesses",
      "Legal Contracts and Liability Protection",
      "Insurance and Business Risk Protection",
    ],
  },
  {
    number: 8,
    title: "Marketing, Sales and Client Acquisition",
    match: /marketing,? sales and client acquisition/i,
    description:
      "Posting when you remember is not a marketing strategy. This module shows you how to plan your marketing around your busy seasons, use social media with purpose, earn media coverage, and manage every enquiry until it becomes a booking. You will also learn how to run campaigns and bring past clients back.",
    outcomes: [
      "How to build an annual marketing calendar that gets ahead of your busy seasons",
      "How to choose the right social platforms and plan content that people engage with, instead of scrolling past",
      "How to use content, case studies and PR to build credibility and get featured",
      "How to manage a sales pipeline, follow up consistently and write proposals that convert",
      "How to plan launch and seasonal campaigns, win back past clients and measure what works",
    ],
    lessons: [
      "Building a Marketing Plan and Campaign Calendar",
      "Digital Marketing and Social Media Strategy",
      "Content Marketing, PR and Media Relations",
      "Managing a Sales Pipeline",
      "Campaigns for Growth: Launches, Seasons and Past Clients",
    ],
  },
  {
    number: 9,
    title: "Leadership, Emotional Intelligence and Teams",
    match: /leadership/i,
    description:
      "Events are high-pressure, and the way you lead under pressure shapes everything. This module builds the people skills every event professional needs: managing your own emotions, adapting how you lead, resolving conflict calmly, keeping your team motivated, and protecting yourself from burnout in a demanding career.",
    outcomes: [
      "The four parts of emotional intelligence, and how to choose your response instead of reacting",
      "How to adapt your leadership style to each team member and each moment",
      "How to communicate clearly under pressure and resolve conflict by finding what people really need",
      "How to motivate a team, give useful feedback and spot fatigue early",
      "How to manage stress on event day, build resilience and recognise the signs of burnout",
    ],
    lessons: [
      "Emotional Intelligence Fundamentals",
      "Leadership Styles for Event Teams",
      "Communication and Conflict Resolution Under Pressure",
      "Motivating and Leading a Team Day to Day",
      "Stress Management and Resilience for Event Professionals",
    ],
  },
  {
    number: 10,
    title: "Technology, AI and Productivity Tools",
    match: /technology,? ai and productivity/i,
    description:
      "The right tools can save you hours every week, if you choose them well. This module shows you how to pick software that fits your business, use AI to speed up planning and design without losing quality, keep your team on the same page, automate repetitive admin, and use data to make better decisions.",
    outcomes: [
      "The main types of event software, and how to choose tools that fit your size and work together",
      "Practical ways to use AI tools in event planning and design, and their real limits",
      "How to set up team communication and shared documents that cut confusion under pressure",
      "Which repetitive tasks to automate, and how to keep the personal touch that clients expect",
      "How to collect simple data and use it to make better business decisions",
    ],
    lessons: [
      "Event Management Software and Digital Tools Overview",
      "AI Tools for Event Planning and Design",
      "Digital Collaboration and Team Communication Tools",
      "Automation and Productivity Systems",
      "Data, Analytics and Technology-Driven Decision Making",
    ],
  },
  {
    number: 11,
    title: "Photography, Videography and Content Creation",
    match: /photography|videography|content creation/i,
    description:
      "Every event you deliver is content waiting to win your next client. This module teaches you to plan, capture and share event photos and videos that tell your story and sell your work. You will learn to shoot well in any light, film clean video with clear sound, edit quickly with free tools, and turn one event into a month of marketing that brings in enquiries.",
    outcomes: [
      "How to plan event content with a clear goal, content pillars and a shot list, and secure the right permissions",
      "How to photograph events well: working with light, composition, and covering every key moment",
      "How to shoot steady video in vertical and horizontal formats, capture clean audio and film short testimonials",
      "How to edit photos and short videos quickly, organise and back up files, and deliver to clients on time",
      "How to turn one event into a four-week content calendar, write hooks and captions that bring enquiries, and price content as a service",
    ],
    lessons: [
      "Documentation Strategy and Brand Storytelling",
      "Event Photography: Light, Composition and Coverage",
      "Event Videography: Motion, Sound and Interviews",
      "Editing, Organising and Delivering Content",
      "Content Marketing and Turning Content into Clients",
    ],
  },
];

/** The modules that are still being prepared and show "Coming soon" (Esther, 17 December 2026). */
export const COMING_SOON_MODULES = [6, 7, 8, 10];

/** The free Eventpreneur class is its own course and is not a programme module. */
export const isFreeClassTitle = (title: string) => /free class/i.test(title);

/**
 * The module text for a course: by its programme module number when it has one,
 * otherwise by its title. The free class never borrows Module 5's text.
 */
export function moduleContentFor(
  title: string,
  programmeModule?: number | null,
): ModuleContent | undefined {
  // The free class is never a programme module, even if it is tagged with one.
  if (isFreeClassTitle(title)) return undefined;
  if (programmeModule) return MODULE_CONTENT.find((m) => m.number === programmeModule);
  return MODULE_CONTENT.find((m) => m.match.test(title));
}

/**
 * How many lessons a programme course has: the module's full lesson list, or the
 * lessons uploaded so far if there are more of those.
 */
export function lessonTotal(uploaded: number, info?: ModuleContent): number {
  return Math.max(uploaded, info?.lessons.length ?? 0);
}

/** Every course is taught by the SOEA faculty, so it is shown under one name. */
export const SOEA_INSTRUCTOR = {
  name: "School of Events Africa Instructor",
  title: "SOEA faculty",
  bio: "Our classes are taught by experienced event professionals from the SOEA faculty, who plan, design and run events across Africa.",
  avatar: "/soea-email-logo.png",
};

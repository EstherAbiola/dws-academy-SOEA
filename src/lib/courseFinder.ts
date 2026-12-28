/**
 * "Which course is right for me?" (Esther, 28 December 2026): 5 questions that
 * always end on one of the two hybrid programmes, with the modules that will help
 * most. Kept separate from the page so it can be tested.
 */
import type { FinderResult } from "@/api/finder";

export interface FinderOption {
  value: string;
  label: string;
}

export interface FinderQuestion {
  id: "stage" | "goal" | "time" | "learn" | "budget";
  question: string;
  options: FinderOption[];
}

export const FINDER_QUESTIONS: FinderQuestion[] = [
  {
    id: "stage",
    question: "Where are you with events right now?",
    options: [
      { value: "new", label: "I am new to events and want to start" },
      { value: "working", label: "I work in events, but not for myself" },
      { value: "business", label: "I run my own events business" },
    ],
  },
  {
    id: "goal",
    question: "What do you want most right now?",
    options: [
      { value: "plan", label: "Plan and run events well" },
      { value: "clients", label: "Get more paying clients" },
      { value: "money", label: "Price my work and manage money better" },
      { value: "team", label: "Build and lead a strong team" },
    ],
  },
  {
    id: "time",
    question: "How much time can you give to learning?",
    options: [
      { value: "short", label: "A focused 3 months" },
      { value: "long", label: "Steady learning over a year" },
    ],
  },
  {
    id: "learn",
    question: "How do you like to learn?",
    options: [
      { value: "online", label: "Online, at my own pace, with live classes" },
      { value: "hands-on", label: "Online, plus practice on real events and mentorship" },
    ],
  },
  {
    id: "budget",
    question: "Which budget works for you?",
    options: [
      { value: "350", label: "₦350,000, or 2 monthly instalments" },
      { value: "500", label: "₦500,000, or 3 monthly instalments" },
      { value: "unsure", label: "I am not sure yet" },
    ],
  },
];

export type FinderAnswers = Partial<Record<FinderQuestion["id"], string>>;

/** The modules that help most with each goal (programme module numbers). */
const MODULES_FOR_GOAL: Record<string, number[]> = {
  plan: [2, 4],
  clients: [8, 7],
  money: [7, 6],
  team: [9, 6],
};

export interface FinderOutcome {
  result: FinderResult;
  also: FinderResult;
  modules: number[];
  why: string;
}

export function finderOutcome(answers: FinderAnswers): FinderOutcome {
  let year = 0;
  if (answers.time === "long") year += 2;
  if (answers.time === "short") year -= 2;
  if (answers.budget === "500") year += 2;
  if (answers.budget === "350") year -= 2;
  if (answers.learn === "hands-on") year += 1;
  if (answers.stage === "business") year += 1;
  if (answers.stage === "new") year -= 1;
  const result: FinderResult = year > 0 ? "professional-year" : "hybrid-3-month";
  const modules = MODULES_FOR_GOAL[answers.goal ?? ""] ?? [1, 5];

  const who =
    answers.stage === "business"
      ? "You already run an events business"
      : answers.stage === "working"
        ? "You already work in events"
        : "You are starting out in events";
  const want =
    answers.goal === "clients"
      ? "want more paying clients"
      : answers.goal === "money"
        ? "want to price your work and manage money better"
        : answers.goal === "team"
          ? "want to build and lead a strong team"
          : "want to plan and run events well";
  const how =
    result === "professional-year"
      ? "The 12-month programme takes you through all 11 modules over a year, with live classes, practicals on real events and mentorship."
      : "The 3-month programme takes you through all 11 modules in one focused intake, with live classes and practicals on real events.";
  return {
    result,
    also: result === "professional-year" ? "hybrid-3-month" : "professional-year",
    modules,
    why: `${who} and ${want}. ${how}`,
  };
}

export const FINDER_PLANS: Record<FinderResult, { name: string; price: string }> = {
  "professional-year": { name: "12-month Hybrid Programme", price: "₦500,000, or 3 monthly instalments" },
  "hybrid-3-month": { name: "3-month Hybrid Programme", price: "₦350,000, or 2 monthly instalments" },
};

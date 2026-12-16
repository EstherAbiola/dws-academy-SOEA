import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import MainLayout from "@/components/layouts/MainLayout";
import { naira, programmesApi, type ProgrammePlan } from "@/api/programmes";
import { INTAKE_WAITLIST_URL } from "@/lib/links";

// Shown straight away, and kept if the API can't be reached.
const FALLBACK: ProgrammePlan[] = [
  {
    slug: "hybrid-3-month",
    name: "Hybrid Programme (3 months)",
    durationMonths: 3,
    price: 350000,
    instalmentCount: 2,
    instalmentAmount: 175000,
    payInFullUrl: "https://paystack.shop/pay/schoolofeventsafrica35",
    payMonthlyUrl: "https://paystack.shop/pay/schoolofeventsafrica350in",
  },
  {
    slug: "professional-year",
    name: "Professional Year (12 months)",
    durationMonths: 12,
    price: 500000,
    instalmentCount: 3,
    instalmentAmount: 166667,
    payInFullUrl: "https://paystack.shop/pay/schoolofeventsafrica50",
    payMonthlyUrl: "https://paystack.shop/pay/schoolofeventsafrica500in",
  },
];

const PERKS: Record<string, string[]> = {
  "hybrid-3-month": [
    "All 11 modules, from beginner to advanced",
    "Live classes and practical sessions",
    "The Inner Circle community",
    "Certificate on completion",
  ],
  "professional-year": [
    "All 11 modules, from beginner to advanced",
    "Live classes and practical sessions",
    "More mentorship and community time across the year",
    "The Inner Circle community",
    "Certificate on completion",
  ],
};

const Join = () => {
  const [plans, setPlans] = useState<ProgrammePlan[]>(FALLBACK);

  useEffect(() => {
    programmesApi
      .plans()
      .then((r) => r.programmes?.length && setPlans(r.programmes))
      .catch(() => undefined);
  }, []);

  return (
    <MainLayout>
      <section className="bg-[#F7F6F3] px-6 py-14 dark:bg-[#0F0F10] md:py-20">
        <div className="mx-auto max-w-[1180px]">
          <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-700 dark:text-primary">
            Intake 1 starts 19 January 2027
          </span>
          <h1 className="mt-3 max-w-3xl text-[clamp(32px,4.5vw,52px)] font-extrabold leading-tight text-foreground">
            Join the hybrid programme
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
            Pay in full, or spread it over monthly instalments. Your modules open on the
            website as soon as your payment comes through.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {plans.map((plan) => (
              <div key={plan.slug} className="flex flex-col rounded-3xl border border-border bg-card p-8 md:p-10">
                <span className="text-xs font-extrabold uppercase tracking-[0.1em] text-muted-foreground">
                  {plan.durationMonths} months
                </span>
                <h2 className="mt-3 text-2xl font-extrabold text-foreground md:text-[28px]">{plan.name}</h2>
                <p className="mt-2 text-3xl font-extrabold text-foreground">{naira(plan.price)}</p>
                <ul className="mt-6 flex-1 space-y-2.5 text-[15.5px] text-foreground/85">
                  {(PERKS[plan.slug] || []).map((perk) => (
                    <li key={perk} className="flex gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                      {perk}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href={plan.payInFullUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-primary px-6 py-3.5 text-center font-bold text-primary-foreground transition hover:-translate-y-0.5"
                  >
                    Pay in full · {naira(plan.price)}
                  </a>
                  <a
                    href={plan.payMonthlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-foreground/70 px-6 py-3.5 text-center font-bold text-foreground transition hover:bg-foreground/5"
                  >
                    Pay monthly · {plan.instalmentCount} × {naira(plan.instalmentAmount)}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-extrabold text-foreground">Use one email address</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">
                Pay with the email you'll sign in with. If you don't have an account yet, we'll
                make one for you and email you how to set your password.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-extrabold text-foreground">Paying monthly</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">
                Paystack charges your card once a month until it's paid off. Each payment opens the
                next set of modules. Lessons pause if a payment is more than 3 days late.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-extrabold text-foreground">Questions first?</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">
                Join our Intake 1 WhatsApp community, or{" "}
                <Link to="/contact" className="font-semibold text-foreground underline">
                  book a clarity call
                </Link>
                .
              </p>
              <a
                href={INTAKE_WAITLIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-bold text-amber-800 underline dark:text-primary"
              >
                Join the WhatsApp community
              </a>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Join;

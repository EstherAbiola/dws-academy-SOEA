import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const perks = ["Online or hybrid", "Classes from ₦30,000", "Pay in instalments", "Certificate"];

const HeroSection = () => {
  return (
    <section className="bg-[#FFFBEF] dark:bg-[#111113] px-6 pt-14 pb-20 md:pt-16 md:pb-24">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <span className="inline-block rounded-full bg-primary/15 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-amber-800 dark:text-primary">
            Africa's leading school of events
          </span>
          <h1 className="mt-5 text-[clamp(40px,5.6vw,66px)] font-extrabold leading-[1.04] text-foreground">
            You love events. Now learn the{" "}
            <span className="bg-[linear-gradient(transparent_60%,hsl(var(--primary))_60%)] dark:bg-none dark:text-primary">
              business of events.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Pricing, contracts, clients, teams and profit, taught by
            practitioners who run event businesses every week. For planners,
            decorators, caterers, MCs, vendors and venue owners.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/free-class">
              <Button size="lg">Start the free class</Button>
            </Link>
            <Link to="/join">
              <Button size="lg" variant="outline" className="border-foreground/80 bg-transparent hover:bg-foreground/5 hover:text-foreground">
                Secure your Intake 1 seat
              </Button>
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-amber-600 dark:text-primary" strokeWidth={2.5} />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <img
            src="/soea-class-2026-1400.webp"
            srcSet="/soea-class-2026-800.webp 800w, /soea-class-2026-1400.webp 1400w"
            sizes="(min-width: 768px) 50vw, 100vw"
            width={1400}
            height={1314}
            alt="School of Events Africa learners with their facilitator"
            className="h-[420px] w-full rounded-[28px] object-cover object-top md:h-[520px]"
          />
          <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-primary/25 bg-card p-5 shadow-[0_20px_50px_rgba(60,40,0,0.18)] sm:left-[-24px] sm:right-auto sm:max-w-[340px] md:bottom-8">
            <div className="text-xs font-extrabold uppercase tracking-[0.1em] text-amber-700 dark:text-primary">
              Free · Module 5, Lesson 1
            </div>
            <div className="mt-2 text-lg font-extrabold leading-snug text-foreground">
              Business Foundations: Structure, Niche and Positioning
            </div>
            <Link
              to="/free-class"
              className="mt-3 inline-block border-b-2 border-primary text-sm font-bold text-foreground"
            >
              Watch now, free →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

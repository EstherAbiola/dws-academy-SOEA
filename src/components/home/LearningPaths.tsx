import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Reveal from "./Reveal";
import { INTAKE_WAITLIST_URL } from "@/lib/links";

const LearningPaths = () => {
  return (
    <section className="bg-[#F7F6F3] dark:bg-[#0F0F10] px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-700 dark:text-primary">
            Pick your path
          </span>
          <h2 className="mt-3 text-[clamp(30px,4vw,46px)] font-extrabold text-foreground">
            Two ways to learn with us
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="flex flex-col rounded-3xl border border-border bg-card p-8 md:p-10">
              <span className="text-xs font-extrabold uppercase tracking-[0.1em] text-muted-foreground">
                Online · Self-paced
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-foreground md:text-[28px]">
                Learn on your own schedule
              </h3>
              <p className="mt-3 text-[16.5px] leading-relaxed text-muted-foreground">
                Start any day. Watch the classes, take the quizzes and earn your
                certificate, all on the website.
              </p>
              <ul className="mt-6 flex-1 list-disc space-y-2 pl-5 text-[15.5px] text-foreground/85">
                <li>Pay online and start straight away</li>
                <li>Video lessons, quizzes and certificate</li>
                <li className="font-bold text-foreground">From ₦30,000 per class</li>
              </ul>
              <Link to="/courses" className="mt-8">
                <Button variant="outline" className="border-foreground/80 bg-transparent hover:bg-foreground/5 hover:text-foreground">
                  Browse classes
                </Button>
              </Link>
            </div>

            <div className="relative flex flex-col rounded-3xl border-2 border-primary bg-[#FFF6DA] p-8 dark:bg-primary/10 md:p-10">
              <span className="absolute right-6 top-6 rounded-full bg-primary px-3 py-1 text-[11px] font-extrabold text-primary-foreground">
                MOST SUPPORT
              </span>
              <span className="text-xs font-extrabold uppercase tracking-[0.1em] text-amber-700 dark:text-primary">
                Hybrid · Cohort
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-foreground md:text-[28px]">
                Learn with a class and a coach
              </h3>
              <p className="mt-3 text-[16.5px] leading-relaxed text-muted-foreground">
                Join an intake, learn alongside other event pros and get
                personal guidance from our faculty.
              </p>
              <ul className="mt-6 flex-1 list-disc space-y-2 pl-5 text-[15.5px] text-foreground/85">
                <li>3-month programme or the 12-month Professional Year</li>
                <li>Live classes, real projects and a year of mentorship</li>
                <li className="font-bold text-foreground">₦350,000 for 3 months · ₦500,000 for 12 months</li>
              </ul>
              <a href={INTAKE_WAITLIST_URL} target="_blank" rel="noopener noreferrer" className="mt-8">
                <Button>Join the Intake 1 community</Button>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default LearningPaths;

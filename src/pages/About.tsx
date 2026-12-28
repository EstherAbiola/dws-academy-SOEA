import { Link } from "react-router-dom";
import { Heart, Sparkles, Users } from "lucide-react";
import MainLayout from "@/components/layouts/MainLayout";
import Reveal from "@/components/home/Reveal";

const stats = [
  { value: "17 yrs", label: "of DWS Events" },
  { value: "1,000+", label: "event pros in our community" },
  { value: "6", label: "faculties" },
  { value: "3", label: "intakes in 2027" },
];

const values = [
  {
    icon: Heart,
    title: "Excellence in every detail",
    description:
      "Every event deserves careful attention, from the first quote to the last guest leaving.",
  },
  {
    icon: Sparkles,
    title: "Creative innovation",
    description:
      "Fresh ideas that make each celebration unique, backed by systems that deliver them.",
  },
  {
    icon: Users,
    title: "Client-centred",
    description:
      "We listen, understand and build businesses that clients trust and return to.",
  },
];

const team = [
  { name: "Adesuwa Olanrewaju-Dada", role: "Founder and Creative Director", image: "/profiles/adesuwa.jpg" },
  { name: "Esther Adebiyi", role: "Operations and Technical Lead", image: "/profiles/esther.jpg" },
  { name: "Debbie Falade", role: "Community Manager", image: "/profiles/debbie.jpg" },
];

const label =
  "text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-700 dark:text-primary";
const h2 = "text-[clamp(30px,4vw,46px)] font-extrabold leading-tight text-foreground";

export default function About() {
  return (
    <MainLayout>
      {/* Hero */}
      <section className="bg-[#FFFBEF] dark:bg-[#111113] px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="inline-block rounded-full bg-primary/15 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-amber-800 dark:text-primary">
              About us
            </span>
            <h1 className="mt-5 text-[clamp(38px,5.2vw,60px)] font-extrabold leading-[1.05] text-foreground">
              The skill and the{" "}
              <span className="bg-[linear-gradient(transparent_60%,hsl(var(--primary))_60%)] dark:bg-none dark:text-primary">
                business
              </span>{" "}
              of events
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              School of Events Africa is the training arm of DWS Events, one of
              Nigeria's leading event consulting and production firms. We exist
              to raise a generation of event professionals who are skilled,
              structured, confident and business-minded.
            </p>
          </div>
          <img
            src="/soea-class-2026-1400.webp"
            srcSet="/soea-class-2026-800.webp 800w, /soea-class-2026-1400.webp 1400w"
            sizes="(min-width: 768px) 50vw, 100vw"
            width={1400}
            height={1314}
            alt="School of Events Africa learners with their facilitator"
            className="h-[420px] w-full rounded-[28px] object-cover md:h-[480px]"
          />
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-background px-6 py-10">
        <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-y-8 text-center md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-[36px] font-extrabold tracking-tight text-foreground md:text-[40px]">
                {s.value}
              </div>
              <div className="mt-1 text-[14px] text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="bg-background px-6 py-16 md:py-24">
        <div className="mx-auto max-w-[1180px]">
          <Reveal>
            <span className={label}>Why School of Events Africa</span>
            <h2 className={`mt-3 max-w-[820px] ${h2}`}>
              Talent opens the door. Training keeps you in business.
            </h2>
            <p className="mt-5 max-w-[760px] text-[17px] leading-relaxed text-muted-foreground">
              Many talented planners struggle, not because they aren't good,
              but because no one taught them the business side: how to build
              systems, price properly, manage people, lead teams and sustain
              profit. Here, we teach the skill and the business.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {values.map((v) => (
                <div key={v.title} className="rounded-[20px] bg-[#F7F6F3] p-7 dark:bg-card">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <v.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-foreground">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{v.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* How you can learn */}
      <section className="bg-[#F7F6F3] dark:bg-[#0F0F10] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-[1180px]">
          <Reveal>
            <h2 className={h2}>How you can learn with us</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-border bg-card p-8 md:p-9">
                <span className="text-xs font-extrabold uppercase tracking-[0.1em] text-muted-foreground">
                  Online · Self-paced
                </span>
                <p className="mt-3 text-[26px] font-extrabold text-foreground">From ₦30,000 per class</p>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Start any day, learn at your own pace and earn a certificate.
                </p>
                <Link
                  to="/courses"
                  className="mt-6 inline-flex h-11 items-center rounded-full border border-foreground/80 px-6 font-bold text-foreground transition-transform hover:-translate-y-0.5"
                >
                  Browse classes
                </Link>
              </div>
              <div className="rounded-3xl border-2 border-primary bg-[#FFF6DA] p-8 dark:bg-primary/10 md:p-9">
                <span className="text-xs font-extrabold uppercase tracking-[0.1em] text-amber-700 dark:text-primary">
                  Hybrid · Professional Year
                </span>
                <p className="mt-3 text-[26px] font-extrabold text-foreground">
                  ₦350,000 for 3 months · ₦500,000 for 12 months
                </p>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Live virtual classes, real projects and mentorship. Intake 1
                  starts 19 January.
                </p>
                <Link
                  to="/join"
                  className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 font-extrabold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  See the plans and enrol
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-background px-6 py-16 md:py-24">
        <div className="mx-auto max-w-[1180px]">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className={h2}>The people behind your learning</h2>
              <Link to="/team" className="border-b-2 border-primary text-sm font-bold text-foreground">
                Meet the whole team →
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((p) => (
                <div key={p.name}>
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-[20px] object-cover object-top"
                  />
                  <div className="mt-4 text-lg font-extrabold text-foreground">{p.name}</div>
                  <div className="text-muted-foreground">{p.role}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary px-6 py-16 text-center text-primary-foreground">
        <h2 className="text-[clamp(28px,3.6vw,42px)] font-extrabold">
          Ready to learn the business of events?
        </h2>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/courses"
            className="inline-flex h-12 items-center rounded-full bg-white px-7 font-extrabold text-[#141414] transition-transform hover:-translate-y-0.5"
          >
            Start the free class
          </Link>
          <Link
            to="/join"
            className="inline-flex h-12 items-center rounded-full border-2 border-[#141414] px-7 font-extrabold transition-transform hover:-translate-y-0.5"
          >
            Join Intake 1
          </Link>
        </div>
      </section>
    </MainLayout>
  );
}

import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { INTAKE_WAITLIST_URL } from "@/lib/links";

const FinalCta = () => {
  return (
    <section className="bg-[#141414] px-6 py-16 text-center text-white md:py-24">
      <Reveal>
        <h2 className="mx-auto max-w-[820px] text-[clamp(32px,4.6vw,54px)] font-extrabold leading-[1.08]">
          Don't just work in the industry.{" "}
          <span className="text-primary">Grow within it.</span>
        </h2>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={INTAKE_WAITLIST_URL} target="_blank" rel="noopener noreferrer"
            className="inline-flex h-12 items-center rounded-full bg-primary px-8 font-extrabold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Join Intake 1
          </a>
          <Link
            to="/courses"
            className="inline-flex h-12 items-center rounded-full border border-white/70 px-8 font-bold transition-transform hover:-translate-y-0.5"
          >
            Start the free class
          </Link>
        </div>
        <p className="mt-6 text-[15px] text-white/70">
          Free webinar on the first Wednesday of every month, 7pm
        </p>
      </Reveal>
    </section>
  );
};

export default FinalCta;

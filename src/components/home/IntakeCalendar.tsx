import Reveal from "./Reveal";

const dates = [
  { label: "Intake 1 · Open now", date: "19 Jan", highlight: true },
  { label: "Intake 2", date: "18 May" },
  { label: "Intake 3", date: "21 Sep" },
  { label: "Graduation · In person", date: "13 Nov" },
];

const IntakeCalendar = () => {
  return (
    <section id="intakes" className="bg-[#F7F6F3] dark:bg-[#0F0F10] px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(30px,4vw,46px)] font-extrabold text-foreground">
              Your 2027 calendar
            </h2>
            <p className="text-[15.5px] text-muted-foreground">
              Early-bird price ends <strong className="text-foreground">12 January</strong>
            </p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {dates.map((d) => (
              <div
                key={d.label}
                className={
                  d.highlight
                    ? "rounded-2xl bg-primary p-6 text-primary-foreground md:p-7"
                    : "rounded-2xl border border-border bg-card p-6 md:p-7"
                }
              >
                <div
                  className={
                    d.highlight
                      ? "text-[11.5px] font-extrabold uppercase tracking-[0.1em]"
                      : "text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-muted-foreground"
                  }
                >
                  {d.label}
                </div>
                <div className="mt-2 text-[32px] font-extrabold tracking-tight md:text-[40px]">
                  {d.date}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default IntakeCalendar;

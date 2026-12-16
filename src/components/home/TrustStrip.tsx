import Reveal from "./Reveal";

const stats = [
  { num: "17 yrs", label: "of DWS Events behind every class" },
  { num: "1,000+", label: "event pros in our community" },
  { num: "₦30k", label: "classes start from" },
  { num: "3", label: "intakes in 2027" },
];

const TrustStrip = () => {
  return (
    <div className="border-b border-border bg-background px-6 py-10">
      <Reveal>
        <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-y-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="px-3 text-center">
              <div className="text-[36px] font-extrabold tracking-tight text-foreground md:text-[40px]">
                {s.num}
              </div>
              <div className="mt-1 text-[14px] text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
};

export default TrustStrip;

import { Link } from "react-router-dom";
import Reveal from "./Reveal";

const people = [
  { name: "Adesuwa Olanrewaju-Dada", role: "Founder and Creative Director", photo: "/profiles/adesuwa.jpg" },
  { name: "Esther Adebiyi", role: "Operations and Technical Lead", photo: "/profiles/esther.jpg" },
  { name: "Debbie Falade", role: "Community Manager", photo: "/profiles/debbie.jpg" },
];

const FacultyPreview = () => {
  return (
    <section className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-700 dark:text-primary">
            Meet the team
          </span>
          <h2 className="mt-3 text-[clamp(30px,4vw,46px)] font-extrabold text-foreground">
            The people behind your learning
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {people.map((p) => (
              <div key={p.name}>
                <img
                  src={p.photo}
                  alt={p.name}
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-2xl object-cover object-top"
                />
                <div className="mt-4 text-[17px] font-extrabold text-foreground">{p.name}</div>
                <div className="text-[14.5px] text-muted-foreground">{p.role}</div>
              </div>
            ))}
            <Link
              to="/team#faculties"
              className="col-span-2 flex flex-col justify-between gap-6 rounded-2xl border border-primary/30 bg-[#FFF6DA] p-7 transition-transform hover:-translate-y-1 dark:bg-primary/10 lg:col-span-1 lg:aspect-[3/4]"
            >
              <span className="text-[22px] font-extrabold leading-snug text-foreground">
                + Guest faculty in sales, photography and décor, with more joining in 2027
              </span>
              <span className="self-start border-b-2 border-primary text-sm font-bold text-foreground">
                Meet the full faculty →
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default FacultyPreview;

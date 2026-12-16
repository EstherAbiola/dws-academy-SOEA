import { useEffect, useState } from "react";
import MainLayout from "@/components/layouts/MainLayout";
import FacultyPeople from "@/components/home/FacultyPeople";
import Faculties from "@/components/home/Faculties";
import Reveal from "@/components/home/Reveal";
import { facultyApi, type Faculty } from "@/api/faculty";
import { CORE_TEAM, isCoreTeam } from "@/lib/team";

const Team = () => {
  const [faculty, setFaculty] = useState<Faculty[]>([]);

  useEffect(() => {
    let active = true;
    facultyApi.getAll().then((data) => {
      // The core team is shown above with their own photos; the admin's "Our Team"
      // list adds the teaching faculty and guests.
      if (active) setFaculty((Array.isArray(data) ? data : []).filter((f) => !isCoreTeam(f.name)));
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <MainLayout>
      <section className="bg-background px-6 py-14 md:py-20">
        <div className="mx-auto max-w-[1180px]">
          <Reveal>
            <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-700 dark:text-primary">
              Our team
            </span>
            <h1 className="mt-3 text-[clamp(32px,4.5vw,52px)] font-extrabold leading-tight text-foreground">
              The people behind your learning
            </h1>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
              School of Events Africa is the training arm of DWS Events. We teach from 17 years of
              planning, designing and running events across Africa.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_TEAM.map((p) => (
                <div key={p.name}>
                  <img
                    src={p.photo}
                    alt={p.name}
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-3xl object-cover object-top"
                  />
                  <div className="mt-4 text-xl font-extrabold text-foreground">{p.name}</div>
                  <div className="text-[15px] text-muted-foreground">{p.role}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <div className="bg-[#F7F6F3] dark:bg-black">
        {faculty.length > 0 && <FacultyPeople faculty={faculty} />}
        <Faculties />
      </div>
    </MainLayout>
  );
};

export default Team;

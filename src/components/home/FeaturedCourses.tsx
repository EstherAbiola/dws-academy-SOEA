import { Link } from "react-router-dom";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { isFreeClassTitle, lessonTotal, moduleContentFor } from "@/lib/moduleContent";
import { plural } from "@/lib/plural";
import { Skeleton } from "@/components/ui/skeleton";
import type { Course } from "@/types";
import Reveal from "./Reveal";
import { coursePath } from "@/lib/courseLink";

/** One cover in the swipeable row: the cover, the title and a short line under it. */
const FeaturedCourseCard = ({ course }: { course: Course }) => {
  const info = moduleContentFor(course.title, course.programmeModule);
  const uploaded = course.modules.reduce((n, m) => n + m.lessons.length, 0);
  const total = lessonTotal(uploaded, info);
  const isFree = course.pricingType === "free" || isFreeClassTitle(course.title);
  const label = [isFree ? "Free class" : info ? `Module ${info.number}` : "", total ? plural(total, "lesson") : ""]
    .filter(Boolean)
    .join(" · ");
  return (
    <Link
      to={coursePath(course)}
      data-slide
      className="group w-[78%] max-w-[320px] shrink-0 snap-start sm:w-[300px]"
    >
      <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-muted">
        <img
          src={course.thumbnail}
          alt={course.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="mt-3 text-[16px] font-bold leading-snug text-foreground">{course.title}</h3>
      {label && (
        <p className={`mt-1 text-[13.5px] font-semibold ${isFree ? "text-amber-700 dark:text-primary" : "text-muted-foreground"}`}>
          {label}
        </p>
      )}
    </Link>
  );
};

const FeaturedCourses = ({
  courses,
  loading,
}: {
  courses: Course[];
  loading: boolean;
}) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const step = (direction: number) => {
    const row = rowRef.current;
    const slide = row?.querySelector<HTMLElement>("[data-slide]");
    if (row && slide) row.scrollBy({ left: direction * (slide.offsetWidth + 20), behavior: "smooth" });
  };
  return (
    <section id="courses" className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <div className="mb-10">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-700 dark:text-primary">
              Featured courses
            </span>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
              <h2 className="max-w-[720px] text-[clamp(30px,4vw,46px)] font-extrabold leading-tight text-foreground">
                Practical education, built from practice
              </h2>
              <div className="flex items-center gap-4">
                <Link to="/courses" className="border-b-2 border-primary text-sm font-bold text-foreground">
                  See all courses →
                </Link>
                <div className="hidden gap-2 sm:flex">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous courses"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-primary"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next courses"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-primary"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {loading ? (
          <div className="flex gap-5 overflow-hidden">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[16/10] w-[78%] max-w-[320px] shrink-0 rounded-2xl bg-muted sm:w-[300px]" />
            ))}
          </div>
        ) : courses.length === 0 ? (
          <p className="text-center text-muted-foreground">
            New courses are on the way — check back soon.
          </p>
        ) : (
          <Reveal delay={100}>
            <div
              ref={rowRef}
              tabIndex={0}
              aria-label="Featured courses"
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") step(1);
                if (e.key === "ArrowLeft") step(-1);
              }}
              className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 pb-3 [scrollbar-width:thin] focus-visible:outline-none"
            >
              {courses.slice(0, 8).map((course) => (
                <FeaturedCourseCard key={course.id} course={course} />
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default FeaturedCourses;

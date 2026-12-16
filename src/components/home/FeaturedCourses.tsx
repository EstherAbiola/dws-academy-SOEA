import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { Course } from "@/types";
import Reveal from "./Reveal";

const FeaturedCourseCard = ({ course }: { course: Course }) => (
  <Link
    to={`/courses/${course.id}`}
    className="group flex flex-col overflow-hidden rounded-[20px] border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
  >
    <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
      <img
        src={course.thumbnail}
        alt={course.title}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    </div>
    <div className="flex flex-1 flex-col p-6">
      <span className="text-[12.5px] font-bold tracking-tight text-amber-700 dark:text-primary">
        {course.instructor.name}
      </span>
      <h4 className="mt-2.5 text-[17.5px] font-bold text-foreground">
        {course.title}
      </h4>
      <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-muted-foreground">
        {course.shortDescription}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3.5 text-xs text-muted-foreground">
        <span>{course.level}</span>
        {course.duration && <span>{course.duration}</span>}
      </div>
      <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-foreground">
        View Course
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </span>
    </div>
  </Link>
);

const FeaturedCourses = ({
  courses,
  loading,
}: {
  courses: Course[];
  loading: boolean;
}) => {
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
              <Link to="/courses" className="border-b-2 border-primary text-sm font-bold text-foreground">
                See all courses →
              </Link>
            </div>
          </div>
        </Reveal>

        {loading ? (
          <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-[340px] rounded-2xl bg-muted" />
            ))}
          </div>
        ) : courses.length === 0 ? (
          <p className="text-center text-muted-foreground">
            New courses are on the way — check back soon.
          </p>
        ) : (
          <Reveal delay={100}>
            <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
              {courses.slice(0, 5).map((course) => (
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

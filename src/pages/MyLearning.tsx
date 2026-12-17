import { useState, useEffect } from "react";
import { lessonTotal, moduleContentFor } from "@/lib/moduleContent";
import { plural } from "@/lib/plural";
import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import MainLayout from "@/components/layouts/MainLayout";
import { useEnrollmentStore } from "@/stores/enrollmentStore";
import { api } from "@/services/api";
import { programmesApi, type ProgrammeSummary } from "@/api/programmes";
import type { Course } from "@/types";

const MyLearning = () => {
  const { enrolledCourses } = useEnrollmentStore();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [programmes, setProgrammes] = useState<ProgrammeSummary[]>([]);

  useEffect(() => {
    programmesApi
      .mine()
      .then((r) => setProgrammes(r.enrolments))
      .catch(() => setProgrammes([]));
  }, []);

  useEffect(() => {
    api.getCourses().then((all) => {
      const enrolled = all.filter((c) =>
        enrolledCourses.some((e) => e.courseId === c.id),
      );
      setCourses(enrolled);
      setLoading(false);
    });
  }, [enrolledCourses]);

  const getProgress = (courseId: string) => {
    const e = enrolledCourses.find((c) => c.courseId === courseId);
    const course = courses.find((c) => c.id === courseId);
    if (!e || !course) return 0;
    if (e.isCompleted) return 100;
    const total = lessonTotal(
      course.modules.reduce((acc, m) => acc + m.lessons.length, 0),
      moduleContentFor(course.title, course.programmeModule),
    );
    return total > 0
      ? Math.round((e.completedLessons.length / total) * 100)
      : 0;
  };

  if (loading)
    return (
      <MainLayout>
        <div className="container py-20 text-center text-muted-foreground">
          Loading...
        </div>
      </MainLayout>
    );

  return (
    <MainLayout>
      <div className="container py-8">
        <h1 className="text-3xl font-bold mb-2">My Learning</h1>
        <p className="text-muted-foreground mb-8">
          Continue where you left off
        </p>

        {programmes.map((p) => (
          <Link
            key={p.id}
            to="/my-programme"
            className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary bg-amber-50 p-5 transition-colors hover:bg-amber-100 dark:bg-amber-950/20"
          >
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wide text-amber-800 dark:text-primary">
                {p.status === "paused" ? "Access paused" : "Your programme"}
              </p>
              <p className="mt-1 text-lg font-extrabold text-foreground">{p.programme.name}</p>
              <p className="text-sm text-muted-foreground">
                {p.modules.filter((m) => m.unlocked).length} of {plural(p.modules.length, "module")} open
                {p.balance > 0 && p.nextDueAt
                  ? ` · next payment ${new Date(p.nextDueAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`
                  : ""}
              </p>
            </div>
            <span className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground">
              Go to my programme
            </span>
          </Link>
        ))}

        {courses.length > 0 && (() => {
          const done = enrolledCourses.filter((e) => e.isCompleted).length;
          const inProgress = courses
            .map((c) => ({ course: c, progress: getProgress(c.id) }))
            .filter((x) => x.progress < 100 && !enrolledCourses.find((e) => e.courseId === x.course.id)?.isCompleted);
          // Programme learners go through the modules in order; everyone else picks
          // up the course they've done most of.
          const moduleOrder = programmes[0]?.modules
            .filter((m) => m.unlocked && !m.completed && !m.paused && m.courseId)
            .map((m) => m.courseId as string) ?? [];
          const nextInOrder = moduleOrder
            .map((id) => inProgress.find((x) => x.course.id === id))
            .find(Boolean);
          const next =
            inProgress.filter((x) => x.progress > 0).sort((a, b) => b.progress - a.progress)[0] ||
            nextInOrder ||
            inProgress[0];
          const average = Math.round(courses.reduce((sum, c) => sum + getProgress(c.id), 0) / courses.length);
          return (
            <>
              <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                {[
                  ["Courses", courses.length],
                  ["Finished", done],
                  ["Certificates", done],
                  ["Overall progress", `${average}%`],
                ].map(([label, value]) => (
                  <div key={label as string} className="rounded-2xl border border-border bg-card p-4">
                    <p className="text-[13px] text-muted-foreground">{label}</p>
                    <p className="mt-1 text-2xl font-extrabold text-foreground">{value}</p>
                  </div>
                ))}
              </div>
              {next && (
                <div className="mb-10 flex flex-wrap items-center gap-5 rounded-3xl bg-[#0B0B0C] p-5 text-white md:p-6">
                  {next.course.thumbnail && (
                    <img src={next.course.thumbnail} alt="" className="h-20 w-32 rounded-xl object-cover" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold uppercase tracking-wide text-primary">
                      {next.progress > 0 ? "Continue where you left off" : "Start here"}
                    </p>
                    <p className="mt-1 text-lg font-extrabold">{next.course.title}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <Progress value={next.progress} className="h-2 max-w-xs bg-white/20" />
                      <span className="text-sm text-zinc-300">{next.progress}%</span>
                    </div>
                  </div>
                  <Link to={`/learn/${next.course.id}`}>
                    <Button className="rounded-full font-bold">
                      {next.progress > 0 ? "Continue" : "Start learning"}
                    </Button>
                  </Link>
                </div>
              )}
            </>
          );
        })()}

        {courses.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <BookOpen className="h-16 w-16 text-muted-foreground mx-auto" />
            <h3 className="text-xl font-semibold">No courses yet</h3>
            <p className="text-muted-foreground">
              Start with the free class, or see the Hybrid Programme.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/free-class">
                <Button className="rounded-full font-bold">Start the free class</Button>
              </Link>
              <Link to="/join">
                <Button variant="outline" className="rounded-full">See the Hybrid Programme</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => {
              const progress = getProgress(course.id);
              const enrollment = enrolledCourses.find(
                (e) => e.courseId === course.id,
              );
              return (
                <Card
                  key={course.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4 space-y-3">
                    <h3 className="font-semibold text-sm line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {course.instructor.name}
                    </p>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">
                          {progress}% complete
                        </span>
                        {enrollment?.isCompleted && (
                          <Badge variant="secondary" className="text-xs">
                            Completed
                          </Badge>
                        )}
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                    <Link to={`/learn/${course.id}`}>
                      <Button
                        size="sm"
                        className="w-full rounded-full font-bold"
                      >
                        {progress > 0 ? "Continue Learning" : "Start Learning"}
                      </Button>
                    </Link>
                    {enrollment?.isCompleted && (
                      <Link to={`/certificate/${course.id}`}>
                        <Button size="sm" variant="outline" className="w-full">
                          View Certificate
                        </Button>
                      </Link>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default MyLearning;

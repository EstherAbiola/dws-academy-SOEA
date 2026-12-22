import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Layers } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TableSkeleton } from "@/components/shared/SkeletonLoader";
import { useAuthStore } from "@/stores/authStore";
import { errorMessage, programmesApi, type ModuleCourse } from "@/api/programmes";

const NONE = "none";

/**
 * Tags each course with its programme module (1–11). The hybrid programmes unlock
 * courses by these numbers, so this is what decides what a learner gets for each
 * instalment.
 */
const ProgrammeModules = () => {
  const role = useAuthStore((s) => s.user?.role);
  const canEdit = role === "admin" || role === "super-admin";
  const [courses, setCourses] = useState<ModuleCourse[] | null>(null);
  const [count, setCount] = useState(11);
  const [search, setSearch] = useState("");

  useEffect(() => {
    programmesApi
      .adminModules()
      .then((r) => {
        setCourses(r.courses);
        setCount(r.moduleCount);
      })
      .catch((err) => {
        toast.error(errorMessage(err, "Couldn't load courses"));
        setCourses([]);
      });
  }, []);

  const assign = async (course: ModuleCourse, value: string) => {
    const programmeModule = value === NONE ? null : Number(value);
    try {
      await programmesApi.adminSetModule(course.id, programmeModule);
      setCourses((list) =>
        (list ?? []).map((c) => (c.id === course.id ? { ...c, programmeModule } : c)),
      );
      toast.success(
        programmeModule ? `${course.title} is now Module ${programmeModule}` : `${course.title} removed from the programme`,
      );
    } catch (err) {
      toast.error(errorMessage(err, "Couldn't save"));
    }
  };

  const [loadingQuizzes, setLoadingQuizzes] = useState(false);
  const loadQuizzes = async () => {
    setLoadingQuizzes(true);
    try {
      const r = await programmesApi.adminLoadQuizzes();
      toast.success(r.message);
    } catch (err) {
      toast.error(errorMessage(err, "Couldn't add the quizzes"));
    } finally {
      setLoadingQuizzes(false);
    }
  };

  const filtered = useMemo(
    () =>
      (courses ?? [])
        .filter((c) => c.title.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => (a.programmeModule ?? 99) - (b.programmeModule ?? 99) || a.title.localeCompare(b.title)),
    [courses, search],
  );

  const missing = Array.from({ length: count }, (_, i) => i + 1).filter(
    (n) => !(courses ?? []).some((c) => c.programmeModule === n),
  );

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-1 flex items-center gap-3">
          <Layers className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
          <h1 className="text-2xl font-bold text-foreground">Programme modules</h1>
        </div>
        <p className="ml-9 text-sm text-muted-foreground">
          Choose which course is Module 1 to {count}. Programme learners get each module when the
          instalment that covers it is paid.{" "}
          <Link to="/dashboard/programme-learners" className="font-semibold text-foreground underline">
            Back to programme learners
          </Link>
        </p>
      </div>

      {canEdit && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 text-sm">
          <span className="text-muted-foreground">
            Each module has a ready-made ten-question quiz (80% to pass). Add them to any module
            course that does not have a quiz yet. Quizzes your team wrote in the admin are never replaced.
          </span>
          <Button variant="outline" onClick={loadQuizzes} disabled={loadingQuizzes}>
            {loadingQuizzes ? "Adding…" : "Add the module quizzes"}
          </Button>
        </div>
      )}

      {courses && missing.length > 0 && (
        <div className="rounded-xl border border-amber-400 bg-amber-50 p-4 text-sm text-amber-950 dark:bg-amber-950/30 dark:text-amber-100">
          Not set yet: {missing.map((n) => `Module ${n}`).join(", ")}. Learners will see these as
          "Being prepared" until a course is chosen and published (Modules 6, 7, 8 and 10 show "Coming soon").
        </div>
      )}

      <Card>
        <CardContent className="space-y-4 p-4">
          <Input
            placeholder="Search courses…"
            aria-label="Search courses"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {!courses ? (
            <TableSkeleton />
          ) : (
            <ul className="divide-y divide-border">
              {filtered.map((course) => (
                <li key={course.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">{course.title}</p>
                    {course.status !== "published" && (
                      <Badge variant="outline" className="mt-1">Draft</Badge>
                    )}
                  </div>
                  <Select
                    value={course.programmeModule ? String(course.programmeModule) : NONE}
                    onValueChange={(v) => assign(course, v)}
                    disabled={!canEdit}
                  >
                    <SelectTrigger className="w-[200px]" aria-label={`Programme module for ${course.title}`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={NONE}>Not in the programme</SelectItem>
                      {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
                        <SelectItem key={n} value={String(n)}>
                          Module {n}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProgrammeModules;

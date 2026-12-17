import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import MainLayout from "@/components/layouts/MainLayout";
import { api } from "@/services/api";

/**
 * "Start the free class" lands here and goes straight to The Eventpreneur, whose
 * Lesson 1 is free. Found by title, so it keeps working if the course is re-created.
 */
const FreeClass = () => {
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    api
      .getCourses()
      .then((courses) => {
        const course = courses.find((c) => /eventpreneur/i.test(c.title));
        if (active) navigate(course ? `/courses/${course.id}` : "/courses", { replace: true });
      })
      .catch(() => active && navigate("/courses", { replace: true }));
    return () => {
      active = false;
    };
  }, [navigate]);

  return (
    <MainLayout>
      <div className="flex min-h-[50vh] items-center justify-center gap-3 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Opening your free class…
      </div>
    </MainLayout>
  );
};

export default FreeClass;

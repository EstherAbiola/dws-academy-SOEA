import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import MainLayout from "@/components/layouts/MainLayout";
import { api } from "@/services/api";
import { coursePath } from "@/lib/courseLink";

/**
 * "Start the free class" lands here and goes straight to the free Eventpreneur class
 * ("The Eventpreneur: Free Class"). It prefers a free course with "Eventpreneur" in
 * its title, so it never opens the paid Module 5 course by mistake.
 */
const FreeClass = () => {
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    api
      .getCourses()
      .then((courses) => {
        const eventpreneur = courses.filter((c) => /eventpreneur/i.test(c.title));
        const course =
          eventpreneur.find((c) => /free class/i.test(c.title)) ??
          eventpreneur.find((c) => c.pricingType === "free" || Number(c.price || 0) === 0) ??
          eventpreneur[0];
        if (active) navigate(course ? coursePath(course) : "/courses", { replace: true });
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

import { useEffect, useState } from "react";
import { Loader2, Wrench } from "lucide-react";
import api from "@/api/axios";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

/**
 * Shown in place of a lesson video that will not load (Esther, 28 December 2026).
 * The learner describes what happened and it is sent to the team by email.
 */
const LessonProblem = ({ courseId, lessonId }: { courseId: string; lessonId: string }) => {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setSent(false);
    setMessage("");
    setError("");
  }, [courseId, lessonId]);

  const send = async () => {
    setSending(true);
    setError("");
    try {
      await api.post("/api/feedback/lesson-problem", { courseId, lessonId, message });
      setSent(true);
    } catch {
      setError("We could not send that. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div role="status" className="w-full rounded-xl border border-border bg-muted/40 p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-primary">
          <Wrench className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
        </span>
        <div className="space-y-1">
          <p className="font-bold text-foreground">This video is not showing right now</p>
          <p className="text-sm text-muted-foreground">
            We are sorry about this. Please tell us what happened below. It goes straight to the SOEA team, and we
            will look into it and email you.
          </p>
        </div>
      </div>
      {sent ? (
        <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-900 dark:bg-green-950/30 dark:text-green-200">
          Thank you. Our team has your message and will email you once it is sorted.
        </p>
      ) : (
        <div className="mt-4 space-y-2">
          <label htmlFor={`problem-${lessonId}`} className="text-sm font-semibold text-foreground">
            What happened?
          </label>
          <Textarea
            id={`problem-${lessonId}`}
            rows={3}
            maxLength={1500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="For example: the video area is blank on my phone."
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button onClick={send} disabled={sending || !message.trim()} className="rounded-full font-bold">
            {sending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> : null}
            Send to the SOEA team
          </Button>
        </div>
      )}
    </div>
  );
};

export default LessonProblem;

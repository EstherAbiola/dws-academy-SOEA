import { useEffect, useState } from "react";
import { Loader2, Wrench } from "lucide-react";
import api from "@/api/axios";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

/**
 * Shown in place of a lesson video that will not load (Esther, 28 December 2026).
 * The team is told automatically, and the learner can describe what happened.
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
    api.post("/api/feedback/lesson-problem", { courseId, lessonId, automatic: true }).catch(() => undefined);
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
            We are sorry about this. Our team has been told and is looking into it. You do not need to do anything
            else, but if you would like to tell us more, you can leave a note below and we will email you when it is
            fixed.
          </p>
        </div>
      </div>
      {sent ? (
        <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-900 dark:bg-green-950/30 dark:text-green-200">
          Thank you. We have your note and will email you as soon as the video is working.
        </p>
      ) : (
        <div className="mt-4 space-y-2">
          <label htmlFor={`problem-${lessonId}`} className="text-sm font-semibold text-foreground">
            What happened? (optional)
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

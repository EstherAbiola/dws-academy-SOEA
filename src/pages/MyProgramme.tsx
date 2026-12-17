import { useCallback, useEffect, useState } from "react";
import PaystackFeeNote from "@/components/PaystackFeeNote";
import { plural } from "@/lib/plural";
import { MODULE_CONTENT } from "@/lib/moduleContent";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Lock, PauseCircle, PlayCircle } from "lucide-react";
import { toast } from "sonner";
import MainLayout from "@/components/layouts/MainLayout";
import { Button } from "@/components/ui/button";
import {
  errorMessage,
  naira,
  programmesApi,
  shortDate,
  type ProgrammeModule,
  type ProgrammeSummary,
} from "@/api/programmes";

const statusLabel: Record<ProgrammeSummary["status"], string> = {
  active: "Active",
  paused: "Access paused",
  paid: "Paid in full",
  cancelled: "Cancelled",
};

function ModuleCard({ module }: { module: ProgrammeModule }) {
  const locked = !module.unlocked;
  const paused = module.paused;
  // A module opens once its course is published; older servers do not send "published".
  const ready = Boolean(module.courseId) && module.published !== false && !module.comingSoon;
  const canOpen = ready && module.unlocked && !paused;
  const body = (
    <div
      className={`flex h-full flex-col gap-2 rounded-2xl border p-4 transition-colors ${
        locked || paused
          ? "border-border bg-muted/40 text-muted-foreground"
          : "border-border bg-card hover:border-primary"
      }`}
    >
      <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
        Module {module.number}
      </span>
      <span className="font-semibold leading-snug text-foreground">
        {module.courseId ? module.title : MODULE_CONTENT[module.number - 1]?.title ?? module.title}
      </span>
      <span className="mt-auto flex items-center gap-1.5 text-[13px]">
        {module.completed ? (
          <>
            <CheckCircle2 className="h-4 w-4 text-green-700" aria-hidden="true" />
            <span className="text-green-800 dark:text-green-400">Completed</span>
          </>
        ) : module.comingSoon ? (
          <>Coming soon</>
        ) : paused ? (
          <>
            <PauseCircle className="h-4 w-4" aria-hidden="true" /> Paused until your payment is in
          </>
        ) : locked ? (
          <>
            <Lock className="h-4 w-4" aria-hidden="true" /> Unlocks with instalment{" "}
            {module.unlocksWithInstalment}
          </>
        ) : !ready ? (
          <>Being prepared</>
        ) : (
          <>
            <PlayCircle className="h-4 w-4 text-amber-700" aria-hidden="true" />
            <span className="text-amber-800 dark:text-primary">Open</span>
          </>
        )}
      </span>
    </div>
  );
  return canOpen ? (
    <Link to={`/learn/${module.courseId}`} className="block h-full">
      {body}
    </Link>
  ) : (
    body
  );
}

function ProgrammeCard({ summary, onPay, paying }: {
  summary: ProgrammeSummary;
  onPay: (which: "next" | "balance") => void;
  paying: boolean;
}) {
  const progress = Math.min(100, Math.round((summary.amountPaid / summary.programme.price) * 100));
  const owing = summary.balance > 0;
  const paused = summary.status === "paused";

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-amber-700 dark:text-primary">
            {summary.intake || "Hybrid programme"}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-foreground md:text-4xl">
            {summary.programme.name}
          </h1>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-sm font-bold ${
            paused
              ? "bg-orange-100 text-orange-900"
              : summary.status === "paid"
                ? "bg-green-100 text-green-900"
                : "bg-amber-100 text-amber-900"
          }`}
        >
          {statusLabel[summary.status]}
        </span>
      </div>

      {paused && (
        <div className="rounded-2xl border border-orange-400 bg-orange-50 p-5 text-orange-950 dark:bg-orange-950/30 dark:text-orange-100">
          <p className="font-bold">Your lessons are paused</p>
          <p className="mt-1 text-[15px]">
            Your instalment of {naira(summary.nextAmountDue)} was due on{" "}
            {shortDate(summary.nextDueAt)}. Modules you've finished stay open, your
            progress is saved, and everything comes back as soon as the payment is in.
          </p>
        </div>
      )}

      <section className="rounded-3xl border border-border bg-card p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-foreground">Your payments</h2>
            <p className="mt-1 text-[15px] text-muted-foreground">
              {naira(summary.amountPaid)} of {naira(summary.programme.price)} paid
              {owing && summary.nextDueAt ? ` · next due ${shortDate(summary.nextDueAt)}` : ""}
            </p>
          </div>
          {owing && (
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => onPay("next")} disabled={paying} className="rounded-full font-bold">
                Pay {naira(summary.nextAmountDue)} now
              </Button>
              {summary.balance > summary.nextAmountDue && (
                <Button
                  variant="outline"
                  onClick={() => onPay("balance")}
                  disabled={paying}
                  className="rounded-full"
                >
                  Pay the full balance ({naira(summary.balance)})
                </Button>
              )}
              <PaystackFeeNote className="basis-full" />
            </div>
          )}
        </div>
        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
          <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
        </div>
        {summary.paymentMode === "instalment" && summary.status !== "paid" && (
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {summary.schedule.map((s) => (
              <div
                key={s.number}
                className={`rounded-xl p-4 ${
                  s.paid ? "bg-green-50 dark:bg-green-950/30" : "border border-primary bg-amber-50 dark:bg-amber-950/20"
                }`}
              >
                <p className={`text-[13px] font-bold ${s.paid ? "text-green-800 dark:text-green-400" : "text-amber-800 dark:text-primary"}`}>
                  {s.paid ? "Paid" : `Due ${shortDate(s.dueAt)}`}
                </p>
                <p className="mt-1 text-lg font-extrabold text-foreground">
                  Instalment {s.number} · {naira(s.amount)}
                </p>
                <p className="text-[13px] text-muted-foreground">
                  {s.unlocks.length
                    ? `${s.paid ? "Unlocked" : "Unlocks"} Modules ${s.unlocks[0]}–${s.unlocks[s.unlocks.length - 1]}`
                    : ""}
                </p>
              </div>
            ))}
          </div>
        )}
        {summary.paymentMode === "instalment" && owing && (
          <p className="mt-4 text-[13.5px] text-muted-foreground">
            If you're paying monthly by card, Paystack charges each instalment automatically.
            You can also pay it here with a card, bank transfer or USSD. Lessons pause{" "}
            {plural(summary.pauseAfterDays, "day")} after a missed due date.
          </p>
        )}
      </section>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <section>
          <h2 className="mb-4 text-xl font-extrabold text-foreground">Your modules</h2>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {summary.modules.map((m) => (
              <ModuleCard key={`${m.number}-${m.courseId ?? "none"}`} module={m} />
            ))}
          </div>
        </section>
        <aside className="space-y-4">
          <div className="rounded-3xl bg-[#0B0B0C] p-6 text-white">
            <h3 className="text-lg font-extrabold">Join the Inner Circle</h3>
            <p className="mt-2 text-[14.5px] text-zinc-300">
              The private WhatsApp community for programme learners: updates, mentorship and support.
            </p>
            <a
              href={summary.innerCircleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground"
            >
              Open the community
            </a>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6">
            <h3 className="text-lg font-extrabold text-foreground">Live virtual classes and mentorship</h3>
            <p className="mt-2 text-[14.5px] text-muted-foreground">
              All live classes are virtual. Your timetable, mentorship bookings and Town Halls will appear here once they are scheduled.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

const MyProgramme = () => {
  const [params, setParams] = useSearchParams();
  const [enrolments, setEnrolments] = useState<ProgrammeSummary[] | null>(null);
  const [paying, setPaying] = useState(false);

  const load = useCallback(() => {
    programmesApi
      .mine()
      .then((r) => setEnrolments(r.enrolments))
      .catch(() => setEnrolments([]));
  }, []);

  useEffect(() => {
    const reference = params.get("reference");
    if (!reference) {
      load();
      return;
    }
    // Back from Paystack: confirm the payment, then show the updated page.
    programmesApi
      .verify(reference)
      .then((r) => {
        if (r.status === "success") toast.success("Payment received. Thank you!");
        else toast.message("We're still waiting for Paystack to confirm your payment.");
      })
      .catch(() => toast.error("We couldn't confirm that payment yet. Refresh in a minute."))
      .finally(() => {
        setParams({}, { replace: true });
        load();
      });
  }, [params, setParams, load]);

  const pay = async (id: string, which: "next" | "balance") => {
    setPaying(true);
    try {
      const { authorizationUrl } = await programmesApi.pay(id, which);
      window.location.href = authorizationUrl;
    } catch (err) {
      toast.error(errorMessage(err, "Couldn't start the payment. Please try again."));
      setPaying(false);
    }
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-[1180px] px-6 py-10 md:py-14">
        {enrolments === null ? (
          <p className="py-20 text-center text-muted-foreground">Loading your programme…</p>
        ) : enrolments.length === 0 ? (
          <div className="mx-auto max-w-xl py-16 text-center">
            <h1 className="text-3xl font-extrabold text-foreground">You're not on a programme yet</h1>
            <p className="mt-3 text-muted-foreground">
              If you've just paid, it can take a minute to show here. Make sure you're signed in
              with the same email you paid with.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/join">
                <Button className="rounded-full font-bold">See the programmes</Button>
              </Link>
              <Link to="/my-learning">
                <Button variant="outline" className="rounded-full">My Learning</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-16">
            {enrolments.map((summary) => (
              <ProgrammeCard
                key={summary.id}
                summary={summary}
                paying={paying}
                onPay={(which) => pay(summary.id, which)}
              />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default MyProgramme;

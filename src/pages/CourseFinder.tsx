import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import MainLayout from "@/components/layouts/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { finderApi } from "@/api/finder";
import { errorMessage } from "@/api/programmes";
import { MODULE_CONTENT } from "@/lib/moduleContent";
import { FINDER_PLANS, FINDER_QUESTIONS, finderOutcome, type FinderAnswers } from "@/lib/courseFinder";
import { trackEvent } from "@/lib/analytics";

/** "Which course is right for me?": 5 questions, then a hybrid programme to join. */
const CourseFinder = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<FinderAnswers>({});
  const [contact, setContact] = useState({ name: "", email: "" });
  const [sending, setSending] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const total = FINDER_QUESTIONS.length;
  const question = FINDER_QUESTIONS[step];
  const outcome = finderOutcome(answers);
  const plan = FINDER_PLANS[outcome.result];
  const also = FINDER_PLANS[outcome.also];

  const choose = (value: string) => {
    setAnswers((a) => ({ ...a, [question.id]: value }));
    setStep((s) => s + 1);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await finderApi.send({ name: contact.name.trim(), email: contact.email.trim(), result: outcome.result, modules: outcome.modules });
      trackEvent("Lead", { content_name: "Course finder", result: outcome.result });
    } catch (err) {
      toast.error(errorMessage(err, "We could not email your result, but here it is."));
    } finally {
      setSending(false);
      setShowResult(true);
    }
  };

  return (
    <MainLayout>
      <div className="bg-[#F3EFE6] text-[#141414]">
        <div className="mx-auto flex min-h-[70vh] max-w-[640px] flex-col gap-6 px-5 py-10 md:py-14">
          {!showResult && step < total && (
            <>
              <div className="flex items-center justify-between gap-3">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-800">
                  Question {step + 1} of {total}
                </p>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-1 text-sm font-semibold underline-offset-2 hover:underline"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
                  </button>
                )}
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white" aria-hidden="true">
                <div className="h-full bg-primary transition-all" style={{ width: `${(step / total) * 100}%` }} />
              </div>
              {step === 0 && (
                <p className="text-[15px] text-[#3D3B36]">Which course is right for me? Five quick questions, about a minute.</p>
              )}
              <h1 className="text-[28px] font-extrabold leading-tight md:text-[34px]">{question.question}</h1>
              <div className="flex flex-col gap-3" role="group" aria-label={question.question}>
                {question.options.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => choose(o.value)}
                    className={`rounded-2xl border-2 bg-white px-5 py-4 text-left text-[16px] font-semibold transition-colors hover:border-[#141414] ${
                      answers[question.id] === o.value ? "border-[#141414]" : "border-transparent"
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {!showResult && step >= total && (
            <form onSubmit={submit} className="flex flex-col gap-5">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-800">Almost there</p>
              <h1 className="text-[28px] font-extrabold leading-tight md:text-[34px]">Where should we send your result?</h1>
              <p className="text-[15px] text-[#3D3B36]">
                We will show your result now and email you a copy, with news about our programmes. You can unsubscribe at any time.
              </p>
              <div className="grid gap-1.5">
                <Label htmlFor="cf-name">Your first name</Label>
                <Input id="cf-name" value={contact.name} onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))} className="bg-white" />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="cf-email">Email address</Label>
                <Input
                  id="cf-email"
                  type="email"
                  required
                  value={contact.email}
                  onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                  className="bg-white"
                />
              </div>
              <Button type="submit" size="lg" disabled={sending || !contact.email.trim()} className="rounded-full font-bold">
                {sending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null} See my result
              </Button>
              <button type="button" onClick={() => setStep(total - 1)} className="self-start text-sm font-semibold underline underline-offset-2">
                Change my answers
              </button>
            </form>
          )}

          {showResult && (
            <div className="flex flex-col gap-5">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-800">Your match</p>
              <h1 className="text-[30px] font-extrabold leading-tight md:text-[38px]">The {plan.name} fits you best.</h1>
              <p className="text-[16px] leading-relaxed text-[#2E2E2E]">{outcome.why}</p>
              <div className="flex flex-col gap-2 rounded-2xl bg-[#141414] p-5 text-white">
                <span className="text-[11px] font-bold tracking-[0.14em] text-primary">RECOMMENDED FOR YOU</span>
                <strong className="text-[19px]">{plan.name}</strong>
                <span className="text-[14px] text-[#E6E0D2]">{plan.price}. Intake 1 starts on 19 January 2027.</span>
                <span className="text-[14px] text-[#E6E0D2]">
                  Most useful for you:{" "}
                  {outcome.modules.map((n) => MODULE_CONTENT[n - 1]?.title).filter(Boolean).join(" · ")}
                </span>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl border-2 border-[#141414] bg-white p-4">
                <span className="text-[11px] font-bold tracking-[0.1em] text-amber-800">ALSO A GOOD FIT</span>
                <strong className="text-[16px]">{also.name}</strong>
                <span className="text-[14px] text-[#4A4A4A]">{also.price}.</span>
              </div>
              <Link to={`/join#${outcome.result}`}>
                <Button size="lg" className="w-full rounded-full font-extrabold">Join Intake 1</Button>
              </Link>
              <Link to="/free-class">
                <Button size="lg" variant="outline" className="w-full rounded-full bg-white">Not ready? Try the free class</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default CourseFinder;

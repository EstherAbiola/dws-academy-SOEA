import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import MainLayout from "@/components/layouts/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { usePageMeta } from "@/lib/seo";
import { LEARNER_RANGES, ORG_TYPES, partnersApi, type PartnerEnquiryInput } from "@/api/partners";
import { errorMessage } from "@/api/programmes";

// Proof points from the SOEA 2027 Toolkit and Prospectus.
const PROOF = [
  { value: "60", label: "graduates and counting" },
  { value: "1,000+", label: "event professionals in our community" },
  { value: "800+", label: "vendors trained with Google" },
  { value: "17", label: "years of DWS Events behind our teaching" },
];

const WHO = [
  { title: "Government and agencies", text: "Youth employment, skills and creative-economy programmes." },
  { title: "NGOs and development partners", text: "Skills-to-Income: a 3-month programme for the people you serve, with progress and outcome reports." },
  { title: "Companies and foundations", text: "Sponsored seats and named scholarships from CSR budgets, and training for hotels, venues and corporate teams." },
  { title: "Universities and NYSC", text: "Campus to Career: a 6-week programme for students and corps members." },
];

const PACKAGES = [
  { name: "Starter", what: "Three online courses", price: "₦90,000" },
  { name: "Hybrid Seat", what: "One three-month intake: live classes, practicals, mentorship", price: "₦350,000" },
  { name: "Professional Year", what: "Twelve months, all three intakes", price: "₦500,000" },
  { name: "Sponsored cohort (from 20 learners)", what: "A named cohort built for your group, with reporting", price: "Quoted" },
];

const RECEIVE = [
  "A named scholarship seat or cohort",
  "Progress updates at the start, middle and end",
  "Outcome surveys of your learners at 3 and 6 months after completion",
  "Recognition at graduation and in our impact report",
];

const STEPS = [
  "A short call about your goals and group",
  "A tailored proposal within five working days",
  "Training online, in person or both",
  "Certificates and a final report",
];

const empty: PartnerEnquiryInput = {
  organisation: "",
  orgType: "",
  contactName: "",
  email: "",
  phone: "",
  learners: "",
  goals: "",
};

const selectClass =
  "h-11 w-full rounded-md border border-input bg-background px-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-ring";

const Partners = () => {
  usePageMeta({
    title: "Partner with School of Events Africa: Sponsor Event Training",
    description:
      "Sponsor learners or run an event planning training programme with School of Events Africa, for 20 to 500+ people. For government, NGOs, companies and universities.",
    path: "/partners",
  });
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState("");
  const complete = Object.values(form).every((v) => v.trim());
  const set = (key: keyof PartnerEnquiryInput, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!complete) return;
    setSending(true);
    try {
      const res = await partnersApi.send(form);
      setDone(res.message);
      setForm(empty);
    } catch (err) {
      toast.error(errorMessage(err, "Couldn't send your enquiry. Please try again."));
    } finally {
      setSending(false);
    }
  };

  return (
    <MainLayout>
      <section className="bg-[#0B0B0C] px-6 py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1180px]">
          <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-primary">Partner with us</span>
          <h1 className="mt-3 max-w-3xl text-[clamp(32px,4.6vw,56px)] font-extrabold leading-[1.05]">
            Train hundreds of young people for real jobs in events.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-zinc-300">
            For government agencies, NGOs, development partners and companies. Sponsor learners or run a
            training programme with us, from 20 to 500+ people.
          </p>
          <a
            href="#enquiry"
            className="mt-8 inline-block rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground"
          >
            Talk to us
          </a>
          <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROOF.map((p) => (
              <div key={p.label} className="rounded-2xl border border-white/15 p-5">
                <dt className="sr-only">{p.label}</dt>
                <dd>
                  <span className="block text-3xl font-extrabold text-primary">{p.value}</span>
                  <span className="mt-1 block text-[14px] text-zinc-300">{p.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-[#F7F6F3] px-6 py-14 dark:bg-[#0F0F10] md:py-20">
        <div className="mx-auto max-w-[1180px] space-y-14">
          <div>
            <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">Who we work with</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WHO.map((w) => (
                <div key={w.title} className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="font-extrabold text-foreground">{w.title}</h3>
                  <p className="mt-2 text-[14.5px] text-muted-foreground">{w.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">Ways to partner</h2>
            <p className="mt-2 text-muted-foreground">The SOEA Futures Scholarship: sponsor one learner, or a whole cohort.</p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
              <table className="w-full text-left text-[15px]">
                <thead className="bg-muted/60 text-[13px] uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-5 py-3">Package</th>
                    <th scope="col" className="hidden px-5 py-3 sm:table-cell">What it covers</th>
                    <th scope="col" className="px-5 py-3 text-right">Per learner</th>
                  </tr>
                </thead>
                <tbody>
                  {PACKAGES.map((p) => (
                    <tr key={p.name} className="border-t border-border">
                      <td className="px-5 py-4">
                        <span className="font-bold text-foreground">{p.name}</span>
                        <span className="mt-0.5 block text-[13px] text-muted-foreground sm:hidden">{p.what}</span>
                      </td>
                      <td className="hidden px-5 py-4 text-muted-foreground sm:table-cell">{p.what}</td>
                      <td className="px-5 py-4 text-right font-extrabold text-foreground">{p.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[13.5px] text-muted-foreground">
              Learners who would like a sponsored place: sponsored places depend on our partnerships. Write to us
              through the Contact page, and we will reach out when a partnership opens places.
            </p>
          </div>

        </div>
      </section>

      <section id="enquiry" className="scroll-mt-20 bg-white px-6 py-12 dark:bg-[#0B0B0C] md:py-16">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">Start a partnership</h2>
          <p className="mt-2 text-muted-foreground">Tell us about your organisation. Every field is required.</p>
          {done ? (
            <div role="status" className="mt-8 rounded-2xl border border-green-300 bg-green-50 p-6 text-green-950">
              <p className="font-bold">Thank you.</p>
              <p className="mt-1">{done}</p>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-8 grid gap-4">
              <div className="grid gap-1.5">
                <Label htmlFor="pt-org">Organisation</Label>
                <Input id="pt-org" required value={form.organisation} onChange={(e) => set("organisation", e.target.value)} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label htmlFor="pt-type">Type of organisation</Label>
                  <select id="pt-type" required className={selectClass} value={form.orgType} onChange={(e) => set("orgType", e.target.value)}>
                    <option value="" disabled>Choose one</option>
                    {ORG_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="pt-learners">Number of learners</Label>
                  <select id="pt-learners" required className={selectClass} value={form.learners} onChange={(e) => set("learners", e.target.value)}>
                    <option value="" disabled>Choose one</option>
                    {LEARNER_RANGES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="pt-name">Your name and role</Label>
                <Input id="pt-name" required value={form.contactName} onChange={(e) => set("contactName", e.target.value)} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label htmlFor="pt-email">Email</Label>
                  <Input id="pt-email" type="email" required value={form.email} onChange={(e) => set("email", e.target.value)} />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="pt-phone">Phone</Label>
                  <Input id="pt-phone" type="tel" required value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                </div>
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="pt-goals">Tell us about your goals</Label>
                <Textarea id="pt-goals" rows={5} required value={form.goals} onChange={(e) => set("goals", e.target.value)} />
              </div>
              <Button type="submit" disabled={!complete || sending} className="h-12 rounded-full text-[15px] font-bold">
                {sending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : "Send enquiry"}
              </Button>
            </form>
          )}
        </div>
      </section>
      <section className="bg-[#F7F6F3] px-6 py-14 dark:bg-[#0F0F10] md:py-20">
        <div className="mx-auto max-w-[1180px]">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-lg font-extrabold text-foreground">What partners receive</h3>
              <ul className="mt-4 space-y-2.5">
                {RECEIVE.map((r) => (
                  <li key={r} className="flex gap-2 text-[15px] text-foreground">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" /> {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-lg font-extrabold text-foreground">How it works</h3>
              <ol className="mt-4 space-y-2.5">
                {STEPS.map((step, i) => (
                  <li key={step} className="flex gap-3 text-[15px] text-foreground">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[13px] font-extrabold text-primary-foreground">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Partners;

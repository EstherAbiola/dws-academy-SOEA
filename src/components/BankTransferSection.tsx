import { useEffect, useState } from "react";
import { Copy, Check, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { transfersApi, type BankDetails } from "@/api/transfers";
import { api } from "@/services/api";
import type { Course } from "@/types";

const PROGRAMMES = [
  { value: "programme:hybrid-3-month", label: "Hybrid Programme, 3 months (₦350,000)" },
  { value: "programme:professional-year", label: "Hybrid Programme, 12 months (₦500,000)" },
];

/**
 * For people whose Paystack payment does not go through (Esther, 22 December 2026):
 * the account to pay into, and a form to send the receipt. The team approves it in
 * Admin › Bank transfers, which onboards the person like a Paystack payment.
 */
const BankTransferSection = () => {
  const [open, setOpen] = useState(false);
  const [bank, setBank] = useState<BankDetails | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState("");
  const [error, setError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", item: "", amount: "", paidOn: "", note: "" });
  const set = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));

  useEffect(() => {
    transfersApi.bankDetails().then(setBank).catch(() => setBank(null));
  }, []);
  useEffect(() => {
    if (!open || courses.length) return;
    api
      .getCourses()
      .then((all) => setCourses(all.filter((c) => c.pricingType !== "free" && Number(c.price) > 0)))
      .catch(() => {});
  }, [open, courses.length]);

  const copy = async () => {
    if (!bank) return;
    try {
      await navigator.clipboard.writeText(bank.accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* copying is a convenience only */
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.item) return setError("Please choose what you paid for.");
    if (!file) return setError("Please attach your payment receipt.");
    const [payingFor, id] = form.item.split(":");
    const data = new FormData();
    data.append("name", form.name);
    data.append("email", form.email);
    data.append("phone", form.phone);
    data.append("payingFor", payingFor);
    data.append(payingFor === "course" ? "courseId" : "programmeSlug", id);
    data.append("amount", form.amount);
    if (form.paidOn) data.append("paidOn", form.paidOn);
    data.append("note", form.note);
    data.append("receipt", file);
    setSending(true);
    try {
      const res = await transfersApi.submit(data);
      setDone(res.message);
    } catch (err) {
      setError(
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ||
          "We could not send your receipt. Please try again, or message us on WhatsApp.",
      );
    } finally {
      setSending(false);
    }
  };

  if (!bank) return null;

  return (
    <section id="pay-by-transfer" className="mt-10 rounded-3xl border border-border bg-card p-6 md:p-8">
      <h2 className="text-xl font-extrabold md:text-2xl">Having trouble paying with Paystack?</h2>
      <p className="mt-2 max-w-2xl text-[15.5px] text-muted-foreground">
        You can pay by bank transfer instead. Transfer the amount to the account below, then send us your receipt
        here. We will confirm it and set up your access, usually within one working day.
      </p>

      <dl className="mt-5 grid max-w-3xl gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-muted/60 px-4 py-3">
          <dt className="text-[13px] font-semibold text-muted-foreground">Bank</dt>
          <dd className="font-extrabold">{bank.bankName}</dd>
        </div>
        <div className="rounded-2xl bg-muted/60 px-4 py-3">
          <dt className="text-[13px] font-semibold text-muted-foreground">Account number</dt>
          <dd className="flex items-center gap-2 font-extrabold">
            {bank.accountNumber}
            <button
              type="button"
              onClick={copy}
              aria-label="Copy account number"
              className="rounded-md p-1.5 text-muted-foreground hover:text-foreground"
            >
              {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
            </button>
          </dd>
        </div>
        <div className="rounded-2xl bg-muted/60 px-4 py-3">
          <dt className="text-[13px] font-semibold text-muted-foreground">Account name</dt>
          <dd className="font-extrabold">{bank.accountName}</dd>
        </div>
      </dl>

      {done ? (
        <p className="mt-6 rounded-2xl bg-primary/15 px-5 py-4 font-semibold">{done}</p>
      ) : !open ? (
        <Button className="mt-6" onClick={() => setOpen(true)}>
          I have paid by transfer: send my receipt
        </Button>
      ) : (
        <form onSubmit={submit} className="mt-6 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 [&>*]:min-w-0">
          <label className="block">
            <span className="text-sm font-bold">Full name</span>
            <Input id="tr-name" required value={form.name} onChange={(e) => set("name", e.target.value)} className="mt-1 text-base" />
          </label>
          <label className="block">
            <span className="text-sm font-bold">Email address</span>
            <Input id="tr-email" type="email" required value={form.email} onChange={(e) => set("email", e.target.value)} className="mt-1 text-base" />
          </label>
          <label className="block">
            <span className="text-sm font-bold">Phone number</span>
            <Input id="tr-phone" type="tel" required value={form.phone} onChange={(e) => set("phone", e.target.value)} className="mt-1 text-base" />
          </label>
          <label className="block">
            <span className="text-sm font-bold">What did you pay for?</span>
            <select
              id="tr-item"
              required
              value={form.item}
              onChange={(e) => set("item", e.target.value)}
              className="mt-1 h-10 w-full min-w-0 max-w-full rounded-md border border-input bg-background px-3 text-base"
            >
              <option value="">Choose one</option>
              {PROGRAMMES.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
              {courses.length > 0 && (
                <optgroup label="A single course">
                  {courses.map((c) => (
                    <option key={c.id} value={`course:${c.id}`}>{c.title}</option>
                  ))}
                </optgroup>
              )}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-bold">Amount you transferred (₦)</span>
            <Input id="tr-amount" inputMode="numeric" required placeholder="e.g. 175000" value={form.amount} onChange={(e) => set("amount", e.target.value)} className="mt-1 text-base" />
          </label>
          <label className="block">
            <span className="text-sm font-bold">Date of transfer</span>
            <Input id="tr-date" type="date" value={form.paidOn} onChange={(e) => set("paidOn", e.target.value)} className="mt-1 text-base" />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-sm font-bold">Payment receipt</span>
            <span className="mt-1 flex min-w-0 cursor-pointer items-center gap-3 rounded-md border border-dashed border-input px-4 py-3 text-[15px] hover:border-primary">
              <Upload className="h-4 w-4 shrink-0" />
              <span className="truncate">{file ? file.name : "Choose a photo, screenshot or PDF of your receipt"}</span>
              <input
                type="file"
                accept="image/*,application/pdf"
                className="sr-only"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
            </span>
          </label>
          <label className="block sm:col-span-2">
            <span className="text-sm font-bold">Anything we should know?</span>{" "}
            <span className="text-sm text-muted-foreground">(optional)</span>
            <Textarea id="tr-note" rows={2} value={form.note} onChange={(e) => set("note", e.target.value)} className="mt-1 text-base" />
          </label>
          {error && <p className="font-semibold text-destructive sm:col-span-2">{error}</p>}
          <div className="sm:col-span-2">
            <Button type="submit" disabled={sending}>{sending ? "Sending…" : "Send my receipt"}</Button>
          </div>
        </form>
      )}
    </section>
  );
};

export default BankTransferSection;

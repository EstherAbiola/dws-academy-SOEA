import { useEffect, useState } from "react";
import { Copy, Check, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { transfersApi, type BankDetails } from "@/api/transfers";
import { api } from "@/services/api";
import type { Course } from "@/types";
import type { ProgrammePlan } from "@/api/programmes";

const naira = (n: number) => `₦${Math.round(n).toLocaleString("en-NG")}`;
/** Price of one copy of Money on the Table (matches the server). */
const BOOK_PRICE = 15000;

/** Every way to pay for the programme: in full, or one instalment, for each plan. */
const programmeOptions = (plans: ProgrammePlan[]) =>
  plans.flatMap((p) => {
    const label = p.durationMonths === 12 ? "Hybrid Programme, 12 months" : `Hybrid Programme, ${p.durationMonths} months`;
    return [
      { value: `programme:${p.slug}:full`, label: `${label}: full payment, ${naira(p.price)}`, amount: p.price, max: p.price },
      {
        value: `programme:${p.slug}:instalment`,
        label: `${label}: instalment, from ${naira(p.instalmentAmount)}`,
        amount: p.instalmentAmount,
        max: p.price,
        instalment: true,
      },
    ];
  });

/**
 * For people whose Paystack payment does not go through (Esther, 22 December 2026):
 * the account to pay into, and a form to send the receipt. The team approves it in
 * Admin › Bank transfers, which onboards the person like a Paystack payment.
 */
const BankTransferSection = ({ plans }: { plans: ProgrammePlan[] }) => {
  const options = programmeOptions(plans);
  const [picked, setPicked] = useState<string[]>([]);
  // Sponsoring: paying for other people (each gets their own account and access).
  const [sponsor, setSponsor] = useState(false);
  const [people, setPeople] = useState([{ name: "", email: "", phone: "" }]);
  const [open, setOpen] = useState(false);
  const [bank, setBank] = useState<BankDetails | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState("");
  const [error, setError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    item: "",
    amount: "",
    paidOn: "",
    note: "",
    copies: "1",
    delivery: "",
  });
  const set = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));

  useEffect(() => {
    transfersApi.bankDetails().then(setBank).catch(() => setBank(null));
  }, []);
  useEffect(() => {
    if (!open || courses.length) return;
    api
      .getCourses()
      .then((all) =>
        setCourses(
          all
            .filter((c) => c.pricingType !== "free" && Number(c.price) > 0)
            .sort((a, b) => (a.programmeModule ?? 99) - (b.programmeModule ?? 99) || a.title.localeCompare(b.title)),
        ),
      )
      .catch(() => {});
  }, [open, courses.length]);

  const sumOf = (ids: string[]) =>
    ids.reduce((n, id) => n + Number(courses.find((c) => c.id === id)?.price || 0), 0);

  const chosen = options.find((o) => o.value === form.item);
  const count = sponsor && form.item !== "book" ? people.length : 1;
  /** The set amount to transfer (an instalment is typed instead, see below). */
  const fixedAmount =
    form.item === "book"
      ? BOOK_PRICE * Math.max(1, Number(form.copies) || 1)
      : form.item === "courses"
        ? sumOf(picked) * count
        : chosen && !chosen.instalment
          ? chosen.amount * count
          : 0;
  const setCount = (n: number) => {
    const size = Math.max(1, Math.min(20, n || 1));
    const next = Array.from({ length: size }, (_, i) => people[i] ?? { name: "", email: "", phone: "" });
    setPeople(next);
    if (chosen?.instalment) set("amount", String(chosen.amount * (sponsor ? size : 1)));
  };
  const setPerson = (i: number, key: "name" | "email" | "phone", value: string) =>
    setPeople((list) => list.map((p, j) => (j === i ? { ...p, [key]: value } : p)));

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
    if (form.item === "courses" && !picked.length) return setError("Please tick the course or courses you paid for.");
    if (chosen?.instalment) {
      const typed = Number(form.amount.replace(/[^\d]/g, ""));
      if (!(typed >= chosen.amount * count)) return setError(`An instalment must be at least ${naira(chosen.amount * count)}.`);
      if (typed > chosen.max * count) return setError(`The most you can pay is the full ${naira(chosen.max * count)}.`);
    }
    if (sponsor && form.item !== "book") {
      const emails = people.map((p) => p.email.trim().toLowerCase());
      if (people.some((p) => !p.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim())))
        return setError("Please give a name and a valid email address for each person you are paying for.");
      if (new Set(emails).size !== emails.length) return setError("Each person needs a different email address.");
    }
    if (form.item === "book" && !form.delivery.trim()) return setError("Please tell us where to deliver your book.");
    if (!file) return setError("Please attach your payment receipt.");
    const data = new FormData();
    data.append("name", form.name);
    data.append("email", form.email);
    data.append("phone", form.phone);
    if (form.item === "courses") {
      data.append("payingFor", "course");
      picked.forEach((id) => data.append("courseIds", id));
    } else if (form.item === "book") {
      data.append("payingFor", "book");
      data.append("quantity", form.copies);
      data.append("deliveryDetails", form.delivery);
    } else {
      const [, slug, option] = form.item.split(":");
      data.append("payingFor", "programme");
      data.append("programmeSlug", slug);
      data.append("option", option);
    }
    if (sponsor && form.item !== "book") data.append("people", JSON.stringify(people));
    data.append("amount", chosen?.instalment ? form.amount : String(fixedAmount));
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
      <p className="mt-2 max-w-2xl rounded-xl bg-primary/10 px-4 py-3 text-[14.5px]">
        <strong>Paying for someone else, or for a group?</strong> You can sponsor up to 20 people with one transfer.
        Choose "Other people" on the form and add each person's name and email. The amount is worked out for the number
        of people, and each person gets their own account and welcome email.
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
              onChange={(e) => {
                const value = e.target.value;
                set("item", value);
                const option = options.find((o) => o.value === value);
                if (option) set("amount", String(option.amount * count));
                if (value === "courses") set("amount", picked.length ? String(sumOf(picked)) : "");
                if (value === "book") set("amount", String(BOOK_PRICE * (Number(form.copies) || 1)));
              }}
              className="mt-1 h-10 w-full min-w-0 max-w-full rounded-md border border-input bg-background px-3 text-base"
            >
              <option value="">Choose one</option>
              {options.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
              <option value="courses">One or more single courses</option>
              <option value="book">Book: Money on the Table ({naira(BOOK_PRICE)} a copy)</option>
            </select>
          </label>
          {form.item === "courses" && (
            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-bold">Tick every course this payment covers</legend>
              {courses.length === 0 ? (
                <p className="mt-2 text-sm text-muted-foreground">Loading courses…</p>
              ) : (
                <div className="mt-2 grid max-h-72 gap-2 overflow-y-auto rounded-md border border-input p-2 sm:grid-cols-2">
                  {courses.map((c) => (
                    <label
                      key={c.id}
                      className={`flex min-w-0 cursor-pointer items-start gap-2 rounded-md px-2 py-2 text-[14.5px] ${
                        picked.includes(c.id) ? "bg-primary/15 font-semibold" : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={picked.includes(c.id)}
                        onChange={() => {
                          const next = picked.includes(c.id) ? picked.filter((x) => x !== c.id) : [...picked, c.id];
                          setPicked(next);
                          set("amount", next.length ? String(sumOf(next)) : "");
                        }}
                        className="mt-1 accent-[#F4B400]"
                      />
                      <span className="min-w-0">
                        {c.title} <span className="whitespace-nowrap text-muted-foreground">· {naira(Number(c.price))}</span>
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </fieldset>
          )}
          {form.item === "book" && (
            <>
              <label className="block">
                <span className="text-sm font-bold">Number of copies</span>
                <Input
                  id="tr-copies"
                  type="number"
                  min={1}
                  max={100}
                  value={form.copies}
                  onChange={(e) => {
                    set("copies", e.target.value);
                    set("amount", String(BOOK_PRICE * Math.max(1, Number(e.target.value) || 1)));
                  }}
                  className="mt-1 text-base"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-sm font-bold">Delivery address and any notes</span>
                <Textarea id="tr-delivery" rows={2} value={form.delivery} onChange={(e) => set("delivery", e.target.value)} className="mt-1 text-base" />
              </label>
            </>
          )}
          {form.item && form.item !== "book" && (
            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-bold">Who is this payment for?</legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {[
                  { value: false, label: "Just me" },
                  { value: true, label: "Other people (I am sponsoring them)" },
                ].map((o) => (
                  <label
                    key={o.label}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-3 text-[15px] ${
                      sponsor === o.value ? "border-primary bg-primary/10 font-semibold" : "border-input"
                    }`}
                  >
                    <input
                      type="radio"
                      name="tr-for"
                      checked={sponsor === o.value}
                      onChange={() => {
                        setSponsor(o.value);
                        if (chosen?.instalment) set("amount", String(chosen.amount * (o.value ? people.length : 1)));
                      }}
                      className="accent-[#F4B400]"
                    />
                    {o.label}
                  </label>
                ))}
              </div>
              {sponsor && (
                <div className="mt-3 space-y-3">
                  <label className="flex items-center gap-3">
                    <span className="text-sm font-bold">How many people are you paying for?</span>
                    <Input
                      id="tr-count"
                      type="number"
                      min={1}
                      max={20}
                      value={people.length}
                      onChange={(e) => setCount(Number(e.target.value))}
                      className="w-24 text-base"
                    />
                  </label>
                  <p className="text-[13px] text-muted-foreground">
                    Each person gets their own account, access and welcome email, so we need their name and email. You
                    can include yourself as one of them.
                  </p>
                  {people.map((person, i) => (
                    <div key={i} className="grid gap-2 rounded-xl border border-input p-3 sm:grid-cols-3 [&>*]:min-w-0">
                      <span className="text-sm font-bold sm:col-span-3">Person {i + 1}</span>
                      <Input aria-label={`Person ${i + 1} full name`} placeholder="Full name" value={person.name} onChange={(e) => setPerson(i, "name", e.target.value)} className="text-base" />
                      <Input aria-label={`Person ${i + 1} email`} type="email" placeholder="Email address" value={person.email} onChange={(e) => setPerson(i, "email", e.target.value)} className="text-base" />
                      <Input aria-label={`Person ${i + 1} phone`} type="tel" placeholder="Phone (optional)" value={person.phone} onChange={(e) => setPerson(i, "phone", e.target.value)} className="text-base" />
                    </div>
                  ))}
                </div>
              )}
            </fieldset>
          )}
          {(() => {
            const option = chosen;
            if (option?.instalment) {
              return (
                <label className="block">
                  <span className="text-sm font-bold">Amount you transferred (₦)</span>
                  <Input
                    id="tr-amount"
                    inputMode="numeric"
                    required
                    value={form.amount}
                    onChange={(e) => set("amount", e.target.value.replace(/[^\d]/g, ""))}
                    className="mt-1 text-base"
                  />
                  <span className="mt-1 block text-[12.5px] text-muted-foreground">
                    At least {naira(option.amount * count)}
                    {count > 1 ? ` (${naira(option.amount)} for each of ${count} people)` : ""}. You can pay more to
                    clear the balance early, up to {naira(option.max * count)}.
                  </span>
                </label>
              );
            }
            if (!form.item || !fixedAmount) return null;
            return (
              <div>
                <span className="text-sm font-bold">Amount to transfer</span>
                <p className="mt-1 flex h-10 items-center rounded-md bg-muted/60 px-3 text-base font-extrabold">
                  {naira(fixedAmount)}
                  {count > 1 && <span className="ml-2 text-sm font-semibold text-muted-foreground">for {count} people</span>}
                </p>
              </div>
            );
          })()}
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

import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import MainLayout from "@/components/layouts/MainLayout";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    category: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:9000";
      const response = await fetch(
        `${API_URL}/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );
      
      if (!response.ok) {
        throw new Error("Failed to send message");
      }
      
      setSubmitted(true);
    } catch (error) {
      console.error(error);
      alert("Failed to send message. Please try again or use the email link directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MainLayout>
      <section className="bg-[#F7F6F3] px-6 py-12 dark:bg-[#0F0F10] md:py-16">
        <div className="mx-auto max-w-6xl">
          <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-700 dark:text-primary">
            Contact us
          </span>
          <h1 className="mt-3 text-[clamp(32px,4.5vw,52px)] font-extrabold leading-tight text-foreground">
            Talk to the SOEA team
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
            Questions about the Hybrid Programme, a course, scholarships or a partnership? Send us
            a message, or reach us on WhatsApp. We reply within one working day.
          </p>
        </div>
      </section>

      <section className="bg-background px-6 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-1">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-amber-100 p-3 dark:bg-amber-950/40">
                    <Phone className="h-5 w-5 text-amber-800 dark:text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-bold text-foreground">Call or WhatsApp</h2>
                    <p className="text-[15px] text-muted-foreground">
                      <a href="https://wa.me/2347043757985" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">+234 704 375 7985</a>
                      <br />
                      <a href="https://wa.me/2348063191533" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">+234 806 319 1533</a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-amber-100 p-3 dark:bg-amber-950/40">
                    <Mail className="h-5 w-5 text-amber-800 dark:text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-bold text-foreground">Email</h2>
                    <a href="mailto:schoolofeventsafrica@gmail.com" className="text-[15px] text-muted-foreground hover:text-foreground">
                      schoolofeventsafrica@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-amber-100 p-3 dark:bg-amber-950/40">
                    <MapPin className="h-5 w-5 text-amber-800 dark:text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-bold text-foreground">Office</h2>
                    <p className="text-[15px] text-muted-foreground">Ayodele Okeowo Street, Gbagada, Lagos, Nigeria</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-amber-100 p-3 dark:bg-amber-950/40">
                    <Clock className="h-5 w-5 text-amber-800 dark:text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-bold text-foreground">Hours</h2>
                    <p className="text-[15px] text-muted-foreground">Monday to Friday, 9am to 6pm<br />Saturday, 10am to 4pm</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-primary bg-amber-50 p-5 dark:bg-amber-950/20">
                <p className="font-extrabold text-foreground">Ready to enrol?</p>
                <p className="mt-1 text-[15px] text-muted-foreground">
                  Intake 1 classes begin on 19 January 2027. You can enrol and pay online.
                </p>
                <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold">
                  <Link to="/join" className="rounded-full bg-primary px-4 py-2 text-primary-foreground">See the Hybrid Programme</Link>
                  <Link to="/free-class" className="rounded-full border border-foreground/60 px-4 py-2 text-foreground">Try the free class</Link>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-slate-600 dark:text-gray-300 mb-6">
                      Thank you,{" "}
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {form.firstName}
                      </span>
                      ! We've received your message and will get back to you
                      within 24 hours.
                    </p>
                    <Button
                      onClick={() => setSubmitted(false)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label
                          htmlFor="firstName"
                          className="text-base font-bold text-foreground"
                        >
                          First Name
                        </Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          placeholder="eg. Jane"
                          value={form.firstName}
                          onChange={handleChange}
                          required
                          className="h-14 border-gray-200 dark:border-white/10 bg-white dark:bg-[#0B0B0C] text-slate-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:border-yellow-400 focus:ring-yellow-400 text-base"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label
                          htmlFor="lastName"
                          className="text-base font-bold text-foreground"
                        >
                          Last Name
                        </Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          placeholder="eg. Olusegun"
                          value={form.lastName}
                          onChange={handleChange}
                          required
                          className="h-14 border-gray-200 dark:border-white/10 bg-white dark:bg-[#0B0B0C] text-slate-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:border-yellow-400 focus:ring-yellow-400 text-base"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="text-base font-bold text-foreground"
                      >
                        What's your phone number? (Optional)
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        placeholder="+234 805 250 6710"
                        value={form.phone}
                        onChange={handleChange}
                        className="h-14 border-gray-200 dark:border-white/10 bg-white dark:bg-[#0B0B0C] text-slate-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:border-yellow-400 focus:ring-yellow-400 text-base"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="text-base font-bold text-foreground"
                      >
                        Email
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="mail@mail.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="h-14 border-gray-200 dark:border-white/10 bg-white dark:bg-[#0B0B0C] text-slate-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:border-yellow-400 focus:ring-yellow-400 text-base"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="category"
                        className="text-base font-bold text-foreground"
                      >
                        How can we help?
                      </Label>
                      <select
                        id="category"
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        required
                        className="h-14 w-full rounded-md border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0B0B0C] px-3 py-2 text-base text-slate-900 dark:text-white focus:border-yellow-400 focus:ring-yellow-400 focus:outline-none"
                      >
                        <option value="" disabled>Select Category</option>
                        <option value="Hybrid Programme">Hybrid Programme</option>
                        <option value="Courses">Courses</option>
                        <option value="Scholarships">Scholarships</option>
                        <option value="Partnerships">Partnerships</option>
                        <option value="General Questions">General questions</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="message"
                        className="text-base font-bold text-foreground"
                      >
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Type your message here..."
                        value={form.message}
                        onChange={handleChange}
                        required
                        className="min-h-[120px] border-gray-200 dark:border-white/10 bg-white dark:bg-[#0B0B0C] text-slate-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:border-yellow-400 focus:ring-yellow-400 text-base"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-14 rounded-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-lg shadow-none"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center">
                          <span className="animate-spin h-5 w-5 border-2 border-black border-t-transparent rounded-full mr-2"></span>
                          Sending...
                        </span>
                      ) : (
                        "Send your message"
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

    </MainLayout>
  );
}

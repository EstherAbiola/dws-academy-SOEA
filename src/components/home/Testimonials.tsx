import { Star } from "lucide-react";
import Reveal from "./Reveal";
import type { Testimonial } from "@/api/testimonials";

const initialsOf = (name?: string) => {
  if (!name) return "";
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
};

const truncateWords = (text: string, maxWords: number) => {
  if (!text) return "";
  const words = text.split(/\s+/);
  if (words.length <= maxWords) return text;
  return words.slice(0, maxWords).join(" ") + "...";
};


const Testimonials = ({ testimonials }: { testimonials: Testimonial[] }) => {
  const safeTestimonials = Array.isArray(testimonials) ? testimonials : [];
  const shown = safeTestimonials;
  // No sample reviews: the section only appears once real ones are added in the admin dashboard.
  if (shown.length === 0) return null;

  return (
    <section id="testimonials" className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <div className="mb-10">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-700 dark:text-primary">
              Success stories
            </span>
            <h2 className="mt-3 text-[clamp(30px,4vw,46px)] font-extrabold text-foreground">
              Hear from our students
            </h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          {shown.length > 3 ? (
            <div className="overflow-hidden py-4 -mx-4 px-4 sm:-mx-8 sm:px-8">
              <div className="flex w-max gap-[22px] animate-marquee">
                {[...shown, ...shown].map((t, index) => (
                  <div
                    key={`${t.id}-${index}`}
                    className="w-[350px] shrink-0 rounded-2xl border border-border bg-[#F7F6F3] dark:bg-card p-7 transition-all duration-300 hover:shadow-lg"
                  >
                    <div className="mb-4 flex gap-0.5 text-primary">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5" fill="currentColor" />
                      ))}
                    </div>
                    <p className="mb-6 text-[15px] leading-relaxed text-foreground/85">
                      {truncateWords(t.content, 70)}
                    </p>
                    <div className="flex items-center gap-3 mt-auto">
                      {t.image ? (
                        <img
                          src={t.image}
                          alt={t.name}
                          className="h-10 w-10 shrink-0 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                          {initialsOf(t.name)}
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-bold text-foreground">
                          {t.name}
                        </div>
                        <div className="text-[12.5px] text-muted-foreground">
                          {[t.jobTitle, t.companyName].filter(Boolean).join(", ")}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-[22px] md:grid-cols-3">
              {shown.map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl border border-border bg-[#F7F6F3] dark:bg-card p-7 transition-all duration-300 hover:shadow-lg flex flex-col"
                >
                  <div className="mb-4 flex gap-0.5 text-primary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5" fill="currentColor" />
                    ))}
                  </div>
                  <p className="mb-6 text-[15px] leading-relaxed text-foreground/85 flex-grow">
                    {truncateWords(t.content, 70)}
                  </p>
                  <div className="flex items-center gap-3">
                    {t.image ? (
                      <img
                        src={t.image}
                        alt={t.name}
                        className="h-10 w-10 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                        {initialsOf(t.name)}
                      </div>
                    )}
                    <div>
                      <div className="text-sm font-bold text-foreground">
                        {t.name}
                      </div>
                      <div className="text-[12.5px] text-muted-foreground">
                        {[t.jobTitle, t.companyName].filter(Boolean).join(", ")}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;

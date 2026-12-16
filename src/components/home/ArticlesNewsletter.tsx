import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { errorMessage } from "@/lib/utils";
import { newsletterApi } from "@/api/newsletter";
import Reveal from "./Reveal";

// Latest article — swap for real posts once an articles data model exists.
const latest = {
  title: "A Love Note to the Person Who Wants to Become Better in 60 Days",
  desc: "I asked some people in my community what they wanted to accomplish in the next 60 days.",
  image:
    "https://substackcdn.com/image/fetch/w_1200,h_675,c_fill,f_jpg,q_auto:good,fl_progressive:steep,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F14ff1206-de4e-4178-9b6b-1425fda4a85c_1290x2293.jpeg",
  url: "https://adesuwaolanrewajudada.substack.com/p/a-love-note-to-the-person-who-wants",
};

const SUBSTACK = "https://adesuwaolanrewajudada.substack.com";

const ArticlesNewsletter = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const { message } = await newsletterApi.subscribe(email);
      toast({ title: message });
      setEmail("");
    } catch (err: unknown) {
      toast({ title: "Failed to subscribe", description: errorMessage(err), variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="insights" className="scroll-mt-24 bg-[#FFFBEF] dark:bg-[#111113] px-6 py-16 md:py-24">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-amber-700 dark:text-primary">
            Articles and newsletter
          </span>
          <h2 className="mt-3 text-[clamp(30px,4vw,46px)] font-extrabold leading-tight text-foreground">
            Where the industry thinks out loud
          </h2>
          <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-muted-foreground">
            Articles, case studies and interviews from the people building
            Africa's event industry, in your inbox.
          </p>
          <form onSubmit={handleSubmit} className="mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <Input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="h-12 flex-1 rounded-full border-foreground/15 bg-card px-5 text-base"
            />
            <Button type="submit" size="lg" disabled={isSubmitting} className="h-12">
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Subscribe"}
            </Button>
          </form>
          <a
            href={SUBSTACK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block border-b-2 border-primary text-sm font-bold text-foreground"
          >
            Read all articles on Substack →
          </a>
        </Reveal>

        <Reveal delay={100}>
          <a
            href={latest.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-3xl border border-primary/25 bg-card transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="aspect-video w-full overflow-hidden bg-muted">
              <img src={latest.image} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="p-7">
              <span className="text-[11.5px] font-extrabold uppercase tracking-[0.08em] text-amber-700 dark:text-primary">
                Latest article
              </span>
              <h3 className="mt-2 text-[21px] font-extrabold leading-snug text-foreground">
                {latest.title}
              </h3>
              <p className="mt-2 text-[15px] text-muted-foreground">{latest.desc}</p>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default ArticlesNewsletter;

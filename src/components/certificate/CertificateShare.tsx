import { Linkedin, MessageCircle } from "lucide-react";
import { linkedInAddUrl, whatsAppShareUrl, type ShareProps } from "@/lib/certificateShare";

/**
 * "Add to LinkedIn profile" and "Share on WhatsApp" for a certificate (Esther,
 * 28 December 2026). Both are plain links: LinkedIn opens its "Add licence or
 * certification" form already filled in, and WhatsApp opens with a message ready.
 * Nothing to connect and no accounts on our side.
 */
const CertificateShare = (props: ShareProps) => (
  <div className="flex flex-wrap items-center gap-2">
    <a
      href={linkedInAddUrl(props)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-md bg-[#0A66C2] px-4 py-2 text-sm font-semibold text-white hover:bg-[#004182]"
    >
      <Linkedin className="h-4 w-4" aria-hidden="true" /> Add to LinkedIn profile
    </a>
    <a
      href={whatsAppShareUrl(props)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" /> Share on WhatsApp
    </a>
  </div>
);

export default CertificateShare;

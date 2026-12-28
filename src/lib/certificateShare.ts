/**
 * Links for sharing a certificate: LinkedIn's "Add licence or certification" form,
 * already filled in, and a WhatsApp message. Plain links, nothing to connect.
 */
export const ORGANISATION_NAME = "School of Events Africa";

export function linkedInAddUrl({ name, certificateId, issuedAt, verifyUrl }: ShareProps): string {
  const issued = issuedAt ? new Date(issuedAt) : new Date();
  const params = new URLSearchParams({
    startTask: "CERTIFICATION_NAME",
    name,
    organizationName: ORGANISATION_NAME,
    issueYear: String(issued.getFullYear()),
    issueMonth: String(issued.getMonth() + 1),
    certUrl: verifyUrl,
    certId: certificateId,
  });
  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}

export function whatsAppShareUrl({ name, verifyUrl }: Pick<ShareProps, "name" | "verifyUrl">): string {
  const text = `I have earned my certificate in ${name} from ${ORGANISATION_NAME}. You can check it here: ${verifyUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export interface ShareProps {
  /** What the certificate is for: the course or programme name. */
  name: string;
  certificateId: string;
  issuedAt?: string;
  verifyUrl: string;
}


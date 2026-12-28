/**
 * A small side note beside every price or pay button, so the Paystack fee is never a
 * surprise, and so people outside Nigeria know how to pay (Esther, 28 December 2026).
 */
const PaystackFeeNote = ({ className = "" }: { className?: string }) => (
  <p className={`text-[12.5px] leading-snug text-muted-foreground ${className}`}>
    Paystack charges a small processing fee, which may be added at checkout. Prices are in Nigerian naira.
    Paying from outside Nigeria?{" "}
    <a
      href="https://wa.me/2349039483245?text=Hello%2C%20I%20would%20like%20to%20pay%20from%20outside%20Nigeria."
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-foreground underline underline-offset-2"
    >
      Message us on WhatsApp (+234 903 948 3245)
    </a>{" "}
    and we will help you pay.
  </p>
);

export default PaystackFeeNote;

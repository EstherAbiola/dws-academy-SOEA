/** A small side note beside every price or pay button, so the Paystack fee is never a surprise. */
const PaystackFeeNote = ({ className = "" }: { className?: string }) => (
  <p className={`text-[12.5px] leading-snug text-muted-foreground ${className}`}>
    Paystack charges a small processing fee, which may be added at checkout.
  </p>
);

export default PaystackFeeNote;

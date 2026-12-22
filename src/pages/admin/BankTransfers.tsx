import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { EmptyState } from "@/components/shared/EmptyState";
import { TableSkeleton } from "@/components/shared/SkeletonLoader";
import { transfersApi, type TransferClaim } from "@/api/transfers";
import { errorMessage } from "@/lib/utils";

const naira = (n: number) => `₦${Number(n).toLocaleString("en-NG")}`;
const STATUS: Record<TransferClaim["status"], { label: string; cls: string }> = {
  pending: { label: "Waiting for you", cls: "bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200" },
  approved: { label: "Approved", cls: "bg-green-100 text-green-900 dark:bg-green-500/20 dark:text-green-200" },
  rejected: { label: "Not confirmed", cls: "bg-muted text-muted-foreground" },
};

/**
 * Receipts from people who paid by bank transfer (from the Join page). Check the
 * money arrived, then Approve: the person is onboarded and emailed automatically.
 */
const BankTransfers = () => {
  const [claims, setClaims] = useState<TransferClaim[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [approving, setApproving] = useState<TransferClaim | null>(null);
  const [amount, setAmount] = useState("");
  const [rejecting, setRejecting] = useState<TransferClaim | null>(null);
  const [reason, setReason] = useState("");

  const load = useCallback(async () => {
    try {
      setClaims(await transfersApi.adminList());
    } catch (err) {
      toast.error(errorMessage(err, "Couldn't load bank transfers"));
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const approve = async () => {
    if (!approving) return;
    setBusy(approving.id);
    try {
      const res = await transfersApi.approve(approving.id, Number(amount.replace(/[^\d]/g, "")) || undefined);
      toast.success(res.message);
      setApproving(null);
      await load();
    } catch (err) {
      toast.error(errorMessage(err, "Couldn't approve this transfer"));
    } finally {
      setBusy(null);
    }
  };

  const reject = async () => {
    if (!rejecting) return;
    setBusy(rejecting.id);
    try {
      const res = await transfersApi.reject(rejecting.id, reason);
      toast.success(res.message);
      setRejecting(null);
      await load();
    } catch (err) {
      toast.error(errorMessage(err, "Couldn't update this transfer"));
    } finally {
      setBusy(null);
    }
  };

  const waiting = claims.filter((c) => c.status === "pending").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Bank transfers</h1>
        <p className="text-muted-foreground">
          People who paid by transfer and sent their receipt from the Join page. Open each receipt, check the money has
          arrived in the bank account, then approve: they are onboarded and emailed automatically.
          {waiting > 0 && <strong className="text-foreground"> {waiting} waiting for you.</strong>}
        </p>
      </div>

      {loading ? (
        <TableSkeleton rows={4} />
      ) : claims.length === 0 ? (
        <EmptyState title="No bank transfers yet" description="Receipts sent from the Join page will appear here." />
      ) : (
        <div className="grid gap-4">
          {claims.map((c) => (
            <Card key={c.id}>
              <CardContent className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
                <a
                  href={c.receiptUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-28 w-full shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted/40 text-sm font-semibold text-muted-foreground md:w-28"
                  title="Open the receipt"
                >
                  {/\.(png|jpe?g|webp|gif)(\?|$)/i.test(c.receiptUrl) ? (
                    <img src={c.receiptUrl} alt={`Receipt from ${c.name}`} className="h-full w-full object-cover" />
                  ) : (
                    <span>PDF receipt</span>
                  )}
                </a>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold">{c.name}</span>
                    <Badge className={STATUS[c.status].cls}>{STATUS[c.status].label}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground break-words">
                    {c.email} · {c.phone}
                  </p>
                  <p className="text-sm">
                    <strong>{naira(c.amount)}</strong> for {c.item}
                    {c.paidOn ? ` · paid ${new Date(c.paidOn).toLocaleDateString("en-GB")}` : ""} · sent{" "}
                    {new Date(c.createdAt).toLocaleDateString("en-GB")}
                  </p>
                  {c.deliveryDetails && <p className="text-sm">Deliver to: {c.deliveryDetails}</p>}
                  {c.people && c.people.length > 0 && (
                    <div className="text-sm">
                      <p className="font-semibold">Sponsored by {c.name}, for:</p>
                      <ul className="ml-4 list-disc">
                        {c.people.map((p) => (
                          <li key={p.email} className="break-words">
                            {p.name} · {p.email}
                            {p.phone ? ` · ${p.phone}` : ""}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {c.note && <p className="text-sm text-muted-foreground">“{c.note}”</p>}
                  {c.status === "rejected" && c.reviewNote && (
                    <p className="text-sm text-muted-foreground">Reason given: {c.reviewNote}</p>
                  )}
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <Button asChild variant="outline" size="sm">
                    <a href={c.receiptUrl} target="_blank" rel="noreferrer">View receipt</a>
                  </Button>
                  {c.status === "pending" && (
                    <>
                      <Button
                        size="sm"
                        disabled={busy === c.id}
                        onClick={() => {
                          setApproving(c);
                          setAmount(String(c.amount));
                        }}
                      >
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={busy === c.id}
                        onClick={() => {
                          setRejecting(c);
                          setReason("");
                        }}
                      >
                        Not confirmed
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={Boolean(approving)} onOpenChange={(o) => !o && setApproving(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve {approving?.name}'s transfer</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Only approve once you can see the money in the account.{" "}
            {approving?.people?.length
              ? `Each of the ${approving.people.length} people will get their own account, access and welcome email, and the sponsor will get a confirmation.`
              : `They will get access to ${approving?.item} and a welcome email straight away.`}
          </p>
          <label className="block">
            <span className="text-sm font-bold">Amount received (₦)</span>
            <Input id="approve-amount" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-1" />
          </label>
          <DialogFooter>
            <Button variant="outline" onClick={() => setApproving(null)}>Cancel</Button>
            <Button onClick={approve} disabled={busy === approving?.id}>Approve and onboard</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(rejecting)} onOpenChange={(o) => !o && setRejecting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Could not confirm {rejecting?.name}'s transfer</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            We will email them to say the payment could not be confirmed yet, with your reason, and ask them to get in
            touch.
          </p>
          <label className="block">
            <span className="text-sm font-bold">Reason (they will see this)</span>
            <Textarea id="reject-reason" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} className="mt-1" placeholder="For example: we could not find a transfer of this amount on that date." />
          </label>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejecting(null)}>Cancel</Button>
            <Button variant="destructive" onClick={reject} disabled={busy === rejecting?.id}>Send and mark as not confirmed</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BankTransfers;

import api from "./axios";

export interface BankDetails {
  bankName: string;
  accountNumber: string;
  accountName: string;
}

export interface TransferClaim {
  id: string;
  name: string;
  email: string;
  phone: string;
  payingFor: "programme" | "course" | "book";
  deliveryDetails?: string;
  /** Sponsored people; empty when the payer paid for themselves. */
  people?: { name: string; email: string; phone?: string }[];
  item: string;
  amount: number;
  paidOn: string | null;
  note: string;
  receiptUrl: string;
  status: "pending" | "approved" | "rejected";
  reviewNote: string;
  createdAt: string;
}

export const transfersApi = {
  bankDetails: (): Promise<BankDetails> => api.get("/api/transfers/bank-details").then((r) => r.data),
  submit: (form: FormData): Promise<{ message: string }> =>
    api.post("/api/transfers", form, { headers: { "Content-Type": "multipart/form-data" } }).then((r) => r.data),
  adminList: (): Promise<TransferClaim[]> => api.get("/api/transfers/admin").then((r) => r.data),
  approve: (id: string, amount?: number): Promise<{ message: string }> =>
    api.post(`/api/transfers/admin/${id}/approve`, amount ? { amount } : {}).then((r) => r.data),
  reject: (id: string, reason: string): Promise<{ message: string }> =>
    api.post(`/api/transfers/admin/${id}/reject`, { reason }).then((r) => r.data),
};

import api from "./axios";

export type FinderResult = "professional-year" | "hybrid-3-month";

export const finderApi = {
  /** Saves the email for marketing and emails the result. */
  send: (body: { name: string; email: string; result: FinderResult; modules: number[] }): Promise<{ message: string }> =>
    api.post("/api/finder", body).then((r) => r.data),
};

import { describe, expect, it } from "vitest";
import { finderOutcome } from "@/lib/courseFinder";
import { linkedInAddUrl, whatsAppShareUrl } from "@/lib/certificateShare";

describe("course finder", () => {
  it("recommends the 12-month programme for a year of learning and the ₦500k budget", () => {
    const o = finderOutcome({ stage: "business", goal: "clients", time: "long", learn: "hands-on", budget: "500" });
    expect(o.result).toBe("professional-year");
    expect(o.also).toBe("hybrid-3-month");
    expect(o.modules).toEqual([8, 7]);
    expect(o.why).toMatch(/^You already run an events business and want more paying clients\./);
  });

  it("recommends the 3-month programme for a focused 3 months and the ₦350k budget", () => {
    const o = finderOutcome({ stage: "new", goal: "plan", time: "short", learn: "online", budget: "350" });
    expect(o.result).toBe("hybrid-3-month");
    expect(o.modules).toEqual([2, 4]);
  });

  it("always ends on a hybrid programme, even with no answers", () => {
    expect(["professional-year", "hybrid-3-month"]).toContain(finderOutcome({}).result);
  });
});

describe("certificate sharing", () => {
  const props = {
    name: "Foundations of the Event Industry",
    certificateId: "SOEA-ABC123",
    issuedAt: "2026-12-20T10:00:00.000Z",
    verifyUrl: "https://schoolofeventsafrica.com/verify-certificate/SOEA-ABC123",
  };

  it("fills in LinkedIn's add-certification form", () => {
    const url = new URL(linkedInAddUrl(props));
    expect(url.origin + url.pathname).toBe("https://www.linkedin.com/profile/add");
    expect(url.searchParams.get("startTask")).toBe("CERTIFICATION_NAME");
    expect(url.searchParams.get("name")).toBe(props.name);
    expect(url.searchParams.get("organizationName")).toBe("School of Events Africa");
    expect(url.searchParams.get("issueYear")).toBe("2026");
    expect(url.searchParams.get("issueMonth")).toBe("12");
    expect(url.searchParams.get("certId")).toBe("SOEA-ABC123");
    expect(url.searchParams.get("certUrl")).toBe(props.verifyUrl);
  });

  it("opens WhatsApp with the message and the check link", () => {
    const text = decodeURIComponent(whatsAppShareUrl(props).split("text=")[1]);
    expect(text).toContain("Foundations of the Event Industry from School of Events Africa");
    expect(text).toContain(props.verifyUrl);
  });
});

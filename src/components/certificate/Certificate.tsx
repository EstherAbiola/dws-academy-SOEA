import { forwardRef, useState } from "react";

export interface CertificateProps {
  studentName: string;
  courseName: string;
  completionDate: string; // already formatted, e.g. "5 July 2026"
  /** Kept for older callers; the certificate no longer shows an instructor. */
  instructorName?: string;
  certificateId?: string;
  /** Kept for older callers; the certificate no longer prints the verify link. */
  verifyUrl?: string;
}

// Fixed landscape pixel size (A4 landscape ratio at 96dpi) so html2canvas captures
// the same layout whatever screen it is rendered on.
const WIDTH = 1123;
const HEIGHT = 794;

const CREAM = "#FBF6EA";
const YELLOW = "#F4B400";
const BLACK = "#0B0B0C";

/** The founder's signature, signed above her name (approved 17 December 2026). */
const FOUNDER = { name: "Adesuwa Olanrewaju-Dada", title: "Founder", signature: "/certificate-signature.png" };

/** The graduation cap from the SOEA logo, drawn as a shape so it prints sharply. */
function CapIcon() {
  return (
    <svg width="64" height="40" viewBox="0 0 64 40" aria-hidden="true">
      <polygon points="32,2 62,14 32,26 2,14" fill={BLACK} />
      <path d="M14 19 L14 30 Q32 40 50 30 L50 19 L32 26 Z" fill={BLACK} />
      <line x1="58" y1="15.5" x2="58" y2="30" stroke={BLACK} strokeWidth="2" />
      <circle cx="58" cy="31.5" r="2.4" fill={YELLOW} />
    </svg>
  );
}

/** The black "CERTIFIED" seal. */
function Seal() {
  return (
    <div
      style={{
        width: 118,
        height: 118,
        borderRadius: "50%",
        background: BLACK,
        border: `4px solid ${YELLOW}`,
        boxShadow: `0 0 0 3px ${BLACK}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#ffffff",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <span style={{ fontSize: 9, letterSpacing: 2.5, color: YELLOW, fontWeight: 700 }}>SOEA</span>
      <span style={{ fontSize: 15, letterSpacing: 2.5, fontWeight: 800, margin: "4px 0" }}>CERTIFIED</span>
      <span style={{ fontSize: 14, color: YELLOW }}>★ ★ ★</span>
    </div>
  );
}

const Certificate = forwardRef<HTMLDivElement, CertificateProps>(
  ({ studentName, courseName, completionDate, certificateId }, ref) => {
    const [hasSignature, setHasSignature] = useState(true);
    return (
      <div
        ref={ref}
        style={{
          width: WIDTH,
          height: HEIGHT,
          background: CREAM,
          fontFamily: "Georgia, 'Times New Roman', serif",
          color: BLACK,
          position: "relative",
          padding: 26,
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        {/* Yellow corner accents */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 190, height: 14, background: YELLOW }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 14, height: 190, background: YELLOW }} />
        <div style={{ position: "absolute", right: 0, bottom: 0, width: 190, height: 14, background: YELLOW }} />
        <div style={{ position: "absolute", right: 0, bottom: 0, width: 14, height: 190, background: YELLOW }} />

        <div
          style={{
            width: "100%",
            height: "100%",
            border: `2px solid ${BLACK}`,
            boxSizing: "border-box",
            padding: "34px 70px 30px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
          }}
        >
          <div style={{ position: "absolute", inset: 8, border: `1px solid ${YELLOW}`, pointerEvents: "none" }} />

          {/* Header */}
          <CapIcon />
          <p
            style={{
              margin: "8px 0 0",
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            School of Events Africa
          </p>
          <p
            style={{
              margin: "26px 0 0",
              fontSize: 46,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            Certificate of Completion
          </p>
          <p
            style={{
              margin: "16px 0 0",
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: 13,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#5c5546",
            }}
          >
            This certifies that
          </p>

          {/* Learner */}
          <p
            style={{
              margin: "18px 0 0",
              fontSize: 54,
              fontStyle: "italic",
              lineHeight: 1.15,
              textAlign: "center",
            }}
          >
            {/* A real bar, not a gradient, so the highlight sits in the same place in downloads. */}
            <span style={{ position: "relative", display: "inline-block", padding: "0 18px" }}>
              <span
                style={{ position: "absolute", left: 0, right: 0, bottom: "10%", height: "32%", background: YELLOW }}
              />
              <span style={{ position: "relative", display: "inline-block", lineHeight: 1, paddingBottom: 6 }}>
                {studentName}
              </span>
            </span>
          </p>
          <p
            style={{
              margin: "22px 0 0",
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: 15,
              color: "#3d382e",
            }}
          >
            has successfully completed
          </p>
          <p
            style={{
              margin: "8px 0 0",
              fontSize: 27,
              fontWeight: 700,
              textAlign: "center",
              maxWidth: 820,
              lineHeight: 1.25,
            }}
          >
            {courseName}
          </p>

          {/* Footer: date, seal, signature */}
          <div
            style={{
              marginTop: "auto",
              width: "100%",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
            }}
          >
            <div style={{ textAlign: "center", width: 250 }}>
              <p style={{ margin: 0, fontSize: 17, paddingBottom: 8, borderBottom: `1.5px solid ${BLACK}` }}>
                {completionDate}
              </p>
              <p
                style={{
                  margin: "7px 0 0",
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontSize: 11,
                  letterSpacing: 2.5,
                  fontWeight: 700,
                }}
              >
                DATE
              </p>
            </div>

            <Seal />

            <div style={{ textAlign: "center", width: 250 }}>
              <div
                style={{
                  height: 62,
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  borderBottom: `1.5px solid ${BLACK}`,
                  paddingBottom: 4,
                }}
              >
                {hasSignature && (
                  <img
                    src={FOUNDER.signature}
                    alt=""
                    crossOrigin="anonymous"
                    onError={() => setHasSignature(false)}
                    style={{ maxHeight: 58, maxWidth: 220, objectFit: "contain" }}
                  />
                )}
              </div>
              <p style={{ margin: "7px 0 0", fontSize: 15, fontWeight: 700 }}>{FOUNDER.name}</p>
              <p
                style={{
                  margin: "2px 0 0",
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontSize: 11,
                  letterSpacing: 2.5,
                  fontWeight: 700,
                  textTransform: "uppercase",
                }}
              >
                {FOUNDER.title}
              </p>
            </div>
          </div>

          {certificateId && (
            <p
              style={{
                margin: "16px 0 0",
                fontFamily: "Arial, Helvetica, sans-serif",
                fontSize: 11,
                letterSpacing: 1.5,
                color: "#6f6857",
              }}
            >
              Certificate ID: {certificateId}
            </p>
          )}
        </div>
      </div>
    );
  },
);

Certificate.displayName = "Certificate";

export default Certificate;

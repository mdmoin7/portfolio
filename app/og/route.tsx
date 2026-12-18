import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "76px 88px",
          background: "linear-gradient(135deg, #101a32 0%, #17294a 58%, #263b60 100%)",
          color: "#f9f7f7",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 38 }}>
          <div style={{ width: 12, height: 12, borderRadius: 20, background: "#3f72af" }} />
          <div style={{ fontSize: 23, letterSpacing: 5, color: "#acbac4" }}>
            SOFTWARE ENGINEERING · CORPORATE TRAINING
          </div>
        </div>
        <div style={{ fontSize: 78, fontWeight: 700, letterSpacing: -3, lineHeight: 1.08 }}>
          Mohammad Moin
        </div>
        <div style={{ width: 120, height: 5, background: "#3f72af", marginTop: 34, marginBottom: 28 }} />
        <div style={{ fontSize: 34, lineHeight: 1.35, color: "#dbe2ef", maxWidth: 960 }}>
          Independent Software Engineering Consultant
        </div>
        <div style={{ fontSize: 34, lineHeight: 1.35, color: "#dbe2ef" }}>
          & Corporate Technology Trainer
        </div>
        <div style={{ display: "flex", marginTop: 52, fontSize: 23, color: "#acbac4" }}>
          React · Angular · Node.js · TypeScript · Engineering Enablement
        </div>
        <div style={{ position: "absolute", right: 88, bottom: 54, fontSize: 20, color: "#acbac4" }}>
          mohammadmoin.vercel.app
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  const markBase64 = readFileSync(join(process.cwd(), "public/brand/mark-green.png")).toString(
    "base64"
  );
  const markSrc = `data:image/png;base64,${markBase64}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          backgroundColor: "#ffffff",
          backgroundImage:
            "radial-gradient(ellipse 55% 60% at 75% 15%, rgba(22,93,49,0.14), transparent 60%), radial-gradient(ellipse 45% 50% at 10% 100%, rgba(22,93,49,0.08), transparent 65%)",
          padding: "90px",
          position: "relative",
        }}
      >
        <svg width="200" height="1" style={{ position: "absolute", top: 90, left: 90 }}>
          <line x1="0" y1="0.5" x2="200" y2="0.5" stroke="#165d31" strokeWidth="1" />
        </svg>
        <img
          src={markSrc}
          width={148}
          height={132}
          alt=""
          style={{ position: "absolute", top: 70, right: 80, padding: 14, width: 148, height: 132, backgroundColor: "#ffffff" }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: "#165d31",
              boxShadow: "0 0 30px 6px rgba(22,93,49,0.35)",
            }}
          />
          <div
            style={{
              color: "#165d31",
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            Izentova Solutions
          </div>
        </div>
        <div
          style={{
            marginTop: 40,
            color: "#171b18",
            fontSize: 100,
            fontWeight: 600,
            letterSpacing: -2,
          }}
        >
          IZENTOVA
        </div>
        <div style={{ marginTop: 20, color: "#165d31", fontSize: 30 }}>
          Technology Solutions. Practical Execution.
        </div>
      </div>
    ),
    { ...size }
  );
}

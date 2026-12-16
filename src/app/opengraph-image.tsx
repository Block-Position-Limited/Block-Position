import { ImageResponse } from "next/og";
import { LOGO } from "@/components/brand/logo-data";
import { company } from "@/content/company";

export const alt = `${company.name}: ${company.proposition}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const { width, height, wmX, wmY } = LOGO.horizontal;
  const scale = 1.6;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0D3B3F",
          backgroundImage:
            "linear-gradient(rgba(166,173,181,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(166,173,181,0.07) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          color: "#FFFFFF",
        }}
      >
        <svg width={width * scale} height={height * scale} viewBox={`0 0 ${width} ${height}`}>
          <path fill="#FFFFFF" d={LOGO.markBody} />
          <path fill="#E8612C" d={LOGO.markAccent} />
          <path fill="#FFFFFF" transform={`translate(${wmX} ${wmY})`} d={LOGO.wordmark} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, lineHeight: 1.05, letterSpacing: -2 }}>{company.heroHeadline[0]}</div>
          <div style={{ fontSize: 68, lineHeight: 1.05, letterSpacing: -2, color: "#B5CACC" }}>{company.heroHeadline[1]}</div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 36, fontSize: 24, color: "#E8612C", letterSpacing: 4, textTransform: "uppercase" }}>
            <div style={{ width: 14, height: 14, background: "#E8612C", marginRight: 16 }} />
            {company.proposition}
          </div>
        </div>
      </div>
    ),
    size,
  );
}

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
          background: "#0B1119",
          backgroundImage:
            "linear-gradient(rgba(166,173,181,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(166,173,181,0.07) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          color: "#F3F2EE",
        }}
      >
        <svg width={width * scale} height={height * scale} viewBox={`0 0 ${width} ${height}`}>
          <path fill="#F3F2EE" d={LOGO.markBody} />
          <path fill="#899780" d={LOGO.markAccent} />
          <path fill="#F3F2EE" transform={`translate(${wmX} ${wmY})`} d={LOGO.wordmark} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, lineHeight: 1.05, letterSpacing: -2 }}>{company.heroHeadline[0]}</div>
          <div style={{ fontSize: 68, lineHeight: 1.05, letterSpacing: -2, color: "#A6ADB5" }}>{company.heroHeadline[1]}</div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 36, fontSize: 24, color: "#899780", letterSpacing: 4, textTransform: "uppercase" }}>
            <div style={{ width: 14, height: 14, background: "#899780", marginRight: 16 }} />
            {company.proposition}
          </div>
        </div>
      </div>
    ),
    size,
  );
}

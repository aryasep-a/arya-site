import { ImageResponse } from "next/og";

export const alt = "Arya Septian Anggara — Independent Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 76, background: "#f2f3f5", color: "#1c2430", fontFamily: "Arial" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#667181", letterSpacing: 3 }}>
        <span>ARYA / PORTFOLIO</span><span>TANGERANG, ID</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, lineHeight: 0.98, letterSpacing: -5 }}>
        <span>ARYA SEPTIAN</span>
        <span style={{ color: "#586b8a" }}>ANGGARA.</span>
      </div>
      <div style={{ display: "flex", fontSize: 25, color: "#667181" }}>INDEPENDENT DEVELOPER · KAWI · WEB ENGINEERING</div>
    </div>,
    size
  );
}

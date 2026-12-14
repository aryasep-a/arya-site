import { ImageResponse } from "next/og";

export const alt = "Arya Septian Anggara — Independent Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 72, background: "#0E0E0C", color: "#EDEAE2", fontFamily: "Arial" }}>
      <div style={{ display: "flex", fontSize: 22, color: "#FF5B1F", letterSpacing: 4 }}>ARYA / OPERATOR CONSOLE</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 88, fontWeight: 800, lineHeight: 0.92, letterSpacing: -5 }}>
        <span>ARYA SEPTIAN</span>
        <span style={{ color: "#FF5B1F" }}>ANGGARA.</span>
      </div>
      <div style={{ display: "flex", fontSize: 22, color: "#8F8B80" }}>AI SYSTEMS / BOTS / BACKEND / WEB · TANGERANG, ID</div>
    </div>,
    size,
  );
}

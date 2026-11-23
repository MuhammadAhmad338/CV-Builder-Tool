import { ImageResponse } from "next/og";

export const alt = "CVBuilder Tool — Free professional CV builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ height: "100%", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #f8f7ff 0%, #ffffff 50%, #eeecff 100%)", fontFamily: "Arial", color: "#172033" }}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: 80 }}><div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 76, height: 76, borderRadius: 20, background: "#4f46e5", color: "white", fontSize: 38, fontWeight: 700, marginBottom: 32 }}>C</div><div style={{ fontSize: 74, fontWeight: 700, letterSpacing: -3 }}>Build a CV that opens doors.</div><div style={{ fontSize: 28, color: "#697386", marginTop: 22 }}>Professional templates · Real-time editing · Instant PDF downloads</div><div style={{ fontSize: 24, color: "#4f46e5", fontWeight: 700, marginTop: 38 }}>CVBUILDER TOOL</div></div></div>, size);
}

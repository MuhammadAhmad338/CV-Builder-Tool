import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary } from "@/lib/dictionaries";
import { cvLocale, hasLocale } from "@/lib/i18n";

export const alt = "CVBuilder Tool — Free professional CV builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const icon = `data:image/svg+xml;base64,${await readFile(join(process.cwd(), "app/icon.svg"), "base64")}`;
  // The bundled OG font is Latin-only, so Chinese, Hindi and Arabic pages share the English card.
  const { meta } = await getDictionary(cvLocale(hasLocale(lang) ? lang : "en"));
  return new ImageResponse(<div style={{ height: "100%", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #f8f7ff 0%, #ffffff 50%, #eeecff 100%)", fontFamily: "Arial", color: "#172033" }}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: 80 }}><img src={icon} alt="" width={96} height={96} style={{ marginBottom: 32 }} /><div style={{ fontSize: 74, fontWeight: 700, letterSpacing: -3 }}>{meta.ogHeadline}</div><div style={{ fontSize: 28, color: "#697386", marginTop: 22 }}>{meta.ogTagline}</div><div style={{ fontSize: 24, color: "#1d4ed8", fontWeight: 700, marginTop: 38 }}>CVBUILDER TOOL</div></div></div>, size);
}

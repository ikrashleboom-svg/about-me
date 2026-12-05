import { ImageResponse } from "next/og";
import { languages } from "@/lib/i18n";

// Preview card for links shared in messengers and social networks.
// Latin text only: the default font of ImageResponse has no Cyrillic glyphs.

export const alt = "Azimbek Amandykov — Software Engineering student at Astana IT University";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Prerender one image per language at build time.
export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f7f5f0",
          color: "#1c1b19",
          borderTop: "16px solid #a8361f",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="7" fill="#a8361f" />
            <path
              fill="#fff"
              fillRule="evenodd"
              d="M16 6.5 24.5 25.5h-3.8l-1.7-4.2h-6l-1.7 4.2H7.5Zm0 7.2-1.9 4.7h3.8Z"
            />
          </svg>
          <div style={{ fontSize: 30, color: "#5e5a53" }}>about-me-eight-theta.vercel.app</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 84, lineHeight: 1.1, color: "#a8361f" }}>
            Azimbek Amandykov
          </div>
          <div style={{ fontSize: 40, lineHeight: 1.3 }}>
            Software Engineering student at Astana IT University
          </div>
        </div>
        <div style={{ fontSize: 30, color: "#5e5a53" }}>
          Web development · Java · AI-assisted development with Claude Code
        </div>
      </div>
    ),
    size,
  );
}

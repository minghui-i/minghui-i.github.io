import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = "Minghui Zhang, computer engineering student at Penn";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#fafafa",
          color: "#171717",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#1d4ed8" }}>
          minghui-i.github.io
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: -1 }}>
            {profile.name}
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 32,
              lineHeight: 1.4,
              color: "#525252",
              maxWidth: 900,
            }}
          >
            {profile.intro}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}

import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

export function createOgImage(title: string, description: string) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        backgroundColor: "#f6f4ef",
        color: "#191c1a",
        fontFamily: "Arial, sans-serif",
        border: "18px solid #d5d3cc",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            display: "flex",
            width: 54,
            height: 54,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 14,
            backgroundColor: "#191c1a",
            color: "#fffefa",
            fontSize: 20,
            fontWeight: 700,
          }}
        >
          {profile.initials}
        </div>
        <div style={{ color: "#191c1a", fontSize: 23, letterSpacing: 2 }}>
          {profile.name}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            maxWidth: 1000,
            fontSize: title.length > 42 ? 58 : 72,
            lineHeight: 1.1,
            fontWeight: 700,
            letterSpacing: -2,
          }}
        >
          {title}
        </div>
        <div
          style={{
            maxWidth: 940,
            color: "#555a56",
            fontSize: 29,
            lineHeight: 1.35,
          }}
        >
          {description}
        </div>
      </div>
      <div style={{ color: "#191c1a", fontSize: 20, letterSpacing: 3 }}>
        {profile.title.toUpperCase()}
      </div>
    </div>,
    ogImageSize
  );
}

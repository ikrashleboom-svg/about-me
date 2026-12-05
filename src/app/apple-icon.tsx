import { ImageResponse } from "next/og";

// Home screen icon for iOS: the same monogram as icon.svg, without rounded
// corners (iOS applies its own mask).

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#a8361f",
        }}
      >
        <svg width="150" height="150" viewBox="0 0 32 32">
          <path
            fill="#fff"
            fillRule="evenodd"
            d="M16 6.5 24.5 25.5h-3.8l-1.7-4.2h-6l-1.7 4.2H7.5Zm0 7.2-1.9 4.7h3.8Z"
          />
        </svg>
      </div>
    ),
    size,
  );
}

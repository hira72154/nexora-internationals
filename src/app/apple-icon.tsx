import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A172D",
          borderRadius: 36,
          border: "4px solid #155799",
        }}
      >
        <div
          style={{
            fontSize: 88,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1,
          }}
        >
          N
        </div>
        <div
          style={{
            marginTop: 8,
            width: 56,
            height: 6,
            borderRadius: 3,
            background: "#38BDF8",
          }}
        />
      </div>
    ),
    { ...size }
  );
}

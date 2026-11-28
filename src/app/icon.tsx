import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B192C",
          borderRadius: 7,
          border: "1.5px solid #38BDF8",
        }}
      >
        <div
          style={{
            fontSize: 18,
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "-0.04em",
          }}
        >
          N
        </div>
      </div>
    ),
    { ...size }
  );
}

import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, rgba(107,66,38,1) 0%, rgba(82,54,35,1) 100%)",
          color: "#f7f1ea",
          borderRadius: "14px",
          border: "2px solid rgba(247,241,234,0.22)",
          fontFamily: "Georgia, serif",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: "0.08em",
        }}
      >
        BR
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "3px solid #E4B457",
        borderRadius: 14,
        background: "#C5271D",
        color: "#F3DBA4",
        fontSize: 34,
        fontWeight: 900,
      }}
    >
      开
    </div>,
    size,
  );
}

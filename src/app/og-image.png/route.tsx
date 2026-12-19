import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0D1B2A", color: "#E9B44C", fontSize: 64 }}>
        Test
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

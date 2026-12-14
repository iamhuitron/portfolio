import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0D0C0A",
          color: "#FAF8F5",
          padding: "56px 64px",
          border: "1px solid #262420",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #262420",
            paddingBottom: "24px",
          }}
        >
          <span
            style={{
              fontSize: 22,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#B89758",
              fontFamily: "monospace",
            }}
          >
            @iamhuitron · PORTFOLIO
          </span>
          <span
            style={{
              fontSize: 20,
              color: "#D4B87A",
              backgroundColor: "#141210",
              border: "1px solid #B89758",
              padding: "8px 18px",
              borderRadius: "4px",
              fontFamily: "monospace",
            }}
          >
            Google Student Ambassador 2026 · UNAM
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#FAF8F5",
              fontFamily: "serif",
            }}
          >
            Ian Miguel Delgado
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#D4B87A",
              lineHeight: 1.25,
              fontFamily: "sans-serif",
            }}
          >
            Full-Stack &amp; Frontend Software Engineer building reliable web,
            FinTech, and data products.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #262420",
            paddingTop: "24px",
            fontSize: 20,
            color: "#B0ABA0",
            fontFamily: "monospace",
          }}
        >
          <span>Next.js · TypeScript · React Native · Python · DuckDB</span>
          <span style={{ color: "#B89758" }}>iamhuitron.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}

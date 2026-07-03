import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Dynamic params
    const hasTitle = searchParams.has("title");
    const title = hasTitle
      ? searchParams.get("title")?.slice(0, 100)
      : "TechKeySeller - Automate Your Marketplace Operations";

    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#0f172a", // slate-900
            padding: "40px",
            fontFamily: "sans-serif",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "40px",
            }}
          >
            <div
              style={{
                fontSize: 60,
                fontWeight: 900,
                color: "#10b981", // emerald-500 / primary
                letterSpacing: "-0.02em",
              }}
            >
              TechKeySeller
            </div>
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: "white",
              textAlign: "center",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "60px",
              fontSize: 24,
              color: "#94a3b8", // slate-400
              fontWeight: 500,
            }}
          >
            E-commerce Automation for Indian Sellers
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (e: any) {
    console.log(`${e.message}`);
    return new Response(`Failed to generate the image`, {
      status: 500,
    });
  }
}

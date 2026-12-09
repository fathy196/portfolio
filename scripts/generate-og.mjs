// Regenerates public/og.png (social preview image). Run: node scripts/generate-og.mjs
// Matches the site: paper background with the headline on the left, and the navy
// "Try the projects yourself" stage with a browser frame showing PlanGo on the right.
import { readFile, writeFile } from "node:fs/promises";
import { createElement as h } from "react";
import { ImageResponse } from "next/dist/compiled/@vercel/og/index.node.js";

const c = {
  paper: "#F3F5F7",
  ink: "#1B2230",
  muted: "#5C6675",
  teal: "#0E7C6B",
  stage: "#182038",
  stageText: "#E6E9F2",
  stageMuted: "#9AA3BC",
  frame: "#0E1426",
  frameLine: "#2A3557",
};

// Satori needs TTF/OTF, so ask Google Fonts for static TTF instances.
async function googleFont(family, axes) {
  const url = `https://fonts.googleapis.com/css2?family=${family}:${axes}&display=swap`;
  // An old user agent makes Google Fonts answer with TTF files instead of WOFF2.
  const css = await (await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 6.1)" } })).text();
  const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!src) throw new Error(`No TTF found for ${family}`);
  return (await fetch(src)).arrayBuffer();
}

const [display, body, bodyMedium] = await Promise.all([
  // Google serves static instances only at named widths (75 or 100); 100 reads closest to the site's 85.
  googleFont("Bricolage+Grotesque", "opsz,wdth,wght@96,100,700"),
  googleFont("Public+Sans", "wght@400"),
  googleFont("Public+Sans", "wght@600"),
]);
const shot = `data:image/jpeg;base64,${(await readFile("scripts/assets/plan-go.jpg")).toString("base64")}`;

const image = new ImageResponse(
  h(
    "div",
    { style: { width: "100%", height: "100%", display: "flex", background: c.paper, fontFamily: "Public Sans" } },
    // left: who and what
    h(
      "div",
      { style: { width: 640, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 56px 56px 64px" } },
      h(
        "div",
        { style: { display: "flex", alignItems: "center", gap: 14, fontSize: 26, fontWeight: 600, color: c.ink } },
        h(
          "div",
          {
            style: {
              width: 48, height: 48, borderRadius: 12, background: c.ink, color: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Bricolage Grotesque", fontSize: 22,
            },
          },
          "FA",
        ),
        "Fathy Abdelkader",
      ),
      h(
        "div",
        {
          style: {
            fontFamily: "Bricolage Grotesque", fontSize: 58, lineHeight: 1.02, letterSpacing: -1.5,
            color: c.ink, display: "flex",
          },
        },
        "I build the backend that books, prices, pays and ships.",
      ),
      h(
        "div",
        { style: { display: "flex", flexDirection: "column", gap: 6, fontSize: 24, color: c.muted } },
        h("div", { style: { color: c.teal, fontWeight: 600 } }, "Laravel and PHP backend developer"),
        h("div", null, "Egypt, building products for the Saudi market"),
      ),
    ),
    // right: the project stage
    h(
      "div",
      {
        style: {
          flex: 1, display: "flex", flexDirection: "column", justifyContent: "center",
          backgroundColor: c.stage,
          backgroundImage: "radial-gradient(500px 300px at 80% 0%, rgba(120,140,220,0.28), rgba(24,32,56,0) 70%)",
          padding: "0 0 0 48px", position: "relative",
        },
      },
      h(
        "div",
        { style: { color: c.stageMuted, fontSize: 22, marginBottom: 18, display: "flex" } },
        "Try the live projects on the site",
      ),
      h(
        "div",
        {
          style: {
            width: 600, display: "flex", flexDirection: "column", background: c.frame,
            border: `1px solid ${c.frameLine}`, borderRight: "0", borderRadius: "14px 0 0 14px", overflow: "hidden",
            boxShadow: "0 30px 60px -20px rgba(0,0,0,0.6)",
          },
        },
        h(
          "div",
          { style: { display: "flex", padding: "10px 12px", borderBottom: `1px solid ${c.frameLine}` } },
          h(
            "div",
            {
              style: {
                display: "flex", alignItems: "center", height: 30, padding: "0 12px", borderRadius: 8,
                background: "#1C2542", color: c.stageText, fontSize: 16, width: "100%",
              },
            },
            "plango.sa",
          ),
        ),
        h("img", { src: shot, width: 600, height: 375, style: { objectFit: "cover", objectPosition: "top" } }),
      ),
    ),
  ),
  {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Bricolage Grotesque", data: display, weight: 700, style: "normal" },
      { name: "Public Sans", data: body, weight: 400, style: "normal" },
      { name: "Public Sans", data: bodyMedium, weight: 600, style: "normal" },
    ],
  },
);

await writeFile("public/og.png", Buffer.from(await image.arrayBuffer()));
console.log("wrote public/og.png");

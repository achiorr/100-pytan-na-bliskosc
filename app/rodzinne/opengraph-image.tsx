import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Rodzinne Stopklatki — Małe rozmowy, wielkie rzeczy. Gra dla rodzin z dziećmi 6–12 lat";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const decks = [
  { light: "#FFE4D1", dark: "#D9572B" },
  { light: "#DDF1CF", dark: "#3E8E3B" },
  { light: "#CFF0EE", dark: "#0B8389" },
  { light: "#FFF0C2", dark: "#F2B01E" },
  { light: "#FFDCE4", dark: "#D9365A" },
  { light: "#DFE4FF", dark: "#34449E" },
];

export default async function Image() {
  const root = process.cwd();
  const [playfair, montserrat, ...illos] = await Promise.all([
    readFile(join(root, "assets/fonts/PlayfairDisplay-Bold.ttf")),
    readFile(join(root, "assets/fonts/Montserrat-SemiBold.ttf")),
    ...[1, 2, 3, 4, 5, 6].map((n) => readFile(join(root, `assets/og/talia-${n}.png`))),
  ]);
  const src = (b: Buffer) => `data:image/png;base64,${b.toString("base64")}`;

  // Kółka z ilustracjami talii wokół telefonu (prawa strona kadru).
  const ring = [
    { x: 760, y: 40, s: 120 },
    { x: 1040, y: 70, s: 120 },
    { x: 700, y: 250, s: 110 },
    { x: 1070, y: 270, s: 110 },
    { x: 760, y: 450, s: 120 },
    { x: 1040, y: 460, s: 120 },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FEFCF7",
          position: "relative",
          fontFamily: "Montserrat",
          color: "#2A3152",
        }}
      >
        {/* Lewa strona: nazwa i podtytuł */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 80,
            width: 680,
          }}
        >
          <div style={{ fontSize: 22, letterSpacing: 4, color: "#AB1544", textTransform: "uppercase" }}>
            Szczęśliwi Razem
          </div>
          <div style={{ fontFamily: "Playfair", fontSize: 78, lineHeight: 1.05, marginTop: 18 }}>
            Rodzinne Stopklatki
          </div>
          <div style={{ fontFamily: "Playfair", fontSize: 36, color: "#AB1544", marginTop: 18 }}>
            Małe rozmowy, wielkie rzeczy.
          </div>
          <div style={{ fontSize: 23, marginTop: 34, color: "rgba(42,49,82,0.8)" }}>
            6 talii · 860 pytań · 6 przewodników dla rodziców
          </div>
          <div style={{ fontSize: 23, marginTop: 8, color: "rgba(42,49,82,0.8)" }}>
            Dla rodzin z dziećmi w wieku 6–12 lat
          </div>
        </div>

        {/* Prawa strona: ilustracje talii i telefon */}
        {ring.map((r, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: r.x,
              top: r.y,
              width: r.s,
              height: r.s,
              borderRadius: 999,
              background: decks[i].light,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img src={src(illos[i])} width={r.s * 0.72} style={{ borderRadius: 999 }} />
          </div>
        ))}

        <div
          style={{
            position: "absolute",
            left: 830,
            top: 75,
            width: 270,
            height: 480,
            borderRadius: 40,
            background: "#2A3152",
            padding: 10,
            display: "flex",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 32,
              background: decks[0].light,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              overflow: "hidden",
            }}
          >
            <div style={{ fontSize: 11, letterSpacing: 3, color: "#8E2E0F", marginTop: 26 }}>RODZINNE STOPKLATKI</div>
            <div style={{ fontSize: 20, color: "#8E2E0F", marginTop: 10 }}>Nasza wioska</div>
            <div
              style={{
                fontSize: 22,
                textAlign: "center",
                marginTop: 26,
                padding: "0 22px",
                lineHeight: 1.25,
              }}
            >
              W naszej kuchni otwiera się restauracja dla smoków. Co podajemy na śniadanie?
            </div>
            <div
              style={{
                marginTop: "auto",
                width: "100%",
                height: 150,
                background: decks[0].dark,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 104,
                  height: 104,
                  borderRadius: 999,
                  background: "#FBF8F3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img src={src(illos[0])} width={78} />
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Playfair", data: playfair, weight: 700, style: "normal" },
        { name: "Montserrat", data: montserrat, weight: 600, style: "normal" },
      ],
    }
  );
}

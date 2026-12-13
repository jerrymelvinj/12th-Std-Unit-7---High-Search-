/**
 * Google Fonts (Noto Serif Tamil + Plus Jakarta Sans), self-hosted from
 * public/fonts so renders never depend on a network fetch at render time.
 * Both are variable fonts, so a single file covers every weight (100–900).
 * Files are the official woff2 subsets served by fonts.gstatic.com (OFL).
 */
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const TAMIL_FONT = "'Noto Serif Tamil', serif";
export const SANS_FONT = "'Plus Jakarta Sans', sans-serif";

const LATIN_RANGE =
  "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";
const TAMIL_RANGE = "U+0964-0965, U+0B82-0BFA, U+200C-200D, U+20B9, U+25CC";

export const fontsReady = Promise.all([
  loadFont({
    family: "Noto Serif Tamil",
    url: staticFile("fonts/NotoSerifTamil-tamil.woff2"),
    weight: "100 900",
    unicodeRange: TAMIL_RANGE,
  }),
  loadFont({
    family: "Noto Serif Tamil",
    url: staticFile("fonts/NotoSerifTamil-latin.woff2"),
    weight: "100 900",
    unicodeRange: LATIN_RANGE,
  }),
  loadFont({
    family: "Plus Jakarta Sans",
    url: staticFile("fonts/PlusJakartaSans-latin.woff2"),
    weight: "200 800",
    style: "normal",
  }),
  loadFont({
    family: "Plus Jakarta Sans",
    url: staticFile("fonts/PlusJakartaSans-latin-italic.woff2"),
    weight: "200 800",
    style: "italic",
  }),
]);

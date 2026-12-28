import localFont from "next/font/local";

export const manrope = localFont({
  src: "./fonts/manrope.woff2",
  weight: "200 800",
  variable: "--f-head",
  display: "swap",
});
export const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "100 900",
  variable: "--f-body",
  display: "swap",
});

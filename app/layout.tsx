import "./globals.css";
import { Noto_Naskh_Arabic } from "next/font/google";

const noto = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={noto.className}>
        {children}
      </body>
    </html>
  );
}

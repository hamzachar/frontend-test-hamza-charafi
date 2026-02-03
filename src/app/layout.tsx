import { Inter } from "next/font/google";
import StyledComponentsRegistry from "@/lib/registry";
import { ThemeWrapper } from "@/lib/ThemeWrapper";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Les Echos - Newsletters",
  description: "Découvrez nos newsletters",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <StyledComponentsRegistry>
          <ThemeWrapper>{children}</ThemeWrapper>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}

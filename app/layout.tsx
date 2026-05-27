import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mulheres Conectadas | Inclusão Digital Feminina",
  description:
    "Projeto social da UNINASSAU Boa Viagem para inclusão digital feminina, Pacote Office e navegação segura na internet.",
  keywords: [
    "inclusão digital feminina",
    "Mulheres Conectadas",
    "tecnologia",
    "segurança digital",
    "UNINASSAU",
  ],
  openGraph: {
    title: "Mulheres Conectadas",
    description:
      "Introdução à Tecnologia, Pacote Office e Navegação Segura na Internet.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${jakarta.variable} ${lora.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

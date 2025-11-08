import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aurora",
  description: "Gestão de Projeto Semestral Universitário",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={montserrat.variable}>
      <body className="bg-[#F8F3FB]">
        {children}

        {/* ✨ Toaster global Aurora */}
        <Toaster
          position="bottom-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: "linear-gradient(90deg, #6B217E, #9B4ACB)",
              color: "#fff",
              fontWeight: 600,
              borderRadius: "16px",
              padding: "16px 22px",
              fontSize: "15px",
              fontFamily: "var(--font-montserrat)",
              boxShadow: "0 8px 20px rgba(107, 33, 126, 0.45)",
              animation: "fadeIn 0.4s ease-in-out",
            },
            success: {
              icon: "💜",
              style: {
                background: "linear-gradient(90deg, #6B217E, #A36FDB)",
                color: "#fff",
                boxShadow: "0 0 20px rgba(155, 74, 203, 0.6)",
              },
            },
            error: {
              icon: "⚠️",
              style: {
                background: "linear-gradient(90deg, #E94E77, #F9A1BC)",
              },
            },
          }}
        />
      </body>
    </html>
  );
}
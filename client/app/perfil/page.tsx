"use client";
import { useEffect, useState } from "react";
import PageDesktop from "./page-desktop";
import PageMobile from "./page-mobile";

export default function Page() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile ? <PageMobile /> : <PageDesktop />;
}
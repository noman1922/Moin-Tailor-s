import { useEffect, useState } from "react";
import { Drawer } from "./components/Drawer";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Hero } from "./sections/Hero";
import { Intro } from "./sections/Intro";
import { CollectionsGrid } from "./sections/CollectionsGrid";
import { ProcessTimeline } from "./sections/ProcessTimeline";
import { MobileBottomNav } from "./sections/MobileBottomNav";

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;

    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = originalOverflow;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <Header onMenuClick={() => setDrawerOpen(true)} />
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <main className="w-full max-w-container-max mx-auto overflow-x-clip pb-32 md:pb-0">
        <Hero />
        <Intro />
        <CollectionsGrid />
        <ProcessTimeline />
      </main>
      <MobileBottomNav />
      <Footer />
    </>
  );
}

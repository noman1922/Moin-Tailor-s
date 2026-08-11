import React, { useEffect, useState } from "react";
import { Drawer } from "./components/Drawer";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Hero } from "./sections/Hero";
import { Intro } from "./sections/Intro";
import { CollectionsGrid } from "./sections/CollectionsGrid";
import { ServiceSuite } from "./sections/ServiceSuite";
import { StudioExperience } from "./sections/StudioExperience";
import { ProcessTimeline } from "./sections/ProcessTimeline";
import { Appointment } from "./sections/Appointment";
import { TrustSections } from "./sections/TrustSections";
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
      <main className="w-full overflow-x-clip pb-32 md:pb-0">
        <Hero />
        <Intro />
        <ServiceSuite />
        <CollectionsGrid />
        <StudioExperience />
        <ProcessTimeline />
        <Appointment />
        <TrustSections />
      </main>
      <MobileBottomNav />
      <Footer />
    </>
  );
}

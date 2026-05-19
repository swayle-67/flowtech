/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Reviews } from "./components/Reviews";
import { EmergencyCTA } from "./components/EmergencyCTA";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { MobileNav } from "./components/MobileNav";

export default function App() {
  return (
    <div className="min-h-screen bg-background-base text-on-surface flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Services />
        <About />
        <Reviews />
        <EmergencyCTA />
        <Contact />
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}

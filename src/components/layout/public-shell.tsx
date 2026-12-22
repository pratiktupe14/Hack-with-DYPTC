import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { CinematicIntro } from "@/components/motion/cinematic-intro";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { PageTransition } from "@/components/motion/page-transition";

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-cosmic-black text-platinum-white">
      <CinematicIntro />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="min-w-0 flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}

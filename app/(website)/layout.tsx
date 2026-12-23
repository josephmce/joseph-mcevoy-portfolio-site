import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CvViewerProvider } from "@/components/cv/CvViewerProvider";
import { ParticleBackground } from "@/components/effects/ParticleBackground";

export default function WebsiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <CvViewerProvider>
      <div className="site-shell">
        <ParticleBackground />
        <Header />
        {children}
        <Footer />
      </div>
    </CvViewerProvider>
  );
}

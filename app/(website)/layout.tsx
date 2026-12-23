import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CvViewerProvider } from "@/components/cv/CvViewerProvider";

export default function WebsiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <CvViewerProvider>
      <Header />
      {children}
      <Footer />
    </CvViewerProvider>
  );
}

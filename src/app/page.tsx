import HeroSection from "./components/HeroSection";
import ChainIconsBar from "./components/ChainIconsBar";
import FaucetGrid from "./components/FaucetGrid";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="font-sans min-h-screen pt-16">
      <HeroSection />
      <ChainIconsBar />
      <FaucetGrid />
      <Footer />
    </div>
  );
}

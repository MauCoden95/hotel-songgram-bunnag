import { HeroSection } from "@/components/home/HeroSection";

export default function Home() {
  return (
    <main className="flex-1 bg-white">
      <HeroSection />
      <div id="sanctuary" className="scroll-mt-20" />
    </main>
  );
}

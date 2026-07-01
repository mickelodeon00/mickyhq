import { Background } from "@/components/background";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import AboutHeroSection from "./_components/hero-section";
import AboutStorySection from "./_components/story-section";
import AboutSkillsSection from "./_components/skills-section";
import AboutExperienceSection from "./_components/experience-section";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Background />
      <Nav />
      <main className="min-h-[calc(100svh-4rem)]">
        <AboutHeroSection />
        <AboutStorySection />
        <AboutSkillsSection />
        <AboutExperienceSection />
      </main>
      <Footer />
    </div>
  );
}
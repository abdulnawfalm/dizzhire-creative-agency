import AboutSection from "./components/AboutSection";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ProcessAndWhyChoose from "./components/ProcessAndWhyChoose";
import ProjectsSection from "./components/ProjectSection";
import ServicesSection from "./components/ServicesSection";
import CTAAndFooter from "./CTAAndFooter";

function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <Header />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <ProjectsSection />
      <ProcessAndWhyChoose />
      <CTAAndFooter />
    </div>
  );
}

export default App;
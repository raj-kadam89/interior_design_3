import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PortfolioSection from "./components/PortfolioSection";
import CostEstimator from "./components/CostEstimator";
import BeforeAfterSection from "./components/BeforeAfterSection";
import ProcessAndReviews from "./components/ProcessAndReviews";
import ConsultationSection from "./components/ConsultationSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#111110] text-[#F5F1EA]">
      <Navbar />
      <main>
        <Hero />
        <PortfolioSection />
        <CostEstimator />
        <BeforeAfterSection />
        <ProcessAndReviews />
        <ConsultationSection />
      </main>
      <Footer />
    </div>
  );
}

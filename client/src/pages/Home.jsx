
import Hero from "../components/home/Hero";
import TrustedCompanies from "../components/home/TrustedCompanies";
import AboutPreview from "../components/home/AboutPreview";
import ServicesPreview from "../components/home/ServicesPreview";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Stats from "../components/home/Stats";
import PortfolioPreview from "../components/home/PortfolioPreview";
import Process from "../components/home/Process";
import PricingTable from "../components/pricing/PricingTable";

import TrustedTechnologies from "../components/home/TrustedTechnologies";
import Testimonials from "../components/home/Testimonials";
import FAQ from "../components/home/FAQ";
import CTA from "../components/home/CTA";

const Home = () => {
  return (
    <>
      <Hero />
      <TrustedCompanies />
      <TrustedTechnologies />
      <AboutPreview />
      <ServicesPreview />
      <WhyChooseUs />
      <Stats />
      <PortfolioPreview />
      <Process />
      <Testimonials />
      <PricingTable />
      <FAQ />
      <CTA />
    </>
  );
};

export default Home;

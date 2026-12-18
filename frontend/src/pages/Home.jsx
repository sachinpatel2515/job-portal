
import Hero from "../components/home/Hero";
import JobSearch from "../components/home/JobSearch";
import TrustedCompanies from "../components/home/TrustedCompanies";
import JobCategories from "../components/home/JobCategories";
import FeaturedJobs from "../components/home/FeaturedJobs";
import HowItWorks from "../components/home/HowItWorks";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";
import CallToAction from "../components/home/CallToAction";

function Home() {
  return (
    <main>
      <Hero />
      <JobSearch />
      <TrustedCompanies />
      <JobCategories />
      <FeaturedJobs />
      <HowItWorks />
      <WhyChooseUs/>
      <Testimonials/>
      <CallToAction/>
    </main>
  );
}

export default Home;

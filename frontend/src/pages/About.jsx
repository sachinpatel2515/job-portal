import AboutHero from "../components/about/AboutHero";
import AboutStory from "../components/about/AboutStory";
import MissionVision from "../components/about/MissionVision";
import CoreValues from "../components/about/CoreValues";
import PlatformFeatures from "../components/about/PlatformFeatures";
import DevelopmentJourney from "../components/about/DevelopmentJourney";
import AboutCTA from "../components/about/AboutCTA";

function About() {
  return (
    <main className="bg-white">
      <AboutHero />
      <AboutStory />
      <MissionVision />
      <CoreValues />
      <PlatformFeatures />
      <DevelopmentJourney />
      <AboutCTA />
    </main>
  );
}

export default About;

import AboutHeader from "./Components/AboutHeader";
import WhoWeAreSection from "./Components/WhoWeAreSection";
import OurGoalSection from "./Components/OurGoalSection";
import CoreValuesSection from "./Components/CoreValuesSection";
import JoinOurTeamSection from "./Components/JoinOurTeamSection";

function AboutUs() {
  return (
    <div className="overflow-x-clip">
      <AboutHeader />
      <WhoWeAreSection />
      <OurGoalSection />
      <CoreValuesSection />
      <JoinOurTeamSection />
    </div>
  );
}

export default AboutUs;

import AboutHero from "./AboutHero/AboutHero";
import ContactCTA from "./ContactCTA/ContactCTA";
import OurValues from "./OurValues/OurValues";
import TeamSection from "./TeamSection/TeamSection";

const About = () => {
  return (
    <>
      <main className="flex-grow pt-20" dir="rtl">
        <div className="bg-[#0a0a0a]">
          <AboutHero/>
          <OurValues/>
          <TeamSection/>
          <ContactCTA/>
        </div>
      </main>
    </>
  );
}

export default About;



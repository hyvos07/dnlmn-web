import AboutBox from "./components/AboutBox";
import InterestItem from "./components/Interests";
import UnivButton from "./components/UnivButton";
import ProjectButton from "./components/ProjectButton";
import Spotify from "./components/Spotify";
import ProfileImageCarousel from "./components/ProfileImageCarousel";
import { Smartphone, PanelsTopLeft, HardDrive, GraduationCap, Telescope, Layers, Gamepad2, Container, Database, MessageCircleQuestion } from 'lucide-react';
import TechSlider from "./components/Slider";
import techStackData from '../../json/tech.json';
import ScrollReveal, { RevealItem } from '@/components/ScrollReveal';

const profileImages = [
  "/images/self/1.jpg",
  "/images/self/2.jpeg"
];

export default function AboutContent() {
  const _sliderItems = techStackData;

  return (
    <ScrollReveal id="about" className="max-w-full mt-6 py-16 flex flex-col gap-6">
      <div className="flex flex-col text-center gap-4">
        <RevealItem delay={0}>
          <h2 className="text-2xl lg:text-3xl font-semibold max-lg:mb-4 mb-8">About Me</h2>
        </RevealItem>
        <RevealItem contentClassName="flex justify-center lg:items-stretch md:items-center gap-8 max-lg:flex-col" className="lg:mb-6">
          <ProfileImageCarousel images={profileImages} alt="self images" />
          <div className="flex flex-col justify-between gap-4 w-full min-w-0 lg:w-[360px]">
            <AboutBox icon={<MessageCircleQuestion size={20} />} title="Who's Daniel?">
              <p className="text-sm text-zinc-300 text-left leading-relaxed">
                Software engineer with a curiosity for Data Science, AI, and DevOps. I like building things that make systems smarter and work easier.
              </p>
            </AboutBox>
            <Spotify />
            <AboutBox icon={<GraduationCap size={20} />} title='Education'><UnivButton /></AboutBox>
            <ProjectButton />
          </div>
        </RevealItem>
        <div className="flex flex-col gap-8">
          <RevealItem>
            <AboutBox icon={<Telescope size={20} />} title='Interest'>
              <div className="grid grid-cols-2 max-lg:grid-cols-1 lg:gap-0 gap-8 px-3 pb-2 max-md:mt-2">
                <div className="flex flex-col gap-8">
                  <InterestItem
                    icon={<HardDrive size={28} />}
                    title="Backend Development"
                    desc={"Django, SpringBoot, Node.js"}
                  />
                  <InterestItem
                    icon={<Container size={28} />}
                    title={"DevOps"}
                    desc={"Docker, Kubernetes, OpenShift"}
                  />
                  <InterestItem
                    icon={<Database size={28} />}
                    title="Database"
                    desc={"PostgreSQL, OracleDB, MongoDB"}
                  />
                </div>
                <div className="flex flex-col gap-8">
                  <InterestItem
                    icon={<PanelsTopLeft size={28} />}
                    title={"Web Development"}
                    desc={"Next.js, Astro, React"}
                  />
                  <InterestItem
                    icon={<Smartphone size={28} />}
                    title="Mobile Development"
                    desc={"Flutter, Dart, Android Studio"}
                  />
                  <InterestItem
                    icon={<Gamepad2 size={28} />}
                    title="Gaming"
                    desc={"Hoyoverse, Rhythm Game, CS2"}
                  />
                </div>
              </div>
            </AboutBox>
          </RevealItem>
          <RevealItem>
            <AboutBox icon={<Layers size={20} />} title='Tech Stack'>
              <div className="flex flex-col gap-6 items-center justify-center mt-1 mb-3">
                <div className="relative w-full min-w-0 overflow-hidden py-2 px-6 sm:px-8">
                  <TechSlider items={_sliderItems} />
                  <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-12 bg-gradient-to-r from-[#04060f] to-transparent z-10"></div>
                  <div className="absolute right-4 sm:right-6 top-0 bottom-0 w-12 bg-gradient-to-l from-[#04060f] to-transparent z-10"></div>
                </div>
                <p className="text-sm text-center"> ... and many more! </p>
              </div>
            </AboutBox>
          </RevealItem>
        </div>
      </div>
    </ScrollReveal>
  );
}

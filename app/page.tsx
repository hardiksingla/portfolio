import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import CurrentFocus from "@/components/home/CurrentFocus";
import Achievements from "@/components/home/Achievements";
import TechStack from "@/components/home/TechStack";
import GitHubActivity from "@/components/home/GitHubActivity";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <CurrentFocus />
      <Achievements />
      <TechStack />
      <GitHubActivity />
    </>
  );
}

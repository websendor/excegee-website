import { About } from "./components/About";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";

export default function Home() {
  return (
    <div>
      <Hero />
      <Services />
      <Projects />
      <About />
    </div>
  );
}

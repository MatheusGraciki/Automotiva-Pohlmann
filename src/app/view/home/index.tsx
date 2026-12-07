import { About } from "./components/About";
import { Benefits } from "./components/Benefits";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";

export function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <About />
      <Benefits />
    </main>
  );
}

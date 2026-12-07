import { About } from "./components/About";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";

export function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <About />
    </main>
  );
}

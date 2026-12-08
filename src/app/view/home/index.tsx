import { About } from "./components/about";
import { Benefits } from "./components/benefits";
import { Contact } from "./components/contact";
import { Hero } from "./components/hero";
import { Services } from "./components/services";

export function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Benefits />
      <Contact />
    </>
  );
}

import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Team } from "@/components/sections/team";
import { Contact } from "@/components/sections/contact";
import { FindUs } from "@/components/sections/find-us";

export default function Page() {
  return (
    <>
      <Hero />
      <About />
     
      <Services />
      <Team />
      <Contact />
      <FindUs />
    </>
  );
}
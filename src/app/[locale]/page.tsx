import getTrans from "@/lib/translation";
import Hero from "./_components/Hero";
import BestSellers from "./_components/bestSellers";
import About from "./about/page";
import Contact from "./contact/page";
import { Languages } from "@/constants/enums";

export default async function Home() {
  const locale = Languages.ARABIC
  const {Welcome} = await getTrans(locale)
  return (
    <main>
      <Hero />
      <BestSellers />
      <About />
      <Contact />
    </main>
  );
}

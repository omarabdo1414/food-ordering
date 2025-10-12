import Hero from "./_components/Hero";
import BestSellers from "./_components/bestSellers";
import About from "./about/page";
import Contact from "./contact/page";


export default async function Home() {
  
  return (
    <main>
      <Hero />
      <BestSellers />
      <About />
      <Contact />
    </main>
  );
}

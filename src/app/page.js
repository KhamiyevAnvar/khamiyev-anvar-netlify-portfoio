import About from "@/components/about/Abouts";
import Contact from "@/components/contact/Contacts";
import Hero from "@/components/hero/Heros";
import Portfolio from "@/components/portfolio/Portfolios";
import Skills from "@/components/skills/Skillss";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero />
      <About />
      <Skills />
      <Portfolio />
      <Contact />
    </div>
  );
}

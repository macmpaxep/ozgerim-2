import { Header } from "@/components/header";
import { Hero, Intro } from "@/components/hero";
import { Directions } from "@/components/directions";
import { Founder } from "@/components/founder";
import { Press } from "@/components/press";
import { Book } from "@/components/book";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Intro />
        <Directions />
        <Founder />
        <Press />
        <Book />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

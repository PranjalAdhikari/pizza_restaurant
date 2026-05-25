import PizzaIntro from "@/components/PizzaIntro";
import BackgroundVideo from "@/components/BackgroundVideo";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Features from "@/components/Features";
import Menu from "@/components/Menu";
import Bar from "@/components/Bar";
import Testimonials from "@/components/Testimonials";
import Story from "@/components/Story";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="relative overflow-x-clip">
      <PizzaIntro />
      <BackgroundVideo />
      <Nav />
      <Hero />
      <Marquee />
      <Features />
      <Menu />
      <Bar />
      <Testimonials />
      <Story />
      <Visit />
      <Footer />
    </main>
  );
}

import { BoxBuilder } from "@/components/petit-bleu/BoxBuilder";
import { Coffee } from "@/components/petit-bleu/Coffee";
import { DonutWall } from "@/components/petit-bleu/DonutWall";
import { Events } from "@/components/petit-bleu/Events";
import { Footer } from "@/components/petit-bleu/Footer";
import { Gallery } from "@/components/petit-bleu/Gallery";
import { Header } from "@/components/petit-bleu/Header";
import { Hero } from "@/components/petit-bleu/Hero";
import { LanguageProvider } from "@/components/petit-bleu/LanguageProvider";
import { MotionProvider } from "@/components/petit-bleu/MotionProvider";
import { OrderBar } from "@/components/petit-bleu/OrderBar";
import { OrderProvider } from "@/components/petit-bleu/OrderProvider";
import { Story } from "@/components/petit-bleu/Story";
import { Visit } from "@/components/petit-bleu/Visit";

export default function Home() {
  return (
    <LanguageProvider>
      <OrderProvider>
        <div className="overflow-x-clip">
          <MotionProvider />
          <Header />
          <main>
            <Hero />
            <DonutWall />
            <BoxBuilder />
            <Story />
            <Coffee />
            <Events />
            <Gallery />
            <Visit />
          </main>
          <Footer />
          <OrderBar />
        </div>
      </OrderProvider>
    </LanguageProvider>
  );
}

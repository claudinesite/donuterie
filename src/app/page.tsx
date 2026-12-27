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
import { MyBox } from "@/components/petit-bleu/MyBox";
import { OrderProvider } from "@/components/petit-bleu/OrderProvider";
import { Story } from "@/components/petit-bleu/Story";
import { Ticker } from "@/components/petit-bleu/Ticker";
import { Visit } from "@/components/petit-bleu/Visit";

export default function Home() {
  return (
    <LanguageProvider>
      <OrderProvider>
        <div className="overflow-x-clip">
          <MotionProvider />
          <Ticker
            className="h-10 bg-pb-honey text-[17px] text-pb-ink"
            fr={["Donuts artisanaux", "Café de spécialité", "Boîtes de 6, 12 ou 24", "Moncton, Nouveau-Brunswick"]}
            en={["Handmade donuts", "Specialty coffee", "Boxes of 6, 12 or 24", "Moncton, New Brunswick"]}
          />
          <Header />
          <main>
            <Hero />
            <DonutWall />
            <Ticker
              isReversed
              className="h-16 bg-pb-blue text-[25px] text-white"
              fr={["Petits plaisirs", "Grands bonheurs", "Mariages et anniversaires", "Un mardi au bureau"]}
              en={["Small treats", "Big smiles", "Weddings and birthdays", "A Tuesday at the office"]}
            />
            <BoxBuilder />
            <Story />
            <Coffee />
            <Events />
            <Gallery />
            <Visit />
            <MyBox />
          </main>
          <Footer />
        </div>
      </OrderProvider>
    </LanguageProvider>
  );
}

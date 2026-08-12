import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Carte } from "@/components/Carte";
import { SavoirFaire } from "@/components/SavoirFaire";
import { PhotoSection } from "@/components/PhotoSection";
import { Localisation } from "@/components/Localisation";
import { Commande } from "@/components/Commande";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Carte />
        <SavoirFaire />
        <PhotoSection />
        <Localisation />
        <Commande />
      </main>
      <Footer />
    </>
  );
}

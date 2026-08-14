import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { SplitPanel } from "@/components/SplitPanel";
import { Carte } from "@/components/Carte";
import { SavoirFaire } from "@/components/SavoirFaire";
import { Localisation } from "@/components/Localisation";
import { Commande } from "@/components/Commande";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        <SplitPanel
          eyebrow="Le savoir-faire"
          title={
            <>
              Cuite au feu
              <br />
              <span className="italic text-ember">du four à pain.</span>
            </>
          }
          body="Une pâte pétrie chaque matin, étalée et garnie à la main, puis saisie au feu vif du four à pain. La croûte gonfle, dore, croustille — le goût suit."
          cta={{ href: "#carte", label: "Voir la carte" }}
          src="/images/galerie-06.webp"
          alt="Pizza en cuisson dans le four à pain, croûte dorée"
          position="center 55%"
        />

        <SplitPanel
          reverse
          eyebrow="Chaque jour"
          title={
            <>
              Pétrie le matin,
              <br />
              <span className="italic text-ember">garnie à la main.</span>
            </>
          }
          body="Pas de pâte industrielle, pas de raccourci. Des ingrédients frais choisis pour leur qualité, une pizza montée une par une. Plus de goût, plus de plaisir."
          src="/images/galerie-01.webp"
          alt="Pizza garnie sur pelle en bois, tout juste sortie du four"
          position="center 45%"
        />

        <Carte />

        <SplitPanel
          eyebrow="À table"
          title={
            <>
              Généreuse,
              <br />
              <span className="italic text-ember">à partager.</span>
            </>
          }
          body="Pizzas, roulés gratinés, gratins et pâtes : de quoi réunir la tablée. En salle, à emporter, ou livré chez vous jusqu'à 20 km."
          cta={{ href: "#commander", label: "Commander" }}
          src="/images/galerie-05.webp"
          alt="Pizza généreuse prête à être partagée"
          position="center 50%"
        />

        <SavoirFaire />

        <SplitPanel
          reverse
          eyebrow="La maison"
          title={
            <>
              Plus de goût,
              <br />
              <span className="italic text-ember">plus de plaisir.</span>
            </>
          }
          src="/images/galerie-10.webp"
          alt="Pizza blanche dorée à la sortie du four"
          position="center 55%"
        />

        <Localisation />
        <Commande />
      </main>
      <Footer />
    </>
  );
}

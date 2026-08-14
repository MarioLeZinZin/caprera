import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

type InterludeProps = {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  accent?: string;
  position?: string;
  align?: "center" | "bottom";
};

/**
 * Scène plein cadre : une grande photo en parallax, un voile dégradé pour la
 * lisibilité, et une ligne éditoriale qui apparaît au scroll. C'est le cœur de
 * l'expérience « le site évolue au défilement » — la photo est la vedette.
 */
export function Interlude({
  src,
  alt,
  eyebrow,
  title,
  accent,
  position = "center 50%",
  align = "center",
}: InterludeProps) {
  return (
    <section className="relative bg-carbone">
      <Photo
        src={src}
        alt={alt}
        parallax
        position={position}
        className="h-[88vh] min-h-[500px] w-full"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-carbone/45 via-carbone/20 to-carbone/75"
          aria-hidden
        />
        <div
          className={`absolute inset-0 flex ${
            align === "bottom" ? "items-end pb-16 sm:pb-20" : "items-center"
          }`}
        >
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-ember">
                <span className="h-px w-8 bg-ember" />
                {eyebrow}
              </p>
              <p className="font-display mt-4 max-w-3xl text-[clamp(2.4rem,7vw,5rem)] font-semibold leading-[1.02] text-cream">
                {title}
                {accent && (
                  <>
                    {" "}
                    <span className="italic text-ember">{accent}</span>
                  </>
                )}
              </p>
            </Reveal>
          </div>
        </div>
      </Photo>
    </section>
  );
}

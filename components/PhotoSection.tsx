import { Photo } from "./Photo";

export function PhotoSection() {
  return (
    <section className="relative bg-carbone">
      <Photo
        src="/images/photo-editorial.jpg"
        alt="Gros plan sur une pizza Caprera dorée, garnie à la main"
        position="center 50%"
        className="h-[70vh] min-h-[420px] w-full sm:h-[80vh]"
      >
        {/* readable gradient for the overlaid type */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbone/90 via-carbone/25 to-carbone/40"
          aria-hidden
        />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-6xl px-5 pb-12 sm:px-8 sm:pb-16">
            <p className="eyebrow text-ember">La maison</p>
            <p className="font-display mt-4 max-w-3xl text-[clamp(2.2rem,6.5vw,4.5rem)] font-semibold leading-[1.02] text-cream">
              Plus de goût,
              <br />
              <span className="italic text-ember">plus de plaisir.</span>
            </p>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-cream-muted">
              Une pizza généreuse, à partager — devant la pizzeria, à
              Saint-Martin-sur-le-Pré.
            </p>
          </div>
        </div>
      </Photo>
    </section>
  );
}

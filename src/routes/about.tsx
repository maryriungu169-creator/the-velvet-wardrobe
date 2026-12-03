import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story | Fashion Boutique" },
      { name: "description", content: "Get to know the point of view behind Fashion Boutique’s thoughtfully edited womenswear." },
      { property: "og:title", content: "Our Story | Fashion Boutique" },
      { property: "og:description", content: "Get to know the point of view behind Fashion Boutique’s thoughtfully edited womenswear." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <main className="about-page">
      <section className="about-intro section-wrap">
        <p className="eyebrow">OUR STORY</p>
        <h1>A little more<br /><em>personal.</em></h1>
        <p className="about-lede">
          Getting dressed is a small, everyday way of saying who you are.
        </p>
      </section>

      <section className="about-story section-wrap" aria-labelledby="about-title">
        <div className="about-image-frame">
          <img
            src="/images/boutique-editorial-hero.webp"
            alt="Sunlit atelier with an elegant ivory dress"
          />
          <span className="image-caption">Fashion Boutique · The current edit</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow">A WARDROBE WITH ROOM TO BREATHE</p>
          <h2 id="about-title">Thoughtful, not complicated.</h2>
          <p>
            Fashion Boutique is a point of view: expressive silhouettes, tactile textures, and
            useful pieces that invite you to dress for yourself. Each edit stays intentionally
            focused, pairing wardrobe foundations with singular finishing touches.
          </p>
          <p>
            We believe personal style is never one-size-fits-all. It is a feeling, a favourite
            shape, a colour you reach for again. Our collection is here to make space for all of it.
          </p>
          <Button asChild variant="outline" className="about-shop-link">
            <a href="/#collection">Discover the collection <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
      </section>

      <section className="about-quote" aria-label="Our philosophy">
        <p>“A good outfit feels less like getting dressed<br />and more like becoming yourself.”</p>
        <span>— Fashion Boutique</span>
      </section>
    </main>
  );
}
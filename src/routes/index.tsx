import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  BoutiqueCategory,
  categories,
  formatPrice,
  products,
  useBoutiqueStore,
} from "@/components/boutique-store";

type CollectionFilter = "All pieces" | BoutiqueCategory;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fashion Boutique | Considered Womenswear" },
      { name: "description", content: "Discover thoughtfully chosen dresses, tops, trousers, and accessories at Fashion Boutique." },
      { property: "og:title", content: "Fashion Boutique | Considered Womenswear" },
      { property: "og:description", content: "Discover thoughtfully chosen dresses, tops, trousers, and accessories at Fashion Boutique." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeCategory, setActiveCategory] = useState<CollectionFilter>("All pieces");
  const { addToCart } = useBoutiqueStore();
  const filters: CollectionFilter[] = ["All pieces", ...categories];
  const visibleProducts = activeCategory === "All pieces"
    ? products
    : products.filter((product) => product.category === activeCategory);

  const selectCategory = (category: CollectionFilter) => {
    setActiveCategory(category);
    document.getElementById("collection")?.scrollIntoView();
  };

  return (
    <main>
      <section className="editorial-hero" aria-labelledby="hero-title">
        <div className="editorial-copy">
          <p className="eyebrow hero-eyebrow">A LITTLE MORE YOU</p>
          <h1 id="hero-title">Fashion <em>Boutique</em></h1>
          <p className="hero-description">
            Thoughtfully chosen pieces for the way you move through the world.
          </p>
          <Button asChild size="lg" className="hero-cta">
            <a href="#collection">Explore the collection <ArrowRight aria-hidden="true" /></a>
          </Button>
        </div>
        <div className="hero-caption" aria-hidden="true">
          <span>01 — The new edit</span>
          <span>Considered, always</span>
        </div>
      </section>

      <section className="category-section section-wrap" aria-labelledby="category-title">
        <div className="section-heading category-heading">
          <div>
            <p className="eyebrow">FIND YOUR FEEL</p>
            <h2 id="category-title">An edit for every day.</h2>
          </div>
          <p>Start with the pieces that feel most like you.</p>
        </div>
        <div className="category-grid">
          {categories.map((category) => {
            const product = products.find((item) => item.category === category);
            if (!product) return null;
            return (
              <Button
                key={category}
                variant="ghost"
                className="category-tile"
                onClick={() => selectCategory(category)}
              >
                <span className="category-image-frame">
                  <img src={product.image} alt="" loading="lazy" />
                </span>
                <span className="category-tile-copy">
                  <span>{category}</span>
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </Button>
            );
          })}
        </div>
      </section>

      <section id="collection" className="collection-section section-wrap" aria-labelledby="collection-title">
        <div className="section-heading collection-heading">
          <div>
            <p className="eyebrow">THE CURRENT EDIT</p>
            <h2 id="collection-title">Pieces to keep.</h2>
          </div>
          <p>Less, but lovely. Meet your new favourites.</p>
        </div>

        <div className="collection-toolbar" role="group" aria-label="Filter by category">
          {filters.map((filter) => (
            <Button
              key={filter}
              type="button"
              size="sm"
              variant={activeCategory === filter ? "default" : "outline"}
              aria-pressed={activeCategory === filter}
              onClick={() => setActiveCategory(filter)}
            >
              {filter}
            </Button>
          ))}
        </div>

        <div className="product-grid">
          {visibleProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image-frame">
                <img src={product.image} alt={product.imageAlt} loading="lazy" />
                <span className="product-tag">The edit</span>
              </div>
              <div className="product-copy">
                <div className="product-description">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.detail}</p>
                  </div>
                  <span className="product-price">{formatPrice(product.price)}</span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="product-add-button"
                  onClick={() => addToCart(product)}
                >
                  Add to bag <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="story-band" aria-labelledby="story-title">
        <div className="story-inner">
          <p className="eyebrow">OUR POINT OF VIEW</p>
          <h2 id="story-title">Style should feel<br />like <em>you.</em></h2>
          <p className="story-description">
            A small, considered wardrobe can hold a world of possibility. We bring together
            expressive silhouettes and everyday ease, so getting dressed feels like coming home.
          </p>
          <Button asChild variant="outline" className="story-link">
            <a href="/about">A little about us <ArrowUpRight aria-hidden="true" /></a>
          </Button>
          <span className="story-mark" aria-hidden="true">F</span>
        </div>
      </section>
    </main>
  );
}

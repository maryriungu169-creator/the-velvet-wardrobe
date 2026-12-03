import { createContext, useContext, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, Minus, Plus, ShoppingBag, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export const categories = ["Dresses", "Tops", "Trousers", "Accessories"] as const;
export type BoutiqueCategory = (typeof categories)[number];

export type BoutiqueProduct = {
  id: string;
  name: string;
  category: BoutiqueCategory;
  detail: string;
  price: number;
  image: string;
  imageAlt: string;
};

export const products: BoutiqueProduct[] = [
  {
    id: "amara-midi-dress",
    name: "The Amara Dress",
    category: "Dresses",
    detail: "Chocolate linen · Midi",
    price: 168,
    image: "/images/boutique-dress.webp",
    imageAlt: "Model in a chocolate-brown midi dress",
  },
  {
    id: "silk-drape-blouse",
    name: "Silk Drape Blouse",
    category: "Tops",
    detail: "Ivory silk · Relaxed fit",
    price: 118,
    image: "/images/boutique-top.webp",
    imageAlt: "Model wearing an ivory draped blouse",
  },
  {
    id: "atelier-wide-leg-trouser",
    name: "The Atelier Trouser",
    category: "Trousers",
    detail: "Espresso · Wide leg",
    price: 142,
    image: "/images/boutique-trousers.webp",
    imageAlt: "Model wearing tailored chocolate wide-leg trousers",
  },
  {
    id: "sienna-shoulder-bag",
    name: "Sienna Shoulder Bag",
    category: "Accessories",
    detail: "Oxblood leather · Gold clasp",
    price: 196,
    image: "/images/boutique-accessories.webp",
    imageAlt: "Oxblood leather shoulder bag with a gold clasp",
  },
];

type CartLine = { product: BoutiqueProduct; quantity: number };

type BoutiqueStoreValue = {
  cartItems: CartLine[];
  itemCount: number;
  subtotal: number;
  addToCart: (product: BoutiqueProduct) => void;
  setQuantity: (productId: string, quantity: number) => void;
  setCartOpen: (open: boolean) => void;
};

const BoutiqueStoreContext = createContext<BoutiqueStoreValue | undefined>(undefined);

export function useBoutiqueStore() {
  const store = useContext(BoutiqueStoreContext);
  if (!store) {
    throw new Error("useBoutiqueStore must be used within BoutiqueStoreProvider.");
  }
  return store;
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export function BoutiqueStoreProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product: BoutiqueProduct) => {
    setCartItems((current) => {
      const existing = current.find((line) => line.product.id === product.id);
      if (!existing) return [...current, { product, quantity: 1 }];
      return current.map((line) =>
        line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line,
      );
    });
    setCartOpen(true);
  };

  const setQuantity = (productId: string, quantity: number) => {
    setCartItems((current) => {
      if (quantity < 1) return current.filter((line) => line.product.id !== productId);
      return current.map((line) =>
        line.product.id === productId ? { ...line, quantity } : line,
      );
    });
  };

  const itemCount = cartItems.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = cartItems.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const storeValue = { cartItems, itemCount, subtotal, addToCart, setQuantity, setCartOpen };

  return (
    <BoutiqueStoreContext.Provider value={storeValue}>
      <div className="storefront-shell">
        <SiteHeader />
        {children}
        <SiteFooter />
      </div>
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </BoutiqueStoreContext.Provider>
  );
}

function SiteHeader() {
  const { itemCount, setCartOpen } = useBoutiqueStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <div className="announcement-bar">
        <span>A considered edit for the everyday</span>
      </div>
      <header className="site-header">
        <div className="site-header-inner">
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            title={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>

          <Link to="/" className="brand-lockup" aria-label="Fashion Boutique home">
            <span className="brand-name">Fashion Boutique</span>
            <span className="brand-caption">Thoughtfully chosen</span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            <Link to="/" className="site-nav-link">Shop</Link>
            <Link to="/about" className="site-nav-link">Our story</Link>
            <Link to="/contact" className="site-nav-link">Contact</Link>
          </nav>

          <Button
            variant="ghost"
            className="bag-trigger"
            aria-label={`Shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
            title="Open shopping bag"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag aria-hidden="true" />
            <span>Bag</span>
            <span className="bag-count" aria-live="polite">{itemCount}</span>
          </Button>
        </div>

        {mobileMenuOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            <Link to="/" className="mobile-nav-link" onClick={closeMobileMenu}>Shop</Link>
            <Link to="/about" className="mobile-nav-link" onClick={closeMobileMenu}>Our story</Link>
            <Link to="/contact" className="mobile-nav-link" onClick={closeMobileMenu}>Contact</Link>
          </nav>
        )}
      </header>
    </>
  );
}

function CartSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { cartItems, itemCount, subtotal, setQuantity } = useBoutiqueStore();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="cart-drawer">
        <SheetHeader className="cart-header">
          <SheetTitle className="cart-title">Your bag <span>{itemCount}</span></SheetTitle>
          <SheetDescription>Your considered edit, collected here.</SheetDescription>
        </SheetHeader>

        {cartItems.length === 0 ? (
          <div className="empty-bag">
            <ShoppingBag aria-hidden="true" />
            <h3>Your bag is waiting.</h3>
            <p>Find a piece that feels like you.</p>
            <Button variant="outline" onClick={() => onOpenChange(false)}>Continue browsing</Button>
          </div>
        ) : (
          <>
            <div className="cart-lines">
              {cartItems.map(({ product, quantity }) => (
                <article className="cart-line" key={product.id}>
                  <img src={product.image} alt={product.imageAlt} />
                  <div className="cart-line-copy">
                    <p className="cart-line-name">{product.name}</p>
                    <p className="cart-line-detail">{product.detail}</p>
                    <p className="cart-line-price">{formatPrice(product.price)}</p>
                    <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Decrease ${product.name} quantity`}
                        title="Decrease quantity"
                        onClick={() => setQuantity(product.id, quantity - 1)}
                      >
                        <Minus aria-hidden="true" />
                      </Button>
                      <span aria-live="polite">{quantity}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Increase ${product.name} quantity`}
                        title="Increase quantity"
                        onClick={() => setQuantity(product.id, quantity + 1)}
                      >
                        <Plus aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <SheetFooter className="cart-footer">
              <div className="subtotal-row">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="checkout-note">Checkout isn’t connected in this preview.</p>
              <Button className="checkout-button" disabled>Checkout unavailable</Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="footer-brand">Fashion Boutique</Link>
          <p>Pieces to feel like yourself in.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link to="/">Shop</Link>
          <Link to="/about">Our story</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <Link to="/contact" className="footer-contact-link">
          Get in touch <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <div className="footer-bottom">
        <span>Fashion Boutique</span>
        <span>Made for the way you feel.</span>
      </div>
    </footer>
  );
}
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingCart, User, Menu, Search, Bolt } from "lucide-react";
import CartSidebar from "./cart-sidebar";
import { useCart } from "@/lib/cart-context";

export default function NavigationHeader() {
  const [location] = useLocation();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { items } = useCart();

  const cartItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/">
              <a className="flex items-center gap-2" data-testid="link-home">
                <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                  <Bolt className="text-primary-foreground" size={24} />
                </div>
                <span className="text-xl font-bold text-foreground">Lumina</span>
              </a>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link href="/">
                <a
                  className={`text-sm font-medium transition-colors ${
                    location === "/" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid="link-nav-home"
                >
                  Home
                </a>
              </Link>
              <Link href="/products">
                <a
                  className={`text-sm font-medium transition-colors ${
                    location === "/products" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid="link-nav-products"
                >
                  Products
                </a>
              </Link>
              <Link href="/admin">
                <a
                  className={`text-sm font-medium transition-colors ${
                    location === "/admin" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid="link-nav-admin"
                >
                  Admin
                </a>
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              <div className="hidden sm:block relative">
                <input
                  type="search"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-64 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  data-testid="input-search"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
              </div>

              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 hover:bg-accent rounded-md transition-colors"
                data-testid="button-cart"
              >
                <ShoppingCart className="text-foreground" size={24} />
                {cartItemCount > 0 && (
                  <span className="cart-badge absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold" data-testid="text-cart-count">
                    {cartItemCount}
                  </span>
                )}
              </button>

              <button className="p-2 hover:bg-accent rounded-md transition-colors" data-testid="button-user">
                <User className="text-foreground" size={24} />
              </button>

              <button className="md:hidden p-2 hover:bg-accent rounded-md transition-colors" data-testid="button-menu">
                <Menu className="text-foreground" size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

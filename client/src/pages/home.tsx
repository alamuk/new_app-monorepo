import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Product } from "@shared/schema";
import ProductCard from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const categories = [
    {
      name: "Electronics",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop",
      count: "120+",
    },
    {
      name: "Fashion",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=400&fit=crop",
      count: "250+",
    },
    {
      name: "Home & Living",
      image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=400&fit=crop",
      count: "180+",
    },
    {
      name: "Sports",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=400&fit=crop",
      count: "95+",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-overlay opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-secondary rounded-full mb-6">
                <span className="text-sm font-semibold text-primary">New Collection 2024</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Discover Your
                <span className="text-primary"> Perfect Style</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl">
                Explore our curated collection of premium products designed for the modern lifestyle. Quality meets affordability.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/products">
                  <Button size="lg" data-testid="button-shop-now">
                    Shop Now
                  </Button>
                </Link>
                <Button variant="outline" size="lg" data-testid="button-view-collections">
                  View Collections
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-border">
                <div>
                  <div className="text-3xl font-bold text-foreground">10K+</div>
                  <div className="text-sm text-muted-foreground mt-1">Happy Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-foreground">500+</div>
                  <div className="text-sm text-muted-foreground mt-1">Products</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-foreground">4.9</div>
                  <div className="text-sm text-muted-foreground mt-1">Average Rating</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop"
                alt="Featured product headphones"
                className="rounded-2xl shadow-2xl w-full"
                data-testid="img-hero-featured"
              />

              <div className="absolute top-4 right-4 bg-card px-4 py-2 rounded-lg shadow-lg">
                <div className="flex items-center gap-2">
                  <i className="fas fa-star text-yellow-500"></i>
                  <span className="font-semibold">4.9</span>
                </div>
              </div>

              <div className="absolute bottom-4 left-4 bg-card px-4 py-2 rounded-lg shadow-lg">
                <div className="flex items-center gap-2">
                  <i className="fas fa-shipping-fast text-primary"></i>
                  <span className="font-semibold">Free Shipping</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Shop by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Browse our diverse range of carefully curated categories</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <div key={category.name} className="group cursor-pointer" data-testid={`category-${category.name.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="relative overflow-hidden rounded-xl bg-secondary aspect-square mb-4">
                  <img
                    src={category.image}
                    alt={`${category.name} category`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="font-semibold text-center group-hover:text-primary transition-colors">{category.name}</h3>
                <p className="text-sm text-muted-foreground text-center">{category.count} items</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
              <p className="text-muted-foreground">Discover our most popular items</p>
            </div>
            <Link href="/products">
              <Button variant="outline" data-testid="button-view-all">
                View All
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-square rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products?.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

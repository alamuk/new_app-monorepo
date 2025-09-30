import { Link } from "wouter";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Product } from "@shared/schema";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: 1,
    });
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Link href={`/products/${product.id}`}>
      <a className="product-card bg-card rounded-lg overflow-hidden card-shadow block" data-testid={`card-product-${product.id}`}>
        <div className="relative aspect-square bg-secondary">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            data-testid={`img-product-${product.id}`}
          />
          <button
            className="absolute top-3 right-3 w-10 h-10 bg-card rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all"
            onClick={(e) => e.preventDefault()}
            data-testid={`button-favorite-${product.id}`}
          >
            <Heart size={20} />
          </button>
          {parseFloat(product.price) < 200 && (
            <span className="absolute top-3 left-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
              Sale
            </span>
          )}
        </div>
        <div className="p-4">
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < Math.floor(parseFloat(product.rating)) ? "fill-yellow-500 text-yellow-500" : "text-muted-foreground"}
              />
            ))}
            <span className="text-xs text-muted-foreground ml-1" data-testid={`text-reviews-${product.id}`}>
              ({product.reviewCount})
            </span>
          </div>
          <h3 className="font-semibold mb-1 hover:text-primary transition-colors" data-testid={`text-product-name-${product.id}`}>
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-1">{product.description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold" data-testid={`text-price-${product.id}`}>
                ${product.price}
              </span>
            </div>
            <Button
              size="sm"
              onClick={handleAddToCart}
              data-testid={`button-add-to-cart-${product.id}`}
            >
              <ShoppingCart size={16} className="mr-1" />
              Add
            </Button>
          </div>
        </div>
      </a>
    </Link>
  );
}

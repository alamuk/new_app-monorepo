import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Product } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/hooks/use-toast";
import { Heart, Minus, Plus, Star, Truck, Undo, ShieldCheck, Check } from "lucide-react";
import { useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ["/api/products", id],
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton className="aspect-square rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-12 w-32" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground mb-4" data-testid="text-product-not-found">Product not found</p>
        <Button onClick={() => setLocation("/products")} data-testid="button-back-to-products">
          Back to Products
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: (product.images as string[])[0],
      quantity,
    });
    toast({
      title: "Added to cart",
      description: `${quantity} × ${product.name} added to your cart.`,
    });
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Product Images */}
            <div>
              <div className="aspect-square bg-secondary rounded-xl overflow-hidden mb-4">
                <img
                  src={(product.images as string[])[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid="img-product-main"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {(product.images as string[]).map((image, index) => (
                  <div
                    key={index}
                    className={`aspect-square bg-secondary rounded-lg overflow-hidden cursor-pointer border-2 ${
                      selectedImage === index ? "border-primary" : "border-transparent hover:border-primary"
                    }`}
                    onClick={() => setSelectedImage(index)}
                    data-testid={`img-product-thumbnail-${index}`}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="inline-block px-3 py-1 bg-secondary rounded-full text-sm font-medium mb-2">
                {product.category}
              </div>
              <h1 className="text-3xl font-bold mb-4" data-testid="text-product-name">{product.name}</h1>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < Math.floor(parseFloat(product.rating)) ? "fill-yellow-500 text-yellow-500" : "text-muted-foreground"}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground" data-testid="text-reviews-count">
                  ({product.reviewCount} reviews)
                </span>
              </div>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl font-bold" data-testid="text-product-price">${product.price}</span>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="text-product-description">
                {product.description}
              </p>

              {/* Features */}
              {product.features && (product.features as string[]).length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Key Features:</h3>
                  <ul className="space-y-2">
                    {(product.features as string[]).map((feature, index) => (
                      <li key={index} className="flex items-center gap-2" data-testid={`text-feature-${index}`}>
                        <Check className="text-primary" size={18} />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Colors */}
              {product.colors && (product.colors as string[]).length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Available Colors:</h3>
                  <div className="flex gap-2">
                    {(product.colors as string[]).map((color, index) => (
                      <span key={index} className="px-3 py-1 bg-secondary rounded-full text-sm" data-testid={`text-color-${index}`}>
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Quantity:</h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 border border-border rounded-md hover:bg-accent"
                    data-testid="button-decrease-quantity"
                  >
                    <Minus className="mx-auto" size={18} />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    min="1"
                    className="w-20 text-center border border-input rounded-md py-2 focus:outline-none focus:ring-2 focus:ring-ring"
                    data-testid="input-quantity"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 border border-border rounded-md hover:bg-accent"
                    data-testid="button-increase-quantity"
                  >
                    <Plus className="mx-auto" size={18} />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mb-6">
                <Button className="flex-1" onClick={handleAddToCart} data-testid="button-add-to-cart">
                  <i className="fas fa-shopping-cart mr-2"></i>
                  Add to Cart
                </Button>
                <Button variant="outline" size="icon" data-testid="button-add-to-wishlist">
                  <Heart size={20} />
                </Button>
              </div>

              {/* Additional Info */}
              <div className="pt-6 border-t border-border space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Truck className="text-primary" size={20} />
                  <span>Free shipping on orders over $50</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Undo className="text-primary" size={20} />
                  <span>30-day return policy</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <ShieldCheck className="text-primary" size={20} />
                  <span>1-year warranty included</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

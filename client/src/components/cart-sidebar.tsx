import { X, Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "wouter";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { items, updateQuantity, removeFromCart, getCartTotal } = useCart();

  const subtotal = getCartTotal();
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/80 backdrop-blur-sm z-50"
          onClick={onClose}
          data-testid="overlay-cart"
        />
      )}
      
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-card shadow-2xl transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        data-testid="sidebar-cart"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-xl font-bold">Shopping Cart</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-accent rounded-md"
              data-testid="button-close-cart"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4" data-testid="text-cart-empty">Your cart is empty</p>
                <Button onClick={onClose} data-testid="button-continue-shopping">
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <>
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 pb-4 mb-4 border-b border-border" data-testid={`cart-item-${item.id}`}>
                    <div className="w-20 h-20 bg-secondary rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        data-testid={`img-cart-item-${item.id}`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate mb-1" data-testid={`text-cart-item-name-${item.id}`}>
                        {item.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="w-6 h-6 border border-border rounded hover:bg-accent text-xs"
                            data-testid={`button-decrease-${item.id}`}
                          >
                            <Minus size={12} className="mx-auto" />
                          </button>
                          <span className="text-sm font-medium w-8 text-center" data-testid={`text-quantity-${item.id}`}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 border border-border rounded hover:bg-accent text-xs"
                            data-testid={`button-increase-${item.id}`}
                          >
                            <Plus size={12} className="mx-auto" />
                          </button>
                        </div>
                        <span className="font-bold" data-testid={`text-price-${item.id}`}>
                          ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-muted-foreground hover:text-destructive"
                      data-testid={`button-remove-${item.id}`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}

                <div className="mb-6">
                  <label className="text-sm font-medium mb-2 block">Promo Code</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter code"
                      className="flex-1 px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      data-testid="input-promo-code"
                    />
                    <Button variant="outline" size="sm" data-testid="button-apply-promo">
                      Apply
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-border p-6">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium" data-testid="text-subtotal">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-medium" data-testid="text-tax">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border">
                  <span className="font-bold">Total</span>
                  <span className="font-bold text-xl" data-testid="text-total">${total.toFixed(2)}</span>
                </div>
              </div>
              <Link href="/checkout">
                <Button className="w-full" onClick={onClose} data-testid="button-checkout">
                  Proceed to Checkout
                </Button>
              </Link>
              <Button variant="outline" className="w-full mt-2" onClick={onClose} data-testid="button-continue-shopping-footer">
                Continue Shopping
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

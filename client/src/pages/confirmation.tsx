import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Order } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Confirmation() {
  const { orderNumber } = useParams();
  const [, setLocation] = useLocation();

  const { data: order, isLoading } = useQuery<Order>({
    queryKey: ["/api/orders/number", orderNumber],
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto space-y-6">
          <Skeleton className="h-20 w-20 rounded-full mx-auto" />
          <Skeleton className="h-8 w-64 mx-auto" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground mb-4" data-testid="text-order-not-found">Order not found</p>
        <Button onClick={() => setLocation("/products")} data-testid="button-continue-shopping">
          Continue Shopping
        </Button>
      </div>
    );
  }

  const orderDate = new Date(order.createdAt as Date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const estimatedDelivery = new Date(order.createdAt as Date);
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);
  const deliveryRange = `${estimatedDelivery.toLocaleDateString("en-US", { month: "long", day: "numeric" })}-${new Date(estimatedDelivery.getTime() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`;

  return (
    <section className="py-16 bg-background min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-card rounded-lg p-8 md:p-12 card-shadow text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="text-green-600" size={48} />
            </div>

            <h1 className="text-3xl font-bold mb-4">Order Confirmed!</h1>
            <p className="text-muted-foreground mb-8">Thank you for your purchase. Your order has been successfully placed.</p>

            <div className="bg-secondary rounded-lg p-6 mb-8">
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Order Number</p>
                  <p className="font-mono font-semibold" data-testid="text-order-number">#{order.orderNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Order Date</p>
                  <p className="font-semibold" data-testid="text-order-date">{orderDate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
                  <p className="font-bold text-xl" data-testid="text-order-total">${order.total}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Estimated Delivery</p>
                  <p className="font-semibold" data-testid="text-estimated-delivery">{deliveryRange}</p>
                </div>
              </div>
            </div>

            <div className="border border-border rounded-lg p-6 mb-8 text-left">
              <h3 className="font-semibold mb-4">Order Items</h3>
              <div className="space-y-4">
                {(order.items as Array<{productId: string; productName: string; quantity: number; price: string; image: string}>).map((item, index) => (
                  <div key={index} className="flex items-center gap-4" data-testid={`order-item-${index}`}>
                    <div className="w-16 h-16 bg-secondary rounded-lg overflow-hidden">
                      <img src={item.image} alt={item.productName} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{item.productName}</h4>
                      <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                    </div>
                    <span className="font-semibold">${(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button data-testid="button-view-invoice">
                <i className="fas fa-file-invoice mr-2"></i>
                View Invoice
              </Button>
              <Button variant="outline" data-testid="button-track-order">
                <i className="fas fa-shipping-fast mr-2"></i>
                Track Order
              </Button>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">
                A confirmation email has been sent to {order.customerEmail as string} with order details and tracking information.
              </p>
              <Button variant="link" onClick={() => setLocation("/products")} data-testid="button-continue-shopping-footer">
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

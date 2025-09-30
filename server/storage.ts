import { type Product, type InsertProduct, type Order, type InsertOrder, type AuditLog, type InsertAuditLog } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Products
  getProducts(filters?: { category?: string; minPrice?: number; maxPrice?: number }): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;

  // Orders
  getOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrderByNumber(orderNumber: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;

  // Audit Logs
  getAuditLogs(filters?: { userEmail?: string; action?: string }): Promise<AuditLog[]>;
  createAuditLog(log: InsertAuditLog): Promise<AuditLog>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private orders: Map<string, Order>;
  private auditLogs: Map<string, AuditLog>;

  constructor() {
    this.products = new Map();
    this.orders = new Map();
    this.auditLogs = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const sampleProducts: InsertProduct[] = [
      {
        name: "Premium Wireless Headphones",
        description: "Experience premium sound quality with our wireless headphones. Featuring active noise cancellation, 30-hour battery life, and premium comfort padding.",
        price: "159.99",
        category: "Electronics",
        images: [
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
          "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800",
        ],
        rating: "4.9",
        reviewCount: 124,
        stock: 50,
        features: ["Active Noise Cancellation", "30-hour battery life", "Bluetooth 5.0", "Premium memory foam"],
        colors: ["Black", "Silver", "Blue"],
      },
      {
        name: "Smart Fitness Watch",
        description: "Track your health and fitness with our advanced smartwatch. Features heart rate monitoring, GPS tracking, and water resistance.",
        price: "249.00",
        category: "Electronics",
        images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"],
        rating: "4.6",
        reviewCount: 89,
        stock: 35,
        features: ["Heart rate monitor", "GPS tracking", "Water resistant", "5-day battery"],
        colors: ["Space Gray", "Rose Gold"],
      },
      {
        name: "Leather Messenger Bag",
        description: "Handcrafted genuine leather messenger bag perfect for professionals. Spacious compartments with laptop sleeve.",
        price: "189.00",
        category: "Fashion",
        images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"],
        rating: "4.9",
        reviewCount: 203,
        stock: 28,
        features: ["Genuine leather", "Laptop compartment", "Adjustable strap", "Multiple pockets"],
        colors: ["Brown", "Black"],
      },
      {
        name: "Modern Table Lamp",
        description: "Adjustable brass finish table lamp with modern minimalist design. Perfect for reading or ambient lighting.",
        price: "79.99",
        category: "Home & Living",
        images: ["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800"],
        rating: "4.5",
        reviewCount: 67,
        stock: 45,
        features: ["Adjustable arm", "Brass finish", "LED compatible", "Dimmable"],
        colors: ["Brass", "Black"],
      },
      {
        name: "Classic White Sneakers",
        description: "Comfortable everyday wear sneakers with premium leather construction. Perfect for casual style.",
        price: "84.99",
        category: "Fashion",
        images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800"],
        rating: "4.4",
        reviewCount: 142,
        stock: 60,
        features: ["Leather upper", "Cushioned sole", "Breathable lining", "Durable rubber outsole"],
        colors: ["White", "Black", "Navy"],
      },
      {
        name: "RGB Mechanical Keyboard",
        description: "Premium gaming keyboard with customizable RGB lighting and mechanical switches for the best typing experience.",
        price: "129.00",
        category: "Electronics",
        images: ["https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800"],
        rating: "4.9",
        reviewCount: 178,
        stock: 42,
        features: ["Mechanical switches", "RGB lighting", "Aluminum frame", "Programmable keys"],
        colors: ["Black"],
      },
    ];

    sampleProducts.forEach((product) => {
      const id = randomUUID();
      this.products.set(id, {
        ...product,
        id,
        createdAt: new Date(),
      });
    });
  }

  // Products
  async getProducts(filters?: { category?: string; minPrice?: number; maxPrice?: number }): Promise<Product[]> {
    let products = Array.from(this.products.values());

    if (filters?.category) {
      products = products.filter((p) => p.category === filters.category);
    }

    if (filters?.minPrice !== undefined) {
      products = products.filter((p) => parseFloat(p.price) >= filters.minPrice!);
    }

    if (filters?.maxPrice !== undefined) {
      products = products.filter((p) => parseFloat(p.price) <= filters.maxPrice!);
    }

    return products;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      ...insertProduct,
      id,
      createdAt: new Date(),
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;

    const updated = { ...product, ...updates };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  // Orders
  async getOrders(): Promise<Order[]> {
    return Array.from(this.orders.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrderByNumber(orderNumber: string): Promise<Order | undefined> {
    return Array.from(this.orders.values()).find((o) => o.orderNumber === orderNumber);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const orderNumber = `ORD-${new Date().getFullYear()}-${String(this.orders.size + 1).padStart(6, "0")}`;
    
    const order: Order = {
      ...insertOrder,
      id,
      orderNumber,
      createdAt: new Date(),
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;

    const updated = { ...order, status };
    this.orders.set(id, updated);
    return updated;
  }

  // Audit Logs
  async getAuditLogs(filters?: { userEmail?: string; action?: string }): Promise<AuditLog[]> {
    let logs = Array.from(this.auditLogs.values());

    if (filters?.userEmail) {
      logs = logs.filter((l) => l.userEmail === filters.userEmail);
    }

    if (filters?.action) {
      logs = logs.filter((l) => l.action === filters.action);
    }

    return logs.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  async createAuditLog(insertLog: InsertAuditLog): Promise<AuditLog> {
    const id = randomUUID();
    const log: AuditLog = {
      ...insertLog,
      id,
      timestamp: new Date(),
    };
    this.auditLogs.set(id, log);
    return log;
  }
}

export const storage = new MemStorage();

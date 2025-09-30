import { loadStripe, Stripe } from '@stripe/stripe-js';

let stripePromise: Promise<Stripe | null>;

export const getStripe = () => {
  if (!stripePromise) {
    const key = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
    if (!key) {
      throw new Error('Missing VITE_STRIPE_PUBLIC_KEY environment variable');
    }
    stripePromise = loadStripe(key);
  }
  return stripePromise;
};

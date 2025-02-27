
export const config = {
  worldApi: process.env.WORLD_RACE_API || process.env.NEXT_PUBLIC_WORLD_RACE_API || 'http://localhost:3001/api/',
  stripeSecretKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '',
}

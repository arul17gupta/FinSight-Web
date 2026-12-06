// A const object rather than an enum: the tsconfig sets erasableSyntaxOnly, which forbids enums.
export const Routes = {
  HOME: '/',
  TRANSACTIONS: '/transactions',
  ANALYTICS: '/analytics',
} as const

export type AppRoute = (typeof Routes)[keyof typeof Routes]

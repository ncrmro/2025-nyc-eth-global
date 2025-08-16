export type PricingModel = "PAYG" | "SUBSCRIPTION"

export type SubscriptionInterval = "MONTHLY" | "YEARLY"

export interface User {
  id: string
  name: string
  email?: string
  walletAddress: string
  role: "PROVIDER" | "SUBSCRIBER" | "BOTH"
  createdAt: string
}

export interface PayAsYouGoPricing {
  unit: string
  pricePerUnit: string
  capPerPeriod: number
  resetCadence: "DAILY" | "WEEKLY" | "MONTHLY" | "YEARLY"
}

export interface SubscriptionPricing {
  interval: SubscriptionInterval
  price: string
}

export interface Service {
  id: string
  name: string
  description: string
  providerId: string
  pricingModel: PricingModel
  payg?: PayAsYouGoPricing
  subscription?: SubscriptionPricing
  paymentToken: string
  active: boolean
  createdAt: string
}

export type SubscriptionStatus = "ACTIVE" | "PAUSED" | "CANCELED"

export interface Subscription {
  id: string
  userId: string
  serviceId: string
  type: PricingModel
  status: SubscriptionStatus
  startedAt: string
  canceledAt?: string
  // PAYG
  usageThisPeriod?: number
  capPerPeriod?: number
  periodResetDate?: string
  // SUBSCRIPTION
  nextPaymentDate?: string
  lastPaymentAt?: string
}

export interface Invoice {
  id: string
  subscriptionId: string
  serviceId: string
  userId: string
  amount: string
  token: string
  periodStart: string
  periodEnd: string
  paidAt?: string
  status: "PAID" | "OPEN" | "VOID"
}

export interface BillingSummary {
  userId: string
  totalPaid: string
  token: string
  invoices: Invoice[]
} 
import { Service } from "./types"

export const services: Service[] = [
  {
    id: "svc_001",
    name: "Image Processing API",
    description: "High‑throughput image transformations and CDN delivery",
    providerId: "usr_001",
    pricingModel: "PAYG",
    payg: {
      unit: "requests",
      pricePerUnit: "0.002", // token units
      capPerPeriod: 10000,
      resetCadence: "MONTHLY",
    },
    paymentToken: "USDC",
    active: true,
    createdAt: new Date("2025-04-01T10:00:00Z").toISOString(),
  },
  {
    id: "svc_002",
    name: "LLM Chat Service",
    description: "Managed chat completions with usage analytics",
    providerId: "usr_003",
    pricingModel: "SUBSCRIPTION",
    subscription: {
      interval: "MONTHLY",
      price: "49",
    },
    paymentToken: "USDC",
    active: true,
    createdAt: new Date("2025-04-15T09:30:00Z").toISOString(),
  },
  {
    id: "svc_003",
    name: "Realtime Market Data",
    description: "Low‑latency crypto price feeds and OHLCV history",
    providerId: "usr_001",
    pricingModel: "SUBSCRIPTION",
    subscription: {
      interval: "YEARLY",
      price: "399",
    },
    paymentToken: "USDC",
    active: false,
    createdAt: new Date("2025-05-02T14:20:00Z").toISOString(),
  },
] 
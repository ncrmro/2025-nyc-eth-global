import { Subscription } from "./types"

export const subscriptions: Subscription[] = [
  // Bob subscribes to Image Processing API (PAYG)
  {
    id: "sub_001",
    userId: "usr_002",
    serviceId: "svc_001",
    type: "PAYG",
    status: "ACTIVE",
    startedAt: new Date("2025-05-10T12:00:00Z").toISOString(),
    usageThisPeriod: 2340,
    capPerPeriod: 10000,
    periodResetDate: new Date("2025-09-01T00:00:00Z").toISOString(),
  },
  // Carol subscribes to LLM Chat Service (Monthly subscription)
  {
    id: "sub_002",
    userId: "usr_003",
    serviceId: "svc_002",
    type: "SUBSCRIPTION",
    status: "ACTIVE",
    startedAt: new Date("2025-06-01T09:00:00Z").toISOString(),
    nextPaymentDate: new Date("2025-09-05T09:00:00Z").toISOString(),
    lastPaymentAt: new Date("2025-08-05T09:00:00Z").toISOString(),
  },
  // Bob previously had a yearly subscription, now canceled
  {
    id: "sub_003",
    userId: "usr_002",
    serviceId: "svc_003",
    type: "SUBSCRIPTION",
    status: "CANCELED",
    startedAt: new Date("2025-05-15T10:30:00Z").toISOString(),
    canceledAt: new Date("2025-06-20T10:30:00Z").toISOString(),
    lastPaymentAt: new Date("2025-05-15T10:30:00Z").toISOString(),
  },
] 
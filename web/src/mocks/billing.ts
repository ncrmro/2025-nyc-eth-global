import { BillingSummary, Invoice } from "./types"

export const invoices: Invoice[] = [
  {
    id: "inv_1001",
    subscriptionId: "sub_001",
    serviceId: "svc_001",
    userId: "usr_002",
    amount: "4.68",
    token: "USDC",
    periodStart: new Date("2025-08-01T00:00:00Z").toISOString(),
    periodEnd: new Date("2025-09-01T00:00:00Z").toISOString(),
    status: "OPEN",
  },
  {
    id: "inv_1002",
    subscriptionId: "sub_002",
    serviceId: "svc_002",
    userId: "usr_003",
    amount: "49",
    token: "USDC",
    periodStart: new Date("2025-08-05T09:00:00Z").toISOString(),
    periodEnd: new Date("2025-09-05T09:00:00Z").toISOString(),
    paidAt: new Date("2025-08-05T09:01:00Z").toISOString(),
    status: "PAID",
  },
]

export const billingSummaryByUser: Record<string, BillingSummary> = {
  usr_002: {
    userId: "usr_002",
    totalPaid: "49",
    token: "USDC",
    invoices: [
      {
        id: "inv_1000",
        subscriptionId: "sub_003",
        serviceId: "svc_003",
        userId: "usr_002",
        amount: "399",
        token: "USDC",
        periodStart: new Date("2025-05-15T10:30:00Z").toISOString(),
        periodEnd: new Date("2026-05-15T10:30:00Z").toISOString(),
        paidAt: new Date("2025-05-15T10:31:00Z").toISOString(),
        status: "PAID",
      },
    ],
  },
  usr_003: {
    userId: "usr_003",
    totalPaid: "98",
    token: "USDC",
    invoices: [
      {
        id: "inv_1002",
        subscriptionId: "sub_002",
        serviceId: "svc_002",
        userId: "usr_003",
        amount: "49",
        token: "USDC",
        periodStart: new Date("2025-07-05T09:00:00Z").toISOString(),
        periodEnd: new Date("2025-08-05T09:00:00Z").toISOString(),
        paidAt: new Date("2025-07-05T09:01:00Z").toISOString(),
        status: "PAID",
      },
      {
        id: "inv_1002_dup",
        subscriptionId: "sub_002",
        serviceId: "svc_002",
        userId: "usr_003",
        amount: "49",
        token: "USDC",
        periodStart: new Date("2025-08-05T09:00:00Z").toISOString(),
        periodEnd: new Date("2025-09-05T09:00:00Z").toISOString(),
        paidAt: new Date("2025-08-05T09:01:00Z").toISOString(),
        status: "PAID",
      },
    ],
  },
} 
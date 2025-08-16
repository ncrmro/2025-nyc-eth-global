import { User } from "./types"

export const users: User[] = [
  {
    id: "usr_001",
    name: "Alice Provider",
    email: "alice@example.com",
    walletAddress: "0xA11CE0000000000000000000000000000000001",
    role: "PROVIDER",
    createdAt: new Date("2025-01-05T12:00:00Z").toISOString(),
  },
  {
    id: "usr_002",
    name: "Bob Subscriber",
    email: "bob@example.com",
    walletAddress: "0xB0B000000000000000000000000000000000002",
    role: "SUBSCRIBER",
    createdAt: new Date("2025-02-10T15:30:00Z").toISOString(),
  },
  {
    id: "usr_003",
    name: "Carol Provider+Subscriber",
    email: "carol@example.com",
    walletAddress: "0xCAro10000000000000000000000000000000003",
    role: "BOTH",
    createdAt: new Date("2025-03-20T08:45:00Z").toISOString(),
  },
] 
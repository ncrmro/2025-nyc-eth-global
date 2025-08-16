import * as fcl from "@onflow/fcl"
fcl
  .config()
  .put("flow.network", "testnet")
  .put("accessNode.api", "https://rest-testnet.onflow.org")
  .put("discovery.wallet", "https://fcl-discovery.onflow.org/testnet/authn")
  .put('walletconnect.projectId', '58d01e1f07385c9558411c3cc158d3ad')
  .put("app.detail.title", "ethglobal")
  .put("app.detail.icon", "/vercel.svg")
  // Cadence import address mappings
  .put("0xFungibleToken", "0x9a0766d93b6608b7")
  .put("0xFlowToken", "0x7e60df042a9c0868")
  .put("0xPayAsYouGoBilling", process.env.NEXT_PUBLIC_PAYG_CONTRACT ?? "0x0000000000000000") 
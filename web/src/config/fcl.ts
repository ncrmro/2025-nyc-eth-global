import * as fcl from "@onflow/fcl"
fcl
  .config()
  .put("flow.network", "testnet")
  .put("accessNode.api", "https://rest-testnet.onflow.org")
  .put("discovery.wallet", "https://fcl-discovery.onflow.org/testnet/authn")
  .put('walletconnect.projectId', '58d01e1f07385c9558411c3cc158d3ad')
  .put("app.detail.title", "ethglobal")
  .put("app.detail.icon", "/vercel.svg") 
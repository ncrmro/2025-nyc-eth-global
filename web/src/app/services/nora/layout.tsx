"use client";

import { FlowProvider } from "@onflow/react-sdk";
import "../../../flow-config";

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<FlowProvider
			config={{
				accessNodeUrl: "https://rest-mainnet.onflow.org",
				flowNetwork: "mainnet",
				discoveryWallet: "https://fcl-discovery.onflow.org/authn",
				walletconnectProjectId: "58d01e1f07385c9558411c3cc158d3ad",
			}}
		>
			{children}
		</FlowProvider>
	);
} 
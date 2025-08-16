"use client";

import { TransactionButton, useFlowCurrentUser } from "@onflow/react-sdk";
import { useEffect, useMemo, useState } from "react";
import { getPaygSetupAllowanceCadence } from "@/actions/cadence";

const NORA_PROVIDER = process.env.NEXT_PUBLIC_NORA_PROVIDER_ADDRESS || "0xd5675a683ef5389b";

export default function Page() {
	const { user, authenticate, unauthenticate } = useFlowCurrentUser();
	const [minCharge, setMinCharge] = useState("0.10");
	const [monthlyMax, setMonthlyMax] = useState("10.00");
	const [periodDays, setPeriodDays] = useState(30);
	const [cadence, setCadence] = useState<string>("");

	useEffect(() => {
		getPaygSetupAllowanceCadence().then((src) => {
			setCadence(src);
			console.log("Loaded PAYG setup cadence:\n", src);
		}).catch((e) => {
			console.error("Failed to load cadence:", e);
		});
	}, []);

	const sanitizedCadence = useMemo(() => cadence.replace(/\{[^}]*PayAsYouGoBilling\\.Charge[^}]*\}/g, ""), [cadence]);
	const periodSeconds = useMemo(() => (periodDays * 24 * 60 * 60).toFixed(1), [periodDays]);

	return (
		<div className="max-w-xl mx-auto py-10 space-y-6">
			<h1 className="text-2xl font-semibold">Subscribe to Nora</h1>
			<p className="text-sm text-gray-500">Authorize monthly-capped, pay-as-you-go billing.</p>

			{user ? (
				<div className="flex items-center justify-between border p-3 rounded">
					<div className="text-sm">Connected: {user.addr}</div>
					<button onClick={unauthenticate} className="px-3 py-1 border rounded">Disconnect</button>
				</div>
			) : (
				<button onClick={authenticate} className="px-4 py-2 border rounded">Connect Wallet</button>
			)}

			<div className="space-y-4">
				<label className="block">
					<span className="text-sm">Minimum charge (FLOW)</span>
					<input value={minCharge} onChange={(e)=>setMinCharge(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
				</label>
				<label className="block">
					<span className="text-sm">Monthly max (FLOW)</span>
					<input value={monthlyMax} onChange={(e)=>setMonthlyMax(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
				</label>
				<label className="block">
					<span className="text-sm">Period (days)</span>
					<input type="number" min={1} value={periodDays} onChange={(e)=>setPeriodDays(parseInt(e.target.value||"1",10))} className="mt-1 w-full border rounded px-3 py-2" />
				</label>
			</div>

			<TransactionButton
				disabled={!cadence}
				transaction={{
					cadence: sanitizedCadence,
					args: (arg: any, t: any) => [
						arg({ domain: "storage", identifier: "flowTokenVault" }, t.Path),
						arg(NORA_PROVIDER, t.Address),
						arg({ domain: "public", identifier: "flowTokenReceiver" }, t.Path),
						arg(parseFloat(minCharge).toFixed(8), t.UFix64),
						arg(parseFloat(monthlyMax).toFixed(8), t.UFix64),
						arg(periodSeconds, t.UFix64),
					],
					limit: 200,
				}}
				label="Authorize Subscription"
				variant="primary"
				mutation={{
					onSuccess: (txId) => console.log("Transaction sent:", txId),
					onError: (error) => console.error("Transaction failed:", error),
				}}
			/>
		</div>
	);
} 
'use client';

import { TransactionButton, useFlowCurrentUser } from "@onflow/react-sdk"

const myTransaction = {
	cadence: `
	  transaction() {
		prepare(acct: &Account) {
		  log("Hello from ".concat(acct.address.toString()))
		}
	  }
	`,
	args: (arg, t) => [],
	limit: 100,
  }
  

export default function Home() {
	// const { user, loggedIn, logIn, logOut } = useAuth();
    

    const { user, authenticate, unauthenticate } = useFlowCurrentUser()


	return (
		<div className="page-container">
			<div className="card">
				<h1 className="card-title">Wallet Discovery</h1>
				<p className="card-subtitle">
					Connect your wallet to get started
				</p>

				{user ? (
					<div className="space-y-4">
						<p className="connected-text">
							Connected as:{' '}
							<span className="connected-username">
								{user?.addr}
							</span>
						</p>
						<button
							onClick={unauthenticate}
							className="button button-disconnect"
						>
							Disconnect Wallet
						</button>
					</div>
				) : (
					<button onClick={authenticate} className="button button-connect">
						Connect Wallet
					</button>
				)}
				<TransactionButton
  transaction={myTransaction}
  label="Say Hello"
  variant="primary"
  mutation={{
    onSuccess: (txId) => console.log("Transaction sent:", txId),
    onError: (error) => console.error("Transaction failed:", error),
  }}
/>
			</div>
		</div>
	);
}


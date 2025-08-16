import PayAsYouGoBilling from 0xPayAsYouGoBilling

/// Provider charges a user for usage under a monthly capped allowance
/// The provider must be the configured provider in the allowance
transaction(
    user: Address,
    amount: UFix64
) {
    prepare(acct: &Account) {
        let cap = getAccount(user).capabilities.get<&PayAsYouGoBilling.Allowance>(PayAsYouGoBilling.AllowancePublicPath)!
        let ref = cap.borrow() ?? panic("Allowance not found")
        let cfg = ref.getConfig()
        pre {
            cfg.provider == acct.address: "Caller is not the configured provider"
        }
        // This will enforce minCharge and remaining capacity internally
        ref.charge(amount: amount)
    }
} 
import "FungibleToken"
import "PayAsYouGoBilling"

/// User creates a pay-as-you-go allowance for a provider
/// Saves the resource to storage and links a public capability restricted to Charge
transaction(
    userVaultPath: StoragePath,
    provider: Address,
    providerReceiverPath: PublicPath,
    minCharge: UFix64,
    monthlyMax: UFix64,
    // Defaults to ~30 days: 30 * 24 * 60 * 60 = 2592000.0
    periodSeconds: UFix64
) {
    prepare(acct: auth(SaveValue, IssueStorageCapabilityController, PublishCapability, Storage) &Account) {
        let userVaultCap = acct.capabilities.storage.issue<auth(FungibleToken.Withdraw) &{FungibleToken.Vault}>(userVaultPath)
        let providerReceiverCap = getAccount(provider)
            .capabilities.get<&{FungibleToken.Receiver}>(providerReceiverPath)!

        let allowance <- PayAsYouGoBilling.createAllowance(
            userVaultCap: userVaultCap,
            providerReceiverCap: providerReceiverCap,
            minCharge: minCharge,
            monthlyMax: monthlyMax,
            periodSeconds: periodSeconds,
            user: acct.address,
            provider: provider
        )

        acct.storage.save(<-allowance, to: PayAsYouGoBilling.AllowanceStoragePath)

        // Link a public capability restricted to the Charge interface for the provider to use
        let cap = acct.capabilities.storage.issue<&PayAsYouGoBilling.Allowance>(PayAsYouGoBilling.AllowanceStoragePath)
        acct.capabilities.publish(cap, at: PayAsYouGoBilling.AllowancePublicPath)
    }
} 
# ETHGlobal Hackathon

## Product Overview
A marketplace for service contracts where providers publish services and users subscribe. Services can be priced as pay‑as‑you‑go (with a usage cap) or as recurring subscriptions (monthly or yearly). Subscribers can always see their current usage (for pay‑as‑you‑go) or their next payment date (for subscriptions).

## Pricing Models
- **Pay‑as‑you‑go with cap**
  - Define usage unit (e.g., requests, credits, minutes)
  - Set price per unit
  - Set a billing period cap (e.g., 10,000 requests per month)
  - When the cap is reached for the period, usage is paused until the next period or top‑up
- **Monthly subscription**
  - Flat fee per month
  - Auto‑renews each month until canceled
- **Yearly subscription**
  - Flat fee per year
  - Auto‑renews each year until canceled

## User Flows

### Create a Service Contract (Provider)
1. Start new service contract
2. Enter details: name, description, service URL/docs
3. Choose pricing model: Pay‑as‑you‑go (with cap) or Monthly/Yearly
4. Configure pricing:
   - PAYG: usage unit, price per unit, period cap, reset cadence (e.g., monthly)
   - Subscription: monthly or yearly price, trial/grace (optional)
5. Select payment token and payout address
6. Review and publish contract

### Discover and Subscribe (Subscriber)
1. Browse available services
2. Open a service to view details: pricing, terms, limits
3. Subscribe:
   - PAYG: approve spending and confirm enrollment
   - Subscription: approve recurring payment and confirm
4. Receive confirmation and access credentials (if applicable)

### Using the Service and Billing
- **PAYG**
  - Usage accumulates in the current period
  - Charges accrue based on units consumed up to the cap
  - If cap is reached, usage pauses until reset or top‑up
- **Subscriptions (Monthly/Yearly)**
  - Access is active while the subscription is current
  - The next payment date is scheduled at renewal interval

### Subscriber Dashboard
- See all active subscriptions
- For each PAYG contract: show current period usage and cap (e.g., 2,340 / 10,000 requests)
- For each subscription: show next payment date (e.g., renews on 2025‑09‑05)
- View invoices/receipts and manage cancellation

### Provider Dashboard
- See all published service contracts
- Monitor subscribers, revenue, and usage
- Update contract details and pricing (where allowed)
- Pause/resume contract availability

## Key Data Shown Per Subscription
- **PAYG**: current period usage, cap, estimated cost to date, period reset date
- **Monthly/Yearly**: status (active/paused/canceled), next payment date, last payment receipt

## Notes
- Caps and resets are period‑based (e.g., monthly). When the period resets, PAYG usage returns to zero.
- Subscriptions auto‑renew unless canceled before the next payment date.

## Planned Pages and Routes
- **Home**: `/`
  - Discover featured services, search/browse categories
- **Service Details**: `/services/[serviceId]`
  - Contract overview, pricing model (PAYG/Monthly/Yearly), subscribe CTA
- **Create Service (Provider)**: `/provider/services/new`
  - Wizard to define details, pricing, caps, payout address
- **Provider Services**: `/provider/services`
  - List of provider’s contracts, status, quick actions
- **Provider Service Analytics**: `/provider/services/[serviceId]`
  - Subscribers, revenue, usage charts, edit controls
- **Subscriber Dashboard**: `/account/subscriptions`
  - All active subscriptions; PAYG usage and caps; next payment dates
- **Subscription Detail**: `/account/subscriptions/[subscriptionId]`
  - Invoices/receipts, cancel/pause, credentials/API keys
- **Billing & Payments**: `/account/billing`
  - Payment methods, invoices, tax info
- **Auth**: `/login`, `/signup`
  - Entry points for authentication/onboarding
- **Docs/Help**: `/docs`
  - Integration guides, FAQs, terms
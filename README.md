# Youth Sports Fee Calculator 🏆

**Figure out what your travel sports organization is actually paying in payment processing fees — and what you could save.**

Most travel baseball, soccer, and basketball programs collect $500–$3,000+ per player per season. Whether you're using Venmo, TeamSnap, Cheddar Up, or cash and checks, there are real costs you might not be seeing.

This calculator helps you:
- Compare payment processing costs across platforms
- See the true cost of TeamSnap, Cheddar Up, LeagueApps, and other providers
- Calculate savings from offering ACH bank payments vs credit cards
- Model the impact of payment plans on roster retention

## Quick Start

```bash
npx youth-sports-fee-calculator
```

Or use it in your browser: **[rosterpay.io/compare](https://rosterpay.io/compare)**

## Platform Fee Comparison

| Platform | Monthly Fee | Card Processing | Per-Transaction | ACH Available |
|----------|------------|-----------------|-----------------|---------------|
| **Venmo/Zelle** | Free | Free (P2P) | Free | N/A |
| **Square** | Free | 2.6% + 10¢ | — | No |
| **TeamSnap** | $0–$24.99/team | 3.25% + $1.50 | $3.50/player/mo | No |
| **Cheddar Up** | $0–$39/mo | 2.9% + 30¢ | — | +$1.25 ACH |
| **LeagueApps** | Custom | 2.95% + $1.50 | — | No |
| **SportsEngine** | Custom | 3.25% + 30¢ | — | No |
| **RosterPay** | **Free** | 2.9% + 30¢ | **$0** | **0.8% cap $5** |

### The Hidden Costs Most Directors Miss

**Venmo/Zelle** seems free, but:
- Creates a 1099-K tax nightmare if you receive $600+ (IRS threshold since 2024)
- No payment tracking — you're managing a spreadsheet
- No auto-reminders — you're chasing parents via text
- No "cleared to play" tracking
- One wrong Venmo handle = lost payment

**TeamSnap** seems affordable, but:
- $3.50/player/month × 50 players × 4 months = **$700/season** just in platform fees
- 3.25% + $1.50 per payment: a $200 installment costs **$8.00** in fees (4% effective)
- That $1.50 flat fee destroys installment plan economics
- Free tier is ad-supported and limited

## Real-World Examples

### Example 1: 50-Player Travel Baseball Organization
- Season fee: $1,500/player
- Total collected: $75,000/season

| Platform | Processing Fees | Platform Fees | **Total Cost** |
|----------|----------------|---------------|----------------|
| TeamSnap (Teams plan) | $2,512 | $700 | **$3,212** |
| Cheddar Up (Pro) | $2,205 | $468 | **$2,673** |
| **RosterPay** | $2,190 | $0 | **$2,190** |

**Savings with RosterPay: $483–$1,022/season**

### Example 2: 150-Player Soccer Club
- Season fee: $800/player
- Total collected: $120,000/season
- Parents pay in 4 installments ($200 each)

| Platform | Processing Fees | Platform Fees | **Total Cost** |
|----------|----------------|---------------|----------------|
| TeamSnap | $4,800 + $900 txn fees | $2,100 | **$7,800** |
| **RosterPay** | $3,660 | $0 | **$3,660** |

**Savings with RosterPay: $4,140/season** — that's a tournament entry fee for 3 teams.

### Example 3: Same Club, Parents Use ACH Bank Payment
- If 60% of parents pay via ACH instead of card:

| Payment Method | Cost on $800 | Per-Player Savings |
|---------------|-------------|-------------------|
| Credit Card (2.9% + 30¢) | $23.50 | — |
| ACH (0.8% cap $5) | $5.00 | **$18.50** |

60% of 150 players × $18.50 = **$1,665 additional savings**

## The Payment Plan Problem

Travel sports isn't cheap. Season fees of $1,500–$3,000 are normal. But requiring full payment upfront means:

- **30% of families** consider dropping out due to cost timing (not total cost)
- Teams scramble for last-minute roster replacements
- Coaches lose players they've been developing

**Payment plans fix this**, but only if the per-transaction fees don't eat you alive:

| Fee per $200 installment | TeamSnap | RosterPay |
|--------------------------|----------|-----------|
| Processing fee | $8.00 (4%) | $6.10 (3.05%) |
| Platform fee | $3.50/player/mo | $0 |
| **Cost for 4 installments** | **$46.00** | **$24.40** |

That's nearly **2x the cost** on TeamSnap for the same payment plan.

## What is RosterPay?

[RosterPay](https://rosterpay.io) is a free payment platform built specifically for travel sports organizations. No monthly fees, no per-player fees, no platform costs. Parents pay standard Stripe processing (2.9% + 30¢ card, 0.8% ACH), and organizations keep everything else.

**Key features:**
- ⚾ Flexible payment plans (2–6 installments)
- ✅ "Cleared to play" tracking
- 📱 Auto payment reminders
- 👥 Guest checkout (parents don't need accounts)
- 💰 ACH bank payments (saves ~$18/player vs card)
- 📊 Financial dashboard with income vs expenses
- 🎟️ Discount codes and sibling discounts
- 🏦 Instant payouts to org bank account via Stripe

**Website:** [rosterpay.io](https://rosterpay.io)
**Compare platforms:** [rosterpay.io/compare](https://rosterpay.io/compare)
**Interactive demo:** [rosterpay.io/demo](https://rosterpay.io/demo)

## CLI Usage

```bash
# Install
npm install -g youth-sports-fee-calculator

# Interactive mode
youth-sports-fee-calculator

# Quick calculation
youth-sports-fee-calculator --players 50 --fee 1500 --installments 3

# Compare specific platforms
youth-sports-fee-calculator --compare teamsnap,rosterpay,cheddarup
```

## API

```javascript
const { comparePlatforms } = require('youth-sports-fee-calculator');

const result = comparePlatforms({
  players: 50,
  seasonFee: 1500,      // dollars
  installments: 3,       // payment plan splits
  achPercent: 0.4,       // 40% pay via ACH
});

console.log(result);
// {
//   teamsnap: { total: 3212, processing: 2512, platform: 700 },
//   cheddarup: { total: 2673, processing: 2205, platform: 468 },
//   rosterpay: { total: 2190, processing: 2190, platform: 0 },
//   savings: { vsTeamsnap: 1022, vsCheddarup: 483 }
// }
```

## Data Sources

- Stripe standard pricing: [stripe.com/pricing](https://stripe.com/pricing)
- TeamSnap pricing: [teamsnap.com/pricing](https://www.teamsnap.com/pricing)
- Cheddar Up pricing: [cheddarup.com/pricing](https://www.cheddarup.com/pricing)
- IRS 1099-K threshold: [irs.gov](https://www.irs.gov/businesses/understanding-your-form-1099-k)
- Travel sports cost data: Aggregated from r/Homeplate, r/TravelBall, youth sports surveys

## Contributing

Found an error in the fee calculations? Platform changed their pricing? Open a PR.

## License

MIT — use this however you want. We built this because travel sports directors deserve better tools.

---

*Built by the team at [RosterPay](https://rosterpay.io) — the free payment platform for travel sports.*

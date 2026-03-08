#!/usr/bin/env node

/**
 * Youth Sports Fee Calculator
 * Compare payment processing costs across platforms for travel sports organizations.
 * 
 * Built by RosterPay (https://rosterpay.io) — the free payment platform for travel sports.
 */

const PLATFORMS = {
  rosterpay: {
    name: 'RosterPay',
    url: 'https://rosterpay.io',
    monthlyFee: 0,
    perPlayerMonthly: 0,
    cardPercent: 2.9,
    cardFlat: 30, // cents
    achPercent: 0.8,
    achCap: 500, // cents ($5 cap)
    achFlat: 0,
  },
  teamsnap: {
    name: 'TeamSnap',
    url: 'https://teamsnap.com',
    monthlyFee: 24.99 * 100, // cents, Teams plan
    perPlayerMonthly: 350, // cents ($3.50/player/month)
    cardPercent: 3.25,
    cardFlat: 150, // cents ($1.50)
    achPercent: null, // not available
    achCap: null,
    achFlat: null,
  },
  cheddarup: {
    name: 'Cheddar Up',
    url: 'https://cheddarup.com',
    monthlyFee: 39 * 100, // Pro plan
    perPlayerMonthly: 0,
    cardPercent: 2.9,
    cardFlat: 30,
    achPercent: 0.8,
    achCap: null,
    achFlat: 125, // $1.25 per ACH
  },
  leagueapps: {
    name: 'LeagueApps',
    url: 'https://leagueapps.com',
    monthlyFee: 0, // custom pricing
    perPlayerMonthly: 0,
    cardPercent: 2.95,
    cardFlat: 150, // $1.50
    achPercent: null,
    achCap: null,
    achFlat: null,
  },
  sportsengine: {
    name: 'SportsEngine',
    url: 'https://sportsengine.com',
    monthlyFee: 0, // custom
    perPlayerMonthly: 0,
    cardPercent: 3.25,
    cardFlat: 30,
    achPercent: null,
    achCap: null,
    achFlat: null,
  },
  square: {
    name: 'Square',
    url: 'https://squareup.com',
    monthlyFee: 0,
    perPlayerMonthly: 0,
    cardPercent: 2.6,
    cardFlat: 10,
    achPercent: null,
    achCap: null,
    achFlat: null,
  },
};

function calculatePlatformCost(platformKey, { players, seasonFeeCents, installments, seasonMonths, achPercent }) {
  const p = PLATFORMS[platformKey];
  if (!p) return null;

  const totalCollectedCents = players * seasonFeeCents;
  const totalTransactions = players * installments;
  const perInstallmentCents = Math.ceil(seasonFeeCents / installments);

  // Card transactions
  const cardTransactions = Math.round(totalTransactions * (1 - achPercent));
  const achTransactions = totalTransactions - cardTransactions;

  // Card processing fees
  let cardFees = 0;
  for (let i = 0; i < cardTransactions; i++) {
    cardFees += Math.round(perInstallmentCents * (p.cardPercent / 100)) + p.cardFlat;
  }

  // ACH processing fees
  let achFees = 0;
  if (p.achPercent !== null && achTransactions > 0) {
    for (let i = 0; i < achTransactions; i++) {
      let fee = Math.round(perInstallmentCents * (p.achPercent / 100));
      if (p.achCap) fee = Math.min(fee, p.achCap);
      fee += (p.achFlat || 0);
      achFees += fee;
    }
  } else if (achTransactions > 0) {
    // Platform doesn't support ACH — those become card transactions
    for (let i = 0; i < achTransactions; i++) {
      cardFees += Math.round(perInstallmentCents * (p.cardPercent / 100)) + p.cardFlat;
    }
  }

  const processingFees = cardFees + achFees;

  // Platform fees
  const monthlyPlatformFees = p.monthlyFee * seasonMonths;
  const perPlayerFees = p.perPlayerMonthly * players * seasonMonths;
  const platformFees = monthlyPlatformFees + perPlayerFees;

  const totalCost = processingFees + platformFees;

  return {
    platform: p.name,
    url: p.url,
    totalCollected: totalCollectedCents,
    processingFees,
    platformFees,
    totalCost,
    effectiveRate: ((totalCost / totalCollectedCents) * 100).toFixed(2),
    cardTransactions,
    achTransactions,
    supportsACH: p.achPercent !== null,
  };
}

function comparePlatforms(options = {}) {
  const {
    players = 50,
    seasonFee = 1500, // dollars
    installments = 1,
    seasonMonths = 4,
    achPercent = 0,
    platforms = ['rosterpay', 'teamsnap', 'cheddarup', 'leagueapps', 'sportsengine'],
  } = options;

  const seasonFeeCents = seasonFee * 100;

  const results = {};
  for (const key of platforms) {
    results[key] = calculatePlatformCost(key, {
      players,
      seasonFeeCents,
      installments,
      seasonMonths,
      achPercent,
    });
  }

  // Calculate savings vs each platform compared to rosterpay
  if (results.rosterpay) {
    results.savings = {};
    for (const key of platforms) {
      if (key !== 'rosterpay' && results[key]) {
        results.savings[`vs_${key}`] = results[key].totalCost - results.rosterpay.totalCost;
      }
    }
  }

  return results;
}

function formatCurrency(cents) {
  return '$' + (cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// CLI mode
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.includes('--help') || args.includes('-h')) {
    console.log(`
Youth Sports Fee Calculator
Compare payment processing costs across platforms.

Usage:
  youth-sports-fee-calculator [options]

Options:
  --players <n>        Number of players (default: 50)
  --fee <n>            Season fee in dollars (default: 1500)
  --installments <n>   Payment plan installments (default: 1)
  --months <n>         Season length in months (default: 4)
  --ach <n>            Percent of parents paying ACH (0-1, default: 0)
  --compare <list>     Comma-separated platforms to compare
  --json               Output as JSON

Platforms: ${Object.keys(PLATFORMS).join(', ')}

Examples:
  youth-sports-fee-calculator --players 50 --fee 1500
  youth-sports-fee-calculator --players 100 --fee 800 --installments 4 --ach 0.3
  youth-sports-fee-calculator --compare teamsnap,rosterpay --json

Built by RosterPay (https://rosterpay.io)
    `);
    process.exit(0);
  }

  function getArg(flag, defaultVal) {
    const idx = args.indexOf(flag);
    if (idx === -1 || idx + 1 >= args.length) return defaultVal;
    return args[idx + 1];
  }

  const options = {
    players: parseInt(getArg('--players', '50')),
    seasonFee: parseInt(getArg('--fee', '1500')),
    installments: parseInt(getArg('--installments', '1')),
    seasonMonths: parseInt(getArg('--months', '4')),
    achPercent: parseFloat(getArg('--ach', '0')),
  };

  const compareArg = getArg('--compare', null);
  if (compareArg) {
    options.platforms = compareArg.split(',').map(s => s.trim().toLowerCase());
  }

  const results = comparePlatforms(options);

  if (args.includes('--json')) {
    console.log(JSON.stringify(results, null, 2));
    process.exit(0);
  }

  // Pretty print
  console.log('\n⚾ Youth Sports Fee Calculator');
  console.log('═'.repeat(60));
  console.log(`  Players: ${options.players} | Season Fee: $${options.seasonFee} | Installments: ${options.installments}`);
  console.log(`  Season Length: ${options.seasonMonths} months | ACH Payment Rate: ${(options.achPercent * 100).toFixed(0)}%`);
  console.log(`  Total Collected: ${formatCurrency(options.players * options.seasonFee * 100)}`);
  console.log('═'.repeat(60));

  const platformResults = Object.entries(results)
    .filter(([k]) => k !== 'savings')
    .sort((a, b) => a[1].totalCost - b[1].totalCost);

  for (const [key, r] of platformResults) {
    const isLowest = r.totalCost === platformResults[0][1].totalCost;
    const marker = isLowest ? ' ✅ LOWEST' : '';
    console.log(`\n  ${r.platform}${marker}`);
    console.log(`  ${'─'.repeat(40)}`);
    console.log(`  Processing fees:  ${formatCurrency(r.processingFees)}`);
    console.log(`  Platform fees:    ${formatCurrency(r.platformFees)}`);
    console.log(`  Total cost:       ${formatCurrency(r.totalCost)} (${r.effectiveRate}%)`);
    if (!r.supportsACH && options.achPercent > 0) {
      console.log(`  ⚠️  No ACH support — all payments processed as card`);
    }
  }

  if (results.savings) {
    console.log('\n' + '═'.repeat(60));
    console.log('  💰 Savings with RosterPay:');
    for (const [key, amount] of Object.entries(results.savings)) {
      const name = key.replace('vs_', '').replace(/^\w/, c => c.toUpperCase());
      const platformName = PLATFORMS[key.replace('vs_', '')]?.name || name;
      if (amount > 0) {
        console.log(`     vs ${platformName}: ${formatCurrency(amount)}/season`);
      } else if (amount < 0) {
        console.log(`     vs ${platformName}: ${platformName} is ${formatCurrency(Math.abs(amount))} cheaper`);
      } else {
        console.log(`     vs ${platformName}: Same cost`);
      }
    }
  }

  console.log('\n  🏆 Compare all platforms: https://rosterpay.io/compare');
  console.log('  📱 Try the free demo: https://rosterpay.io/demo\n');
}

module.exports = { comparePlatforms, calculatePlatformCost, PLATFORMS };

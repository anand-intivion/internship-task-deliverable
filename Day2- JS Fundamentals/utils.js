// Sample dataset
export const sampleAccounts = [
  { id: 1, company: "Acme Corp", industry: "Technology", country: "USA", owner: "Priya", tier: "Enterprise", revenue: 950000 },
  { id: 2, company: "FinEdge", industry: "Finance", country: "India", owner: "Rohan", tier: "Enterprise", revenue: 1200000 },
  { id: 3, company: "MediCore", industry: "Healthcare", country: "USA", owner: "Sarah", tier: "Growth", revenue: 420000 },
  { id: 4, company: "GreenLeaf", industry: "Retail", country: "UK", owner: "Liam", tier: "Starter", revenue: 150000 },
  { id: 5, company: "CloudNova", industry: "Technology", country: "India", owner: "Priya", tier: "Enterprise", revenue: 880000 },
  { id: 6, company: "VaultBank", industry: "Finance", country: "UK", owner: "Liam", tier: "Enterprise", revenue: 1450000 },
  { id: 7, company: "BioPulse", industry: "Healthcare", country: "India", owner: "Rohan", tier: "Growth", revenue: 310000 }
];

// 1. Group by industry (reduce)
export const groupByIndustry = (accounts) =>
  accounts.reduce((acc, item) => {
    const key = item.industry;
    acc[key] = acc[key] ? [...acc[key], item] : [item];
    return acc;
  }, {});

// 2. Top 5 by revenue (spread + sort + slice)
export const getTop5ByRevenue = (accounts) =>
  [...accounts].sort((a, b) => b.revenue - a.revenue).slice(0, 5);

// 3. Find by company (find + strict equality ===)
export const findByCompany = (accounts, companyName) =>
  accounts.find((acc) => acc.company.toLowerCase() === companyName.trim().toLowerCase()) || null;

// 4. Total revenue per country (reduce + destructuring)
export const totalRevenueByCountry = (accounts) =>
  accounts.reduce((totals, { country, revenue }) => {
    totals[country] = (totals[country] || 0) + revenue;
    return totals;
  }, {});

// 5. Filter by tier (filter + strict equality ===)
export const getAccountsByTier = (accounts, tier) =>
  accounts.filter((acc) => acc.tier === tier);

// 6. Map formatted summary strings (map + destructuring)
export const getAccountSummaries = (accounts) =>
  accounts.map(({ company, industry, revenue }) => `${company} (${industry}) - $${revenue.toLocaleString()}`);

// 7. Check if any account exceeds revenue threshold (some)
export const hasHighValueAccount = (accounts, threshold = 1000000) =>
  accounts.some((acc) => acc.revenue >= threshold);

// 8. Merge updates using rest & spread operators
export const mergeAccountUpdates = (account, ...patches) =>
  patches.reduce((updated, patch) => ({ ...updated, ...patch }), { ...account });

// 9. Multi-criteria filter with default destructuring
export const filterAccounts = (accounts, { industry = null, country = null, minRevenue = 0 } = {}) =>
  accounts.filter((acc) => {
    const matchIndustry = !industry || acc.industry === industry;
    const matchCountry = !country || acc.country === country;
    return matchIndustry && matchCountry && acc.revenue >= minRevenue;
  });

// 10. Object demonstrating `this` keyword + JSON serialization
export const portfolioReporter = {
  currency: "USD",
  formatTotal(accounts) {
    const sum = accounts.reduce((total, acc) => total + acc.revenue, 0);
    return `${this.currency} ${sum.toLocaleString()}`;
  },
  toJSON(accounts) {
    return JSON.stringify(accounts, null, 2);
  }
};
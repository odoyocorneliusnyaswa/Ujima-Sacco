import { Member, AIAgent, SubCountyMetric, HarvestCycleMonth, TrailMemoryLog } from './types';

export const INITIAL_MEMBERS: Member[] = [
  {
    id: 'M-001',
    name: 'Amara Okello',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAl-vjJrgD3ObE11cAVBizzqYotPrKSzahERcFsB3onnFnAJ7D8QvNJ0fXhXFCtUaZAOx-nKuWtqLNueIyVV0PlF89KFmyHhUcwD5bp-5xtPGjKPqsQ_UgeOtDqJmehQHvgJhGrYNfrpmmS9WjOq2dmVfiGBTxvQZ6TX2wAuOgReXKGJKuAp1YmYK1QN6FSc4geN54T39IsFXoeuZT8kqrqSWRsMZCphKUobgsb3S3ID-DfGl9ZTlHDPkgiqh-XXOYYXRRrPvrlaeoq',
    avatarAlt: '"The Shea Trader" — Amara Okello: Close-up portrait of a middle-aged East African woman with a warm, resilient expression, wearing traditional patterned fabric.',
    county: 'Busia County',
    crops: 'Shea Margins / Wild Herbs',
    cooperative: 'Busia Women Shea & Soap Cooperative',
    children: 4,
    status: 'Manual Review Required',
    originalStatus: 'Manual Review Required',
    flagType: 'Bias',
    complianceCheck: 92,
    depthAnalysis: 78,
    opportunityMatch: 45,
    requestedAmount: 320,
    repaymentPeriod: 6,
    explanation: 'Traditional credit model rejects based on erratic cash flow. TRAIL Memory suggests seasonal shea harvest peaks in 3 weeks, which will multiply daily cash buffers by 4.2x.',
    biasExplanationDetail: 'Traditional predictive scoring engines are heavily indexed on static daily bank ledger balances. For cooperative gatherers like Amara, cash inflows are highly volatile but seasonally secured. Denying this micro-loan would exclude a high-integrity community leader due to banking bias against micro-rural cash distribution rhythms.',
    cropYieldScore: 84,
    trailTrustScore: 95,
    harvestCycleStage: 'Pre-Harvest (3 weeks to peak)',
    phone: '+254 712 345 678',
    notes: 'Elder of her sub-cooperative. Has brought 12 other women into the ledger program with 100% micro-repayment rate historically.'
  },
  {
    id: 'M-002',
    name: 'Samuel Wekesa',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQZzISgIMWIzzo-nWsUfOtOJL1zZW0GFJw_EQUH3H-OThFvB-qQSDO7el2XnqDoC2ciKX3jGFud_PViDuYH1LYKwluJ3rFLEEEG4t9RBrYwo4fma43adJI5dJiY58vzWt1HC3BSGrTW2_ZLJTzldeuSI0y8mhscCZJxwY4qa_Mk62lWNUsxd45-IvddzBbhemBiAbtFmNGZCQfIuMgPucHQVLTs7YwTLVtuyb93X2dfiojO8h2hTpvqh6rwRNwqr_2YiMR-y0zQaAG',
    avatarAlt: 'Samuel Wekesa: Portrait of a young male Kenyan farmer standing confident and hopeful in a lush green maize field holding a digital tablet.',
    county: 'Bungoma County',
    crops: 'High-yield Maize & Soybeans',
    cooperative: 'Bungoma Agro-Progressive Syndicate',
    children: 3,
    status: 'High Stress Flag',
    originalStatus: 'High Stress Flag',
    flagType: 'Drought',
    complianceCheck: 88,
    depthAnalysis: 82,
    opportunityMatch: 70,
    requestedAmount: 450,
    repaymentPeriod: 8,
    explanation: 'Hunter AI detected 15% reduction in local moisture via ESA satellite. Member has exemplary repayment record but current timelines require an emergency adjustment to match late maturation.',
    biasExplanationDetail: 'Extreme localized heat anomalies in northern Bungoma delayed the maize maturation period by 18 days. The Hunter AI automatically flagged this stress anomaly. Repayment adjustments safeguard trust and prevent technical defaults, aligning the ledger dynamically with real ecological cycles.',
    cropYieldScore: 71,
    trailTrustScore: 98,
    harvestCycleStage: 'Delayed Maturation (Undergoing hydration)',
    phone: '+254 723 987 654',
    notes: 'Excellent user of mobile alerts. Active promoter of conservation agriculture.'
  },
  {
    id: 'M-003',
    name: 'Nekesa Wafula',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    avatarAlt: 'Nekesa Wafula close-up',
    county: 'Busia County',
    crops: 'Organic Cassava & Groundnuts',
    cooperative: 'Matayos Cassava Value-Add Circle',
    children: 5,
    status: 'Approved (Dignity Path)',
    originalStatus: 'Approved (Dignity Path)',
    flagType: 'None',
    complianceCheck: 95,
    depthAnalysis: 89,
    opportunityMatch: 90,
    requestedAmount: 200,
    repaymentPeriod: 4,
    explanation: 'Fully compliant approval. Cassava root processing units secured via cooperative grant matching, with steady local domestic consumer demand.',
    biasExplanationDetail: 'Initially flagged for low conventional asset collateral. Re-evaluated using TRAIL community co-signing trust indicators and approved automatically via Guardian agent routing.',
    cropYieldScore: 91,
    trailTrustScore: 92,
    harvestCycleStage: 'Harvested & In Processing',
    phone: '+254 734 567 890',
    notes: 'Cooperative treasurer. Received 2025 agricultural modernization certificate.'
  },
  {
    id: 'M-004',
    name: 'Juma Omondi',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    avatarAlt: 'Juma Omondi close-up',
    county: 'Busia County',
    crops: 'Upland Cotton & Sunflower',
    cooperative: 'Butula Cotton Growers Association',
    children: 2,
    status: 'Approved (Dignity Path)',
    originalStatus: 'Approved (Dignity Path)',
    flagType: 'None',
    complianceCheck: 91,
    depthAnalysis: 76,
    opportunityMatch: 81,
    requestedAmount: 350,
    repaymentPeriod: 6,
    explanation: 'Approved. Cotton pricing indices stabilized through wholesale fair-trade forward-contracts in Kisumu.',
    biasExplanationDetail: 'Approved under standard cooperative-backed structures. Standard predictive metrics adjusted to credit for forward-pricing guarantees of the co-op.',
    cropYieldScore: 82,
    trailTrustScore: 89,
    harvestCycleStage: 'Flowering Stage (Sowing complete)',
    phone: '+254 711 222 333',
    notes: 'First-time borrower under the Ujima ledger, but highly vouched by district agronomist.'
  },
  {
    id: 'M-005',
    name: 'Miriam Chepngetich',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    avatarAlt: 'Miriam Chepngetich close-up',
    county: 'Trans-Nzoia County',
    crops: 'Organic Wheat & Potatoes',
    cooperative: 'Cherangany Organic Producers',
    children: 3,
    status: 'Pending',
    originalStatus: 'Pending',
    flagType: 'None',
    complianceCheck: 85,
    depthAnalysis: 70,
    opportunityMatch: 65,
    requestedAmount: 600,
    repaymentPeriod: 12,
    explanation: 'Awaiting automatic soil nutrition telemetry logs. Initial checks indicate high community ledger reputation.',
    biasExplanationDetail: 'No immediate bias flags; system is waiting for standard IoT moisture/nitrogen ledger submission due on the 30th of the month.',
    cropYieldScore: 88,
    trailTrustScore: 94,
    harvestCycleStage: 'Early Germination',
    phone: '+254 755 444 666',
    notes: 'Active member of standard soil regeneration schemes.'
  }
];

export const INITIAL_AGENTS: AIAgent[] = [
  {
    id: 'A-01',
    name: 'Scout',
    role: 'Market & Network Intelligence',
    description: 'Scanning new cooperatives, assessing micro-market margins, and evaluating regional credit deficits in Western Kenya.',
    iconName: 'Compass',
    metricLabel: 'Analysis Depth',
    metricValue: 78,
    colorClass: 'text-secondary'
  },
  {
    id: 'A-02',
    name: 'Guardian',
    role: 'Ethical Bias & Compliance Check',
    description: 'Vetting credit decisions for gender equity, seasonal cash flow adjustments, and correcting static bank scoring biases.',
    iconName: 'ShieldAlert',
    metricLabel: 'Compliance Check',
    metricValue: 92,
    colorClass: 'text-primary'
  },
  {
    id: 'A-03',
    name: 'Hunter',
    role: 'Cycle Matching & Agronomics',
    description: 'Identifying localized drought indicators, tracking harvest cycle calendars, matches, and repayment safety brackets.',
    iconName: 'Target',
    metricLabel: 'Opportunity Match',
    metricValue: 45,
    colorClass: 'text-tertiary'
  }
];

export const SUB_COUNTY_METRICS: SubCountyMetric[] = [
  { name: 'Matayos', approvalRate: 89, sampleSize: 142, historicalVariance: 0.8 },
  { name: 'Butula', approvalRate: 76, sampleSize: 98, historicalVariance: 1.4 },
  { name: 'Nambale', approvalRate: 82, sampleSize: 115, historicalVariance: 1.1 },
  { name: 'Funyula', approvalRate: 81, sampleSize: 84, historicalVariance: 1.5 }
];

export const HARVEST_CALENDAR: HarvestCycleMonth[] = [
  {
    id: 'M-OCT',
    monthName: "Oct",
    year: "2024",
    repaymentTargetActive: true,
    harvestWindowActive: true,
    stageName: 'Maize Peak',
    description: 'Maize harvest peak in lower floodplains. Dynamic repayment rates adjusted down to accommodate physical milling times.',
    fillPercentage: 50,
    specialEvent: 'maize'
  },
  {
    id: 'M-NOV',
    monthName: "Nov",
    year: "2024",
    repaymentTargetActive: true,
    harvestWindowActive: true,
    stageName: 'Matooke Harvest',
    description: 'High yield banana shipping peaks. Repayment rates match cooperative transport logs automatically.',
    fillPercentage: 80,
    specialEvent: 'matooke'
  },
  {
    id: 'M-DEC',
    monthName: "Dec",
    year: "2024",
    repaymentTargetActive: true,
    harvestWindowActive: false,
    stageName: 'Bonus Repayment Cycle',
    description: 'Holiday local consumption markets spike. Bonus cycles match high organic local market prices.',
    fillPercentage: 100,
    specialEvent: 'celebration'
  },
  {
    id: 'M-JAN',
    monthName: "Jan",
    year: "2025",
    repaymentTargetActive: false,
    harvestWindowActive: false,
    stageName: 'Post-Harvest Lull',
    description: 'Land recovery phase. Zero dynamic penalties activated. Grace period for next cycle preparation.',
    fillPercentage: 0,
    specialEvent: 'lull'
  },
  {
    id: 'M-FEB',
    monthName: "Feb",
    year: "2025",
    repaymentTargetActive: false,
    harvestWindowActive: true,
    stageName: 'Sowing Phase',
    description: 'Seeds, organic manure distribution matched by cooperative credit drops.',
    fillPercentage: 40,
    specialEvent: 'sowing'
  },
  {
    id: 'M-MAR',
    monthName: "Mar",
    year: "2025",
    repaymentTargetActive: true,
    harvestWindowActive: false,
    stageName: 'Long Rains Lending',
    description: 'High liquidity deployment matched to rainfall sensors. Smart contracts initiate crop-failure safety rules.',
    fillPercentage: 60,
    specialEvent: 'rains'
  }
];

export const TRAIL_LOGS: TrailMemoryLog[] = [
  {
    id: 'TL-101',
    timestamp: '2026-05-26 09:12:30',
    memberId: 'M-001',
    memberName: 'Amara Okello',
    category: 'Community Trust',
    icon: 'Users',
    title: 'Cooperative Co-Signing Ledger Entry',
    summary: 'Trust vouched for by 14 members of Busia Women Shea Guild. Historical credit capacity rated Excellent.',
    integrityVerified: true,
    blockHash: '0x3f5c...a891'
  },
  {
    id: 'TL-102',
    timestamp: '2026-05-25 14:02:44',
    memberId: 'M-002',
    memberName: 'Samuel Wekesa',
    category: 'Satellite',
    icon: 'CloudRain',
    title: 'Moisture Level Telemetry Logged',
    summary: 'Sentine-2 band assessment shows localized soil moisture drop to 0.42 m³/m³ (18% below seasonal avg). Triggering early stress alert.',
    integrityVerified: true,
    blockHash: '0x99a4...f01e'
  },
  {
    id: 'TL-103',
    timestamp: '2026-05-24 11:20:15',
    memberId: 'M-003',
    memberName: 'Nekesa Wafula',
    category: 'Yield Record',
    icon: 'CheckSquare',
    title: 'Mill Scale Certificate Vouched',
    summary: 'Busia Mill certifies receipt of 2.1 metric tonnes of organic cassava starch with 98% purity.',
    integrityVerified: true,
    blockHash: '0xb231...7ee8'
  },
  {
    id: 'TL-104',
    timestamp: '2026-05-23 08:44:12',
    memberId: 'M-004',
    memberName: 'Juma Omondi',
    category: 'Repayment',
    icon: 'CreditCard',
    title: 'Co-op Settlement Shared',
    summary: 'Cotton warehouse buyer transfers 14,200 KES directly to Ujima pride escrow for cycle #2.',
    integrityVerified: true,
    blockHash: '0x45a2...b401'
  }
];

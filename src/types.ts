export type LoanStatus = 'Manual Review Required' | 'High Stress Flag' | 'Approved (Dignity Path)' | 'Schedule Adjusted' | 'Normal' | 'Pending';

export interface Member {
  id: string;
  name: string;
  avatar: string;
  avatarAlt: string;
  county: string;
  crops: string;
  cooperative: string;
  children: number;
  status: LoanStatus;
  originalStatus: LoanStatus;
  flagType: 'Bias' | 'Drought' | 'None';
  complianceCheck: number; // percentage
  depthAnalysis: number; // percentage
  opportunityMatch: number; // percentage
  requestedAmount: number; // in USD
  repaymentPeriod: number; // in months
  explanation: string;
  biasExplanationDetail: string;
  cropYieldScore: number; // out of 100
  trailTrustScore: number; // out of 100
  harvestCycleStage: string;
  phone: string;
  notes: string;
}

export interface AIAgent {
  id: string;
  name: string;
  role: string;
  description: string;
  iconName: string;
  metricLabel: string;
  metricValue: number;
  colorClass: string;
}

export interface SubCountyMetric {
  name: string;
  approvalRate: number;
  sampleSize: number;
  historicalVariance: number;
}

export interface HarvestCycleMonth {
  id: string;
  monthName: string;
  year: string;
  repaymentTargetActive: boolean;
  harvestWindowActive: boolean;
  stageName: string;
  description: string;
  fillPercentage: number;
  specialEvent?: 'celebration' | 'lull' | 'sowing' | 'maize' | 'matooke' | 'rains';
}

export interface TrailMemoryLog {
  id: string;
  timestamp: string;
  memberId: string;
  memberName: string;
  category: 'Satellite' | 'Community Trust' | 'Yield Record' | 'Repayment';
  icon: string;
  title: string;
  summary: string;
  integrityVerified: boolean;
  blockHash: string;
}

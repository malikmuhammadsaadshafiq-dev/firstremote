export interface Item {
  id: string;
  data: any;
  createdAt: Date;
}

export interface ScamRiskInput {
  domain: string;
  paymentTerms: string;
  jobDescription: string;
  hasContactInfo: boolean;
  companyName: string;
}

export interface ScamRiskResult {
  legitimacyScore: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  flags: string[];
  payToWorkDetected: boolean;
  mlmIndicators: boolean;
  vagueDescription: boolean;
  missingContactInfo: boolean;
}

export interface JobListing {
  id: string;
  title: string;
  companyId: string;
  description: string;
  experienceYearsRequired: number;
  requiredSkills: string[];
  paymentTerms?: string;
  postedAt: Date;
  domain: string;
  hasContactInfo: boolean;
}

export interface TrueEntryFilterInput {
  listings: JobListing[];
  userSkillLevel: 'none' | 'some' | 'experienced';
  maxExperienceThreshold?: number;
}

export interface TrueEntryFilterResult {
  filteredListings: JobListing[];
  excludedCount: number;
  exclusionReasons: Record<string, string[]>;
}

export interface CompanyRating {
  source: 'glassdoor' | 'bbb' | 'trustpilot';
  score: number;
  reviewCount: number;
  rawRating?: number;
}

export interface CompanyProfile {
  id: string;
  name: string;
  domain: string;
  ratings: CompanyRating[];
  aggregatedScore: number;
  redFlags: string[];
  hasVagueDescription: boolean;
  hasContactInfo: boolean;
  dnaBadges: ('verified' | 'transparent' | 'vague' | 'suspicious')[];
}

export type ApplicationStage = 'applied' | 'interview' | 'offer' | 'rejected' | 'ghosted';

export interface Application {
  id: string;
  userId: string;
  jobId: string;
  companyId: string;
  stage: ApplicationStage;
  appliedAt: Date;
  deadline?: Date;
  followUpSent: boolean;
  followUpTemplate?: string;
  notes: string;
}

export interface ScamReport {
  id: string;
  employerName: string;
  employerDomain?: string;
  patternDescription: string;
  evidence: string[];
  reportedAt: Date;
  reporterId: string;
  status: 'pending' | 'verified' | 'dismissed';
  severity: 'low' | 'medium' | 'high';
}

export interface Resume {
  id: string;
  userId: string;
  content: string;
  extractedKeywords: string[];
  skills: string[];
  experienceLevel: 'entry' | 'mid' | 'senior';
}

export interface ResumeMatchInput {
  resume: Resume;
  jobDescription: string;
  requiredSkills: string[];
}

export interface ResumeMatchResult {
  compatibilityScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  skillGapPercentage: number;
  recommendations: string[];
}

export interface DigestJob {
  jobId: string;
  title: string;
  companyName: string;
  companyScore: number;
  matchPercentage: number;
  postedHoursAgo: number;
  scamRiskScore: number;
}

export interface DailyLegitDigest {
  id: string;
  userId: string;
  generatedAt: Date;
  jobs: DigestJob[];
  userSkillLevel: 'beginner' | 'intermediate' | 'advanced';
  totalAvailable: number;
}

export interface ApiError {
  error: string;
  code: string;
}

export type ValidationResult<T> = 
  | { success: true; data: T }
  | { success: false; error: ApiError };
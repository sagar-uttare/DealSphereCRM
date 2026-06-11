// Types for DealFlow CRM

export type Priority = 'High' | 'Medium' | 'Low';
export type LeadStage = 'Cold' | 'Warm' | 'Hot' | 'In Discussion' | 'Won' | 'Lost';
export type CampaignType = 'Cold' | 'Nurture' | 'Re-engage';
export type CampaignStatus = 'Draft' | 'Scheduled' | 'Sending' | 'Sent' | 'Paused';
export type ActivityType = 'Email' | 'Call' | 'Meeting' | 'LinkedIn' | 'SMS';
export type ActivityStatus = 'Completed' | 'Logged' | 'Scheduled';
export type ActivityOutcome = 'Positive' | 'Negative' | 'Opened' | 'No answer' | 'Accepted' | 'Sent' | 'No Response' | 'Connected';
export type TaskStatus = 'Overdue' | 'Today' | 'This Week' | 'Later' | 'Completed';
export type ContactStatus = 'Active' | 'Cold' | 'Bounced';
export type MeetingType = 'Intro Call' | 'Management Pres' | 'Due Diligence' | 'Closing' | 'Follow-up';
export type MeetingOutcome = 'Positive' | 'Neutral' | 'Pending' | 'Completed';
export type CompanyBucket = 'Tier 1' | 'Tier 2' | 'Tier 3' | 'Watch';
export type CompanySource = 'Inbound' | 'Outbound' | 'Referral' | 'Conference';
export type MeetingLocation = 'Zoom' | 'Google Meet' | 'HQ Board Room';

export interface User {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}

export interface Company {
  id: string;
  name: string;
  sector: string;
  subSector: string;
  country: string;
  employees: number;
  revenue: string;
  bucket: CompanyBucket;
  source: CompanySource;
  createdAt: string;
}

export interface Contact {
  id: string;
  fullName: string;
  email: string;
  company: string;
  title: string;
  seniority: string;
  department: string;
  status: ContactStatus;
}

export interface Lead {
  id: string;
  company: string;
  contact: string;
  contactRole: string;
  owner: string;
  stage: LeadStage;
  priority: Priority;
  score: number;
  status: 'Active' | 'Inactive';
  lastActivity: string;
  lastActivityType: string;
  email?: string;
  phone?: string;
  notes?: string;
}

export interface Activity {
  id: string;
  type: ActivityType;
  subject: string;
  company: string;
  contact: string;
  lead: string;
  owner: string;
  date: string;
  nextAction?: string;
  status: ActivityStatus;
  outcome: ActivityOutcome;
  description?: string;
}

export interface Campaign {
  id: string;
  name: string;
  type: CampaignType;
  status: CampaignStatus;
  sendDate: string;
  contactsSent: number;
  openRate: number;
  replyRate: number;
  bounceRate: number;
  template?: string;
  owner?: string;
}

export interface CampaignContact {
  contact: string;
  company: string;
  emailStatus: 'Delivered' | 'Bounced';
  opened: boolean;
  clicked: boolean;
  replied: boolean;
  bounced: boolean;
  respondedAt?: string;
}

export interface Task {
  id: string;
  title: string;
  lead: string;
  contact: string;
  dueDate: string;
  priority: Priority;
  owner: string;
  status: TaskStatus;
  completed?: boolean;
}

export interface Meeting {
  id: string;
  title: string;
  lead: string;
  company: string;
  type: MeetingType;
  date: string;
  time: string;
  endTime: string;
  location: MeetingLocation;
  createdBy: string;
  outcome: MeetingOutcome;
  participants: { internal: string[]; external: string[] };
  description?: string;
  linkedLead?: { name: string; stage: LeadStage };
}

export interface StageHistory {
  stage: LeadStage;
  owner: string;
  date: string;
  note?: string;
}

export interface ScoreBreakdown {
  engagement: number;
  maxEngagement: number;
  fit: number;
  maxFit: number;
  intent: number;
  maxIntent: number;
}

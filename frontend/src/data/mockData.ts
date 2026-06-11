import { Company, Contact, Lead, Activity, Campaign, CampaignContact, Task, Meeting, StageHistory, ScoreBreakdown } from '../types';

export const currentUser = {
  id: '1',
  name: 'James Harlow',
  role: 'Senior Analyst',
};

export const users = [
  { id: '1', name: 'James H.', fullName: 'James Harlow', role: 'Senior Analyst' },
  { id: '2', name: 'A. Kapoor', fullName: 'Anika Kapoor', role: 'Analyst' },
  { id: '3', name: 'D. Shah', fullName: 'Dev Shah', role: 'Associate' },
  { id: '4', name: 'M. Iyer', fullName: 'Mira Iyer', role: 'Analyst' },
  { id: '5', name: 'E. Zhang', fullName: 'Emily Zhang', role: 'Associate' },
  { id: '6', name: 'N. Osei', fullName: 'Nina Osei', role: 'Analyst' },
  { id: '7', name: 'T. Müller', fullName: 'Thomas Müller', role: 'Partner' },
  { id: '8', name: 'C. Rivera', fullName: 'Carlos Rivera', role: 'VP Strategy' },
];

export const companies: Company[] = [
  { id: '1', name: 'Helios Biosciences', sector: 'Healthtech', subSector: 'Biotech', country: 'US', employees: 340, revenue: '$48.0M', bucket: 'Tier 1', source: 'Inbound', createdAt: 'Jun 12, 2025' },
  { id: '2', name: 'Nuvei Pay', sector: 'Fintech', subSector: 'Payments', country: 'CA', employees: 1200, revenue: '$210M', bucket: 'Tier 1', source: 'Referral', createdAt: 'May 28, 2025' },
  { id: '3', name: 'Tract Lending', sector: 'Fintech', subSector: 'Lending', country: 'US', employees: 180, revenue: '$31.5M', bucket: 'Tier 2', source: 'Outbound', createdAt: 'May 14, 2025' },
  { id: '4', name: 'Zest Labs', sector: 'Climate', subSector: 'Energy Storage', country: 'DE', employees: 95, revenue: '$12.0M', bucket: 'Tier 2', source: 'Conference', createdAt: 'Apr 30, 2025' },
  { id: '5', name: 'Orbital AI', sector: 'Software', subSector: 'AI/ML', country: 'GB', employees: 60, revenue: '$8.4M', bucket: 'Tier 3', source: 'Outbound', createdAt: 'Apr 18, 2025' },
  { id: '6', name: 'Cascade Biotech', sector: 'Healthtech', subSector: 'Diagnostics', country: 'US', employees: 520, revenue: '$94.0M', bucket: 'Tier 1', source: 'Inbound', createdAt: 'Apr 02, 2025' },
  { id: '7', name: 'Stonewall Capital', sector: 'Fintech', subSector: 'WealthTech', country: 'US', employees: 210, revenue: '$55.0M', bucket: 'Tier 2', source: 'Referral', createdAt: 'Mar 25, 2025' },
  { id: '8', name: 'Frontier Digital', sector: 'Software', subSector: 'SaaS', country: 'CA', employees: 430, revenue: '$72.0M', bucket: 'Tier 1', source: 'Inbound', createdAt: 'Mar 11, 2025' },
  { id: '9', name: 'Quantum Leap Fund', sector: 'Fintech', subSector: 'Asset Mgmt', country: 'GB', employees: 88, revenue: '$18.5M', bucket: 'Tier 3', source: 'Conference', createdAt: 'Feb 28, 2025' },
  { id: '10', name: 'Summit Equity', sector: 'Industrials', subSector: 'Infrastructure', country: 'DE', employees: 670, revenue: '$142M', bucket: 'Tier 1', source: 'Outbound', createdAt: 'Feb 14, 2025' },
  { id: '11', name: 'Vantage Holdings', sector: 'Consumer', subSector: 'E-commerce', country: 'FR', employees: 310, revenue: '$67.0M', bucket: 'Tier 2', source: 'Referral', createdAt: 'Jan 30, 2025' },
  { id: '12', name: 'Blue Ridge PE', sector: 'Fintech', subSector: 'Private Equity', country: 'US', employees: 44, revenue: '$9.2M', bucket: 'Watch', source: 'Inbound', createdAt: 'Jan 16, 2025' },
  { id: '13', name: 'Meridian Ventures', sector: 'Software', subSector: 'DevTools', country: 'SG', employees: 155, revenue: '$28.0M', bucket: 'Tier 2', source: 'Conference', createdAt: 'Jan 04, 2025' },
  { id: '14', name: 'Apex Capital Group', sector: 'Fintech', subSector: 'Trading', country: 'US', employees: 890, revenue: '$310M', bucket: 'Tier 1', source: 'Referral', createdAt: 'Dec 19, 2024' },
  { id: '15', name: 'NovaTech Industries', sector: 'Industrials', subSector: 'Robotics', country: 'DE', employees: 740, revenue: '$188M', bucket: 'Tier 1', source: 'Outbound', createdAt: 'Dec 05, 2024' },
];

export const contacts: Contact[] = [
  { id: '1', fullName: 'Riya Mehta', email: 'r.mehta@heliosbio.com', company: 'Helios Bio', title: 'CFO', seniority: 'C-Suite', department: 'Finance', status: 'Active' },
  { id: '2', fullName: 'Sang Park', email: 's.park@nuveipay.com', company: 'Nuvei Pay', title: 'VP Finance', seniority: 'VP', department: 'Finance', status: 'Active' },
  { id: '3', fullName: 'Jordan Lin', email: 'j.lin@tract.com', company: 'Tract', title: 'Head Corp Dev', seniority: 'Director', department: 'Corp Dev', status: 'Active' },
  { id: '4', fullName: 'Aditi Roy', email: 'a.roy@zestlabs.com', company: 'Zest Labs', title: 'CEO', seniority: 'C-Suite', department: 'Executive', status: 'Active' },
  { id: '5', fullName: 'Tom Beck', email: 't.beck@orbitalai.com', company: 'Orbital AI', title: 'CTO', seniority: 'C-Suite', department: 'Technology', status: 'Cold' },
  { id: '6', fullName: 'Priya Nair', email: 'p.nair@novatech.com', company: 'NovaTech', title: 'VP BizDev', seniority: 'VP', department: 'Corp Dev', status: 'Active' },
  { id: '7', fullName: 'David Okafor', email: 'd.okafor@apexcapital.com', company: 'Apex Capital', title: 'Managing Dir', seniority: 'Director', department: 'Finance', status: 'Active' },
  { id: '8', fullName: 'Lisa Park', email: 'l.park@meridianvc.com', company: 'Meridian VC', title: 'Associate', seniority: 'IC', department: 'Investments', status: 'Active' },
  { id: '9', fullName: 'Carlos Rivera', email: 'c.rivera@vantage.com', company: 'Vantage Hldgs', title: 'VP Strategy', seniority: 'VP', department: 'Strategy', status: 'Bounced' },
  { id: '10', fullName: 'Nina Osei', email: 'n.osei@stonewallcap.com', company: 'Stonewall Cap', title: 'CFO', seniority: 'C-Suite', department: 'Finance', status: 'Active' },
  { id: '11', fullName: 'Thomas Müller', email: 't.muller@blueridgepe.com', company: 'Blue Ridge PE', title: 'Partner', seniority: 'C-Suite', department: 'Investments', status: 'Cold' },
  { id: '12', fullName: 'Angela Brooks', email: 'a.brooks@frontierdig.com', company: 'Frontier Dig', title: 'Head BD', seniority: 'Director', department: 'Sales', status: 'Active' },
  { id: '13', fullName: 'Sarah Chen', email: 's.chen@apexcapital.com', company: 'Apex Capital', title: 'Director', seniority: 'Director', department: 'Finance', status: 'Active' },
  { id: '14', fullName: 'James Holloway', email: 'j.holloway@meridian.com', company: 'Meridian', title: 'VP', seniority: 'VP', department: 'Investments', status: 'Active' },
  { id: '15', fullName: 'Ryan Takeda', email: 'r.takeda@cascadebio.com', company: 'Cascade Biotech', title: 'CEO', seniority: 'C-Suite', department: 'Executive', status: 'Active' },
];

export const leads: Lead[] = [
  { id: '1', company: 'Meridian Ventures', contact: 'Lisa Park', contactRole: 'Associate', owner: 'James H.', stage: 'Hot', priority: 'High', score: 94, status: 'Active', lastActivity: '6d', lastActivityType: 'Email' },
  { id: '2', company: 'Apex Capital Group', contact: 'James H.', contactRole: 'VP', owner: 'James H.', stage: 'In Discussion', priority: 'High', score: 89, status: 'Active', lastActivity: '8d', lastActivityType: 'Email' },
  { id: '3', company: 'NovaTech Industries', contact: 'Priya N.', contactRole: 'VP BizDev', owner: 'James H.', stage: 'Warm', priority: 'High', score: 82, status: 'Active', lastActivity: '4d', lastActivityType: 'Meeting' },
  { id: '4', company: 'Cascade Biotech', contact: 'Ryan T.', contactRole: 'CEO', owner: 'James H.', stage: 'Hot', priority: 'High', score: 76, status: 'Active', lastActivity: '10d', lastActivityType: 'Call' },
  { id: '5', company: 'Frontier Digital', contact: 'Angela B.', contactRole: 'Head BD', owner: 'James H.', stage: 'Cold', priority: 'Medium', score: 71, status: 'Active', lastActivity: '11d', lastActivityType: 'Call' },
  { id: '6', company: 'Helios Biosciences', contact: 'Sarah Chen', contactRole: 'CFO', owner: 'A. Kapoor', stage: 'In Discussion', priority: 'High', score: 89, status: 'Active', lastActivity: '3d', lastActivityType: 'Meeting' },
  { id: '7', company: 'Orbital AI', contact: 'Tom Kirchner', contactRole: 'CTO', owner: 'James H.', stage: 'Cold', priority: 'Medium', score: 52, status: 'Active', lastActivity: '14d', lastActivityType: 'LinkedIn' },
  { id: '8', company: 'Stonewall Capital', contact: 'Nina Osei', contactRole: 'CFO', owner: 'N. Osei', stage: 'Warm', priority: 'Medium', score: 71, status: 'Active', lastActivity: '7d', lastActivityType: 'Email' },
  { id: '9', company: 'Blue Ridge PE', contact: 'Thomas Müller', contactRole: 'Partner', owner: 'James H.', stage: 'Cold', priority: 'Low', score: 41, status: 'Active', lastActivity: '21d', lastActivityType: 'Email' },
  { id: '10', company: 'Quantum Leap Fund', contact: 'Emily Zhang', contactRole: 'Analyst', owner: 'E. Zhang', stage: 'Warm', priority: 'Medium', score: 63, status: 'Active', lastActivity: '9d', lastActivityType: 'Call' },
  { id: '11', company: 'Vantage Holdings', contact: 'Carlos Rivera', contactRole: 'VP Strategy', owner: 'James H.', stage: 'Lost', priority: 'Low', score: 48, status: 'Active', lastActivity: '33d', lastActivityType: 'LinkedIn' },
  { id: '12', company: 'Summit Equity', contact: 'Nina Osei', contactRole: 'CFO', owner: 'N. Osei', stage: 'Won', priority: 'High', score: 91, status: 'Active', lastActivity: '5d', lastActivityType: 'Meeting' },
];

export const activities: Activity[] = [
  { id: '1', type: 'Meeting', subject: 'IC intro meeting', company: 'Helios Bio', contact: 'R. Mehta', lead: 'Series C', owner: 'A. Kapoor', date: 'Feb 24', nextAction: 'Feb 26', status: 'Completed', outcome: 'Positive', description: 'Strong interest in Series C lead. Discussed deal structure and board seat. CFO joining next call.' },
  { id: '2', type: 'Email', subject: 'Q1 outreach', company: 'Nuvei Pay', contact: 'S. Park', lead: 'Tier 1', owner: 'A. Kapoor', date: 'Feb 18', nextAction: 'Feb 28', status: 'Logged', outcome: 'Opened', description: 'Initial cold outreach for Q1 pipeline. Included product overview deck.' },
  { id: '3', type: 'Call', subject: 'Discovery call', company: 'Tract', contact: 'J. Lin', lead: 'Awareness', owner: 'D. Shah', date: 'Feb 12', nextAction: 'Feb 14', status: 'Logged', outcome: 'No answer', description: 'Called twice. No answer. Left voicemail on second attempt.' },
  { id: '4', type: 'LinkedIn', subject: 'Connection request', company: 'Zest Labs', contact: 'A. Roy', lead: 'Outbound', owner: 'M. Iyer', date: 'Feb 10', status: 'Completed', outcome: 'Accepted', description: 'Sent personalised connection note referencing CleanTech Summit.' },
  { id: '5', type: 'SMS', subject: 'SMS follow-up', company: 'Orbital AI', contact: 'T. Beck', lead: 'Qualified', owner: 'D. Shah', date: 'Feb 09', nextAction: 'Feb 11', status: 'Logged', outcome: 'Sent' },
  { id: '6', type: 'Email', subject: 'Follow-up: LOI documentation package', company: 'Frontier Digital', contact: 'A. Brooks', lead: 'Due Diligence', owner: 'J. Harlow', date: 'Feb 08', status: 'Scheduled', outcome: 'No Response', description: 'Sent full LOI documentation package with data room access instructions.' },
  { id: '7', type: 'Meeting', subject: 'Term sheet walkthrough — Series C round', company: 'NovaTech Industries', contact: 'P. Nair', lead: 'Closing', owner: 'J. Harlow', date: 'Feb 07', nextAction: 'Feb 22', status: 'Completed', outcome: 'Positive' },
  { id: '8', type: 'Call', subject: 'Q3 earnings discussion and pipeline update', company: 'Meridian Ventures', contact: 'J. Holloway', lead: 'Series B', owner: 'J. Harlow', date: 'Feb 05', status: 'Completed', outcome: 'Positive' },
  { id: '9', type: 'Email', subject: 'Initial outreach re: strategic partnership', company: 'Apex Capital Group', contact: 'Sarah Chen', lead: 'Engaged', owner: 'J. Harlow', date: 'Feb 03', status: 'Completed', outcome: 'Positive' },
  { id: '10', type: 'LinkedIn', subject: 'Connection request and intro message sent', company: 'Blue Ridge PE', contact: 'Thomas Müller', lead: 'Awareness', owner: 'J. Harlow', date: 'Feb 01', status: 'Completed', outcome: 'No Response' },
  { id: '11', type: 'Email', subject: 'Introductory deck + market landscape analysis', company: 'Stonewall Capital', contact: 'Nina Osei', lead: 'Qualified', owner: 'N. Osei', date: 'Jan 30', status: 'Completed', outcome: 'Positive' },
  { id: '12', type: 'SMS', subject: 'Quick check-in on next steps post-meeting', company: 'Vantage Holdings', contact: 'Carlos Rivera', lead: 'Awareness', owner: 'J. Harlow', date: 'Jan 28', status: 'Completed', outcome: 'No Response' },
];

export const campaigns: Campaign[] = [
  { id: '1', name: 'Q1 Fintech Outreach', type: 'Cold', status: 'Sent', sendDate: 'Feb 18', contactsSent: 420, openRate: 41.2, replyRate: 9.4, bounceRate: 2.1, template: 'Intro — value prop v3', owner: 'A. Kapoor' },
  { id: '2', name: 'JPM Healthcare F/U', type: 'Nurture', status: 'Sending', sendDate: 'Feb 25', contactsSent: 280, openRate: 33, replyRate: 6.2, bounceRate: 1.4 },
  { id: '3', name: 'Climate Tier 1 Intro', type: 'Cold', status: 'Draft', sendDate: '', contactsSent: 0, openRate: 0, replyRate: 0, bounceRate: 0 },
  { id: '4', name: 'Reengage 2023 Cold', type: 'Re-engage', status: 'Scheduled', sendDate: 'Mar 02', contactsSent: 0, openRate: 0, replyRate: 0, bounceRate: 0 },
  { id: '5', name: 'Series B Deep Dive', type: 'Nurture', status: 'Sent', sendDate: 'Jan 30', contactsSent: 195, openRate: 52.3, replyRate: 14.1, bounceRate: 0.5 },
  { id: '6', name: 'SaaS Founder Outreach', type: 'Cold', status: 'Paused', sendDate: 'Jan 20', contactsSent: 310, openRate: 27.4, replyRate: 4.2, bounceRate: 6.1 },
];

export const campaignContacts: CampaignContact[] = [
  { contact: 'S. Park', company: 'Nuvei Pay', emailStatus: 'Delivered', opened: true, clicked: true, replied: true, bounced: false, respondedAt: 'Feb 19 09:12' },
  { contact: 'J. Lin', company: 'Tract', emailStatus: 'Delivered', opened: true, clicked: false, replied: false, bounced: false },
  { contact: 'T. Beck', company: 'Orbital AI', emailStatus: 'Bounced', opened: false, clicked: false, replied: false, bounced: true },
  { contact: 'A. Roy', company: 'Zest Labs', emailStatus: 'Delivered', opened: true, clicked: true, replied: false, bounced: false },
  { contact: 'P. Nair', company: 'NovaTech', emailStatus: 'Delivered', opened: false, clicked: false, replied: false, bounced: false },
  { contact: 'R. Mehta', company: 'Helios Bio', emailStatus: 'Delivered', opened: true, clicked: true, replied: true, bounced: false, respondedAt: 'Feb 20 14:03' },
  { contact: 'J. Holloway', company: 'Meridian', emailStatus: 'Delivered', opened: true, clicked: false, replied: true, bounced: false, respondedAt: 'Feb 21 10:55' },
  { contact: 'A. Brooks', company: 'Frontier Digital', emailStatus: 'Delivered', opened: false, clicked: false, replied: false, bounced: false },
];

export const tasks: Task[] = [
  { id: '1', title: 'Send NDA', lead: 'Helios Bio', contact: 'R. Mehta', dueDate: 'Feb 24', priority: 'High', owner: 'A. Kapoor', status: 'Overdue' },
  { id: '2', title: 'Call CFO', lead: 'Nuvei', contact: 'S. Park', dueDate: 'Feb 25', priority: 'High', owner: 'A. Kapoor', status: 'Overdue' },
  { id: '3', title: 'Review financial model v3', lead: 'NovaTech Industries', contact: 'P. Nair', dueDate: 'Feb 22', priority: 'High', owner: 'D. Shah', status: 'Overdue' },
  { id: '4', title: 'Schedule management call', lead: 'Cascade Biotech', contact: 'R. Takeda', dueDate: 'Feb 23', priority: 'Medium', owner: 'D. Shah', status: 'Overdue' },
  { id: '5', title: 'Update CRM stage for Frontier', lead: 'Frontier Digital', contact: 'A. Brooks', dueDate: 'Feb 21', priority: 'Low', owner: 'J. Harlow', status: 'Overdue' },
  { id: '6', title: 'Send LOI draft to legal team', lead: 'Meridian Ventures', contact: 'J. Holloway', dueDate: '2 days ago', priority: 'High', owner: 'J. Harlow', status: 'Overdue' },
  { id: '7', title: 'Schedule management call', lead: 'Cascade Biotech', contact: 'R. Takeda', dueDate: 'Yesterday', priority: 'Medium', owner: 'J. Harlow', status: 'Overdue' },
  { id: '8', title: 'Update CRM stage for Frontier', lead: 'Frontier Digital', contact: 'A. Brooks', dueDate: '3 days ago', priority: 'Low', owner: 'J. Harlow', status: 'Overdue' },
  { id: '9', title: 'Prep IC memo', lead: 'Tract Lending', contact: 'T. Patel', dueDate: '3:00 PM', priority: 'Medium', owner: 'D. Shah', status: 'Today' },
  { id: '10', title: 'Follow-up email', lead: 'Zest Labs', contact: 'C. Rivera', dueDate: '5:00 PM', priority: 'Low', owner: 'M. Iyer', status: 'Today' },
  { id: '11', title: 'Prepare DD checklist', lead: 'Apex Capital Group', contact: 'S. Chen', dueDate: 'EOD', priority: 'High', owner: 'A. Kapoor', status: 'Today' },
  { id: '12', title: 'Call back Thomas re: syndicate', lead: 'Blue Ridge PE', contact: 'T. Müller', dueDate: '2:00 PM', priority: 'Medium', owner: 'J. Harlow', status: 'Today' },
  { id: '13', title: 'Send outreach to Summit Eq...', lead: 'Summit Equity', contact: 'D. Okafor', dueDate: 'Today', priority: 'Medium', owner: 'N. Osei', status: 'Today' },
  { id: '14', title: 'Schedule DD', lead: 'Orbital AI', contact: 'J. Kim', dueDate: 'Feb 28', priority: 'Medium', owner: 'D. Shah', status: 'This Week' },
  { id: '15', title: 'Compile sector comp analysis', lead: 'Quantum Leap Fund', contact: 'E. Zhang', dueDate: 'Thu', priority: 'Medium', owner: 'E. Zhang', status: 'This Week' },
  { id: '16', title: 'Upload data room documents', lead: 'Stonewall Capital', contact: 'N. Osei', dueDate: 'Fri', priority: 'Low', owner: 'N. Osei', status: 'This Week' },
  { id: '17', title: 'Share financial model v4', lead: 'Helios Bio', contact: 'S. Chen', dueDate: 'Feb 28', priority: 'High', owner: 'A. Kapoor', status: 'This Week' },
  { id: '18', title: 'Send outreach to Summit Equity', lead: 'Summit Equity', contact: 'D. Okafor', dueDate: 'Mar 1', priority: 'Medium', owner: 'N. Osei', status: 'This Week' },
  { id: '19', title: 'Send deck', lead: 'Vantage Holdings', contact: 'C. Rivera', dueDate: 'Mar 10', priority: 'Low', owner: 'J. Harlow', status: 'Later', completed: true },
  { id: '20', title: 'First meeting debrief write-up', lead: 'Vantage Holdings', contact: 'M. Santos', dueDate: 'Mar 12', priority: 'Low', owner: 'J. Harlow', status: 'Later' },
  { id: '21', title: 'Legal review of LOI draft', lead: 'Helios Bio', contact: 'L. Brennan', dueDate: 'Mar 15', priority: 'High', owner: 'A. Kapoor', status: 'Later' },
  { id: '22', title: 'Draft IC memo', lead: 'Helios Bio', contact: 'R. Mehta', dueDate: 'Mar 3', priority: 'Medium', owner: 'D. Shah', status: 'Later' },
];

export const meetings: Meeting[] = [
  { id: '1', title: 'IC Intro Meeting', lead: 'Helios Bio', company: 'Helios Bio', type: 'Intro Call', date: 'Mon Feb 24', time: '10:00 AM', endTime: '11:00 AM', location: 'Zoom', createdBy: 'A. Kapoor', outcome: 'Positive', participants: { internal: ['A. Kapoor', 'D. Shah'], external: ['R. Mehta (CFO)', 'L. Wong (VP Strat)'] }, description: 'Strong interest in growth round. CFO to send data room access by Friday. Next step: NDA review before DD kick-off.', linkedLead: { name: 'Helios Bio', stage: 'In Discussion' } },
  { id: '2', title: 'Mgmt Presentation', lead: 'Nuvei', company: 'Nuvei', type: 'Management Pres', date: 'Tue Feb 25', time: '1:00 PM', endTime: '2:00 PM', location: 'Zoom', createdBy: 'D. Shah', outcome: 'Positive', participants: { internal: ['D. Shah'], external: ['S. Park (VP Finance)'] } },
  { id: '3', title: 'DD Deep-Dive', lead: 'Apex Capital Group', company: 'Apex Capital Group', type: 'Due Diligence', date: 'Thu Feb 27', time: '9:00 AM', endTime: '10:30 AM', location: 'HQ Board Room', createdBy: 'A. Kapoor', outcome: 'Neutral', participants: { internal: ['A. Kapoor', 'J. Harlow'], external: ['D. Okafor (Managing Dir)'] } },
  { id: '4', title: 'Term Sheet Review', lead: 'Cascade Biotech', company: 'Cascade Biotech', type: 'Closing', date: 'Thu Feb 27', time: '2:00 PM', endTime: '3:00 PM', location: 'Zoom', createdBy: 'D. Shah', outcome: 'Positive', participants: { internal: ['D. Shah'], external: ['R. Takeda (CEO)'] } },
  { id: '5', title: 'DD Session', lead: 'Tract Lending', company: 'Tract Lending', type: 'Due Diligence', date: 'Fri Feb 28', time: '10:00 AM', endTime: '11:30 AM', location: 'Google Meet', createdBy: 'A. Kapoor', outcome: 'Pending', participants: { internal: ['A. Kapoor'], external: ['J. Lin (Head Corp Dev)'] } },
  { id: '6', title: 'Pitch Walkthrough', lead: 'Orbital AI', company: 'Orbital AI', type: 'Intro Call', date: 'Wed Feb 26', time: '11:00 AM', endTime: '11:30 AM', location: 'Zoom', createdBy: 'J. Harlow', outcome: 'Pending', participants: { internal: ['J. Harlow'], external: ['T. Beck (CTO)'] } },
  { id: '7', title: 'Portfolio Update', lead: 'Vantage Holdings', company: 'Vantage Holdings', type: 'Follow-up', date: 'Tue Feb 25', time: '4:00 PM', endTime: '4:30 PM', location: 'Zoom', createdBy: 'J. Harlow', outcome: 'Pending', participants: { internal: ['J. Harlow'], external: ['C. Rivera (VP Strategy)'] } },
  { id: '8', title: 'Closing Call', lead: 'NovaTech', company: 'NovaTech', type: 'Closing', date: 'Fri Feb 28', time: '2:00 PM', endTime: '3:00 PM', location: 'Zoom', createdBy: 'J. Harlow', outcome: 'Pending', participants: { internal: ['J. Harlow'], external: ['P. Nair (VP BizDev)'] } },
];

export const stageHistory: StageHistory[] = [
  { stage: 'In Discussion', owner: 'A.Kapoor', date: 'Feb 24', note: 'IC approved to diligence; NDA out.' },
  { stage: 'Hot', owner: 'A.Kapoor', date: 'Feb 12', note: 'CFO responded, scheduling intro.' },
  { stage: 'Warm', owner: 'M.Iyer', date: 'Jan 30' },
  { stage: 'Cold', owner: 'System', date: 'Jan 22', note: '(imported)' },
];

export const scoreBreakdown: ScoreBreakdown = {
  engagement: 32,
  maxEngagement: 35,
  fit: 30,
  maxFit: 35,
  intent: 32,
  maxIntent: 30,
};

export const dashboardStats = {
  totalCompanies: 248,
  companiesChange: 12,
  activeLeads: 131,
  leadsChange: 8,
  meetingsThisWeek: 14,
  meetingsChange: 3,
  openTasks: 37,
  tasksChange: -5,
  campaignReplyRate: 18.4,
  campaignChange: 2.1,
};

export const pipelineFunnel = [
  { stage: 'Cold', count: 84, color: 'bg-slate-500', lightColor: 'bg-slate-100', textColor: 'text-slate-600' },
  { stage: 'Warm', count: 57, color: 'bg-blue-500', lightColor: 'bg-blue-100', textColor: 'text-blue-600' },
  { stage: 'Hot', count: 39, color: 'bg-red-500', lightColor: 'bg-red-100', textColor: 'text-red-600' },
  { stage: 'In Discussion', count: 21, color: 'bg-amber-700', lightColor: 'bg-amber-100', textColor: 'text-amber-700' },
  { stage: 'Won', count: 12, color: 'bg-green-600', lightColor: 'bg-green-100', textColor: 'text-green-600' },
  { stage: 'Lost', count: 9, color: 'bg-slate-700', lightColor: 'bg-slate-200', textColor: 'text-slate-700' },
];

export const pipelineStages = [
  { name: 'Cold', count: 142, color: 'bg-slate-500' },
  { name: 'Warm', count: 98, color: 'bg-blue-500' },
  { name: 'Hot', count: 61, color: 'bg-red-500' },
  { name: 'In Discussion', count: 28, color: 'bg-amber-700' },
  { name: 'Won', count: 15, color: 'bg-green-500' },
  { name: 'Lost', count: 8, color: 'bg-slate-700' },
];

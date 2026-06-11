import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  TrendingUp,
  Activity as ActivityIcon,
  UserPlus,
  Edit,
  Plus,
  Calendar,
  Mail,
  Phone,
  MoreHorizontal,
  MapPin,
  Globe,
  DollarSign,
  Users,
  Clock,
  ArrowRight,
  MessageSquare,
  Link as LinkIcon,
} from 'lucide-react';
import { Card, Button, Checkbox } from '../components/ui';
import { cn } from '../utils/cn';

const sectorColors: Record<string, string> = {
  Healthtech: 'bg-purple-50 text-purple-700 border-purple-200',
  Fintech: 'bg-blue-50 text-blue-700 border-blue-200',
  Climate: 'bg-green-50 text-green-700 border-green-200',
  Software: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Industrials: 'bg-amber-50 text-amber-700 border-amber-200',
  Consumer: 'bg-red-50 text-red-700 border-red-200',
};

const bucketColors: Record<string, string> = {
  'Tier 1': 'bg-green-50 text-green-700 border-green-200',
  'Tier 2': 'bg-blue-50 text-blue-700 border-blue-200',
  'Tier 3': 'bg-slate-100 text-slate-600 border-slate-200',
  Watch: 'bg-amber-50 text-amber-700 border-amber-200',
};

const seniorityColors: Record<string, string> = {
  'C-Suite': 'bg-purple-50 text-purple-700 border-purple-200',
  VP: 'bg-blue-50 text-blue-700 border-blue-200',
  Director: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  IC: 'bg-slate-100 text-slate-600 border-slate-200',
};

const stageColors: Record<string, string> = {
  'In Discussion': 'bg-amber-50 text-amber-700 border-amber-200',
  Hot: 'bg-red-50 text-red-700 border-red-200',
  Warm: 'bg-blue-50 text-blue-700 border-blue-200',
  Cold: 'bg-slate-100 text-slate-700 border-slate-200',
  Won: 'bg-green-50 text-green-700 border-green-200',
  Lost: 'bg-slate-200 text-slate-700 border-slate-300',
};

const meetingTypeColors: Record<string, string> = {
  'Due Diligence': 'bg-blue-50 text-blue-700 border-blue-200',
  'Follow-up': 'bg-slate-100 text-slate-600 border-slate-200',
  'Intro Call': 'bg-cyan-50 text-cyan-700 border-cyan-200',
};

const activityTypeColors: Record<string, string> = {
  Meeting: 'bg-amber-100 text-amber-700',
  Email: 'bg-blue-100 text-blue-700',
  Call: 'bg-green-100 text-green-700',
  LinkedIn: 'bg-blue-50 text-blue-600',
  SMS: 'bg-slate-100 text-slate-600',
};

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'contacts', label: 'Contacts', count: 4 },
  { id: 'leads', label: 'Leads', count: 2 },
  { id: 'activities', label: 'Activities', count: 11 },
  { id: 'events', label: 'Events', count: 1 },
  { id: 'meetings', label: 'Meetings', count: 3 },
];

const contacts = [
  { name: 'Sarah Chen', title: 'Chief Financial Officer', department: 'Finance', seniority: 'C-Suite', email: 'sarah.chen@heliosbio.com', phone: '+1 617 555 0182', primary: true },
  { name: 'Dr. Mark Osei', title: 'Chief Scientific Officer', department: 'R&D', seniority: 'C-Suite', email: 'm.osei@heliosbio.com', phone: '+1 617 555 0191', primary: false },
  { name: 'Priya Nair', title: 'VP Business Development', department: 'Corp Dev', seniority: 'VP', email: 'priya.nair@heliosbio.com', phone: '+1 617 555 0247', primary: false },
  { name: 'Lucas Brennan', title: 'Head of Legal', department: 'Legal', seniority: 'Director', email: 'l.brennan@heliosbio.com', phone: '+1 617 555 0318', primary: false },
];

const leads = [
  { stage: 'In Discussion', priority: 'High', priorityColor: 'bg-red-500', lastActivity: '2 days ago', score: 89, scoreColor: 'bg-green-500', owner: 'James Harlow' },
  { stage: 'Cold', priority: 'Low', priorityColor: 'bg-slate-400', lastActivity: '3 weeks ago', score: 41, scoreColor: 'bg-amber-600', owner: 'Lisa Park' },
];

const activities = [
  { type: 'Meeting', title: 'Management team deep-dive: pipeline & clinical trials', contact: 'Dr. Mark Osei', owner: 'James Harlow', date: 'Jul 14, 2025 · 2:00 PM', outcome: 'Positive', nextAction: 'Share updated financial model', nextDate: 'Jul 17' },
  { type: 'Email', title: 'Follow-up: LOI draft and indicative valuation range', contact: 'Sarah Chen', owner: 'James Harlow', date: 'Jul 12, 2025 · 11:15 AM', outcome: 'Positive', nextAction: 'Await CFO response on LOI terms', nextDate: 'Jul 16' },
  { type: 'Call', title: 'Q2 earnings review and Series C update call', contact: 'Sarah Chen', owner: 'James Harlow', date: 'Jul 08, 2025 · 9:30 AM', outcome: 'Positive', nextAction: 'Prepare term sheet draft', nextDate: 'Jul 14' },
  { type: 'LinkedIn', title: 'InMail to VP BizDev re: advisory scope', contact: 'Priya Nair', owner: 'Lisa Park', date: 'Jul 03, 2025 · 3:45 PM', outcome: 'No Response', nextAction: 'Phone follow-up', nextDate: 'Jul 10' },
  { type: 'Email', title: 'Introductory deck and deal team overview', contact: 'Sarah Chen', owner: 'James Harlow', date: 'Jun 28, 2025 · 8:50 AM', outcome: 'Positive', nextAction: 'Schedule management call', nextDate: 'Jul 05' },
  { type: 'Call', title: 'Initial qualification call with CFO', contact: 'Sarah Chen', owner: 'James Harlow', date: 'Jun 20, 2025 · 10:00 AM', outcome: 'Positive', nextAction: 'Send introductory deck', nextDate: 'Jun 28' },
  { type: 'Email', title: 'Conference follow-up: JPM Healthcare 2025', contact: 'Dr. Mark Osei', owner: 'James Harlow', date: 'Jun 14, 2025 · 4:12 PM', outcome: 'Positive', nextAction: 'Qualification call', nextDate: 'Jun 20' },
];

const meetings = [
  { title: 'Term Sheet Review', date: 'Jul 17, 2025 · 10:00 AM', type: 'Due Diligence' },
  { title: 'CFO 1:1 Follow-up', date: 'Jul 14, 2025 · 2:00 PM', type: 'Follow-up' },
  { title: 'Management Deep-Dive', date: 'Jun 28, 2025 · 9:30 AM', type: 'Intro Call' },
];

const openTasks = [
  { title: 'Share financial model v4', due: 'Jul 17', priority: 'High', priorityColor: 'bg-red-50 text-red-700 border-red-200' },
  { title: 'Legal review of LOI draft', due: 'Jul 18', priority: 'High', priorityColor: 'bg-red-50 text-red-700 border-red-200' },
  { title: 'Update CRM stage to Term Sheet', due: 'Jul 20', priority: 'Medium', priorityColor: 'bg-amber-50 text-amber-700 border-amber-200' },
];

export function CompanyDetail() {
  const [activeTab, setActiveTab] = useState('activities');
  const [noteText, setNoteText] = useState('');

  const activityIcons: Record<string, React.ReactNode> = {
    Meeting: <Calendar className="w-4 h-4" />,
    Email: <Mail className="w-4 h-4" />,
    Call: <Phone className="w-4 h-4" />,
    LinkedIn: <LinkIcon className="w-4 h-4" />,
    SMS: <MessageSquare className="w-4 h-4" />,
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200 px-6 py-3">
        <div className="flex items-center gap-2 text-sm">
          <Link to="/companies" className="text-blue-600 hover:text-blue-700 font-medium">Companies</Link>
          <ChevronRight className="w-4 h-4 text-slate-400" />
          <span className="text-slate-600">Helios Biosciences</span>
        </div>
      </div>

      {/* Company Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-5">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center text-xl font-bold text-blue-600">
              H
            </div>
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl font-semibold text-slate-900">Helios Biosciences</h1>
                <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', sectorColors['Healthtech'])}>Healthtech</span>
                <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium border bg-slate-100 text-slate-600 border-slate-200">Biotech</span>
                <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', bucketColors['Tier 1'])}>Tier 1</span>
              </div>
              <p className="text-sm text-slate-500 mt-1 max-w-2xl">
                Clinical-stage biotech developing mRNA-based oncology therapeutics targeting solid tumours.
              </p>
              <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Boston, MA · US
                </span>
                <span>Source: Conference (JPM Healthcare 2025)</span>
                <a href="#" className="flex items-center gap-1 text-blue-600 hover:text-blue-700">
                  <Globe className="w-3.5 h-3.5" />
                  heliosbio.com
                </a>
                <a href="#" className="flex items-center gap-1 text-blue-600 hover:text-blue-700">
                  <LinkIcon className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <TrendingUp className="w-4 h-4 mr-1.5" />
              Add Lead
            </Button>
            <Button variant="outline" size="sm">
              <ActivityIcon className="w-4 h-4 mr-1.5" />
              Log Activity
            </Button>
            <Button variant="outline" size="sm">
              <UserPlus className="w-4 h-4 mr-1.5" />
              Add Contact
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              <Edit className="w-4 h-4 mr-1.5" />
              Edit
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-slate-200 px-6">
        <div className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-1.5',
                activeTab === tab.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'
              )}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className={cn('text-xs px-1.5 py-0.5 rounded-full', activeTab === tab.id ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500')}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="grid grid-cols-3 gap-6">
          {/* Left Column (2/3) */}
          <div className="col-span-2 space-y-6">
            {/* Overview */}
            <Card className="p-5">
              <h3 className="font-semibold text-slate-900 mb-4">Overview</h3>
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center mb-2">
                    <DollarSign className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="text-xl font-semibold text-slate-900">$48.0M</div>
                  <div className="text-sm text-slate-500">Revenue</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center mb-2">
                    <Users className="w-4 h-4 text-amber-600" />
                  </div>
                  <div className="text-xl font-semibold text-slate-900">340</div>
                  <div className="text-sm text-slate-500">Employees</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center mb-2">
                    <Calendar className="w-4 h-4 text-slate-600" />
                  </div>
                  <div className="text-xl font-semibold text-slate-900">2018</div>
                  <div className="text-sm text-slate-500">Founded</div>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center mb-2">
                    <Clock className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="text-xl font-semibold text-slate-900">2d ago</div>
                  <div className="text-sm text-slate-500">Last Touch</div>
                </div>
              </div>
              <p className="text-sm text-slate-600 mb-6">
                Helios Biosciences is a clinical-stage biotechnology company developing next-generation mRNA therapeutics for solid tumour oncology indications. Founded in 2018 and headquartered in Boston, MA, the company has raised $120M across three funding rounds, with its lead asset HB-101 entering Phase 2 trials in Q1 2025.
              </p>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">HQ City</span>
                  <span className="font-medium text-slate-900">Boston, MA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Sub-sector</span>
                  <span className="font-medium text-slate-900">Biotech</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Funding Stage</span>
                  <span className="font-medium text-slate-900">Series C</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Raised</span>
                  <span className="font-medium text-slate-900">$120M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Ownership</span>
                  <span className="font-medium text-slate-900">Private</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Fiscal Year End</span>
                  <span className="font-medium text-slate-900">December</span>
                </div>
              </div>
            </Card>

            {/* Contacts */}
            <Card className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-900">Contacts <span className="text-slate-500 font-normal">(4)</span></h3>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                  <UserPlus className="w-4 h-4" />
                  Add Contact
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {contacts.map((contact, i) => (
                  <div key={i} className="py-3 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-sm font-medium text-slate-600 flex-shrink-0">
                      {contact.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-900">{contact.name}</span>
                        {contact.primary && (
                          <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium">Primary</span>
                        )}
                      </div>
                      <div className="text-sm text-slate-500">{contact.title} · {contact.department}</div>
                    </div>
                    <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', seniorityColors[contact.seniority])}>
                      {contact.seniority}
                    </span>
                    <div className="text-sm text-slate-600">
                      <div className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5" />
                        {contact.email}
                      </div>
                      <div className="flex items-center gap-1 text-slate-500">
                        <Phone className="w-3.5 h-3.5" />
                        {contact.phone}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="flex items-center gap-1 px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg hover:bg-slate-50 text-slate-600">
                        <Mail className="w-3.5 h-3.5" />
                        Email
                      </button>
                      <button className="p-1.5 border border-slate-300 rounded-lg hover:bg-slate-50 text-slate-400">
                        <LinkIcon className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 border border-slate-300 rounded-lg hover:bg-slate-50 text-slate-400">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Leads */}
            <Card className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-900">Leads <span className="text-slate-500 font-normal">(2)</span></h3>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                  <Plus className="w-4 h-4" />
                  Add Lead
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {leads.map((lead, i) => (
                  <div key={i} className="py-3 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', stageColors[lead.stage])}>
                          {lead.stage}
                        </span>
                        <span className="flex items-center gap-1.5 text-sm text-slate-600">
                          <span className={cn('w-2 h-2 rounded-full', lead.priorityColor)} />
                          {lead.priority} priority
                        </span>
                      </div>
                      <div className="text-sm text-slate-500">Last activity: {lead.lastActivity}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-sm text-slate-500">Score</div>
                          <div className="text-sm font-semibold text-slate-900">{lead.score}</div>
                        </div>
                        <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div className={cn('h-full rounded-full', lead.scoreColor)} style={{ width: `${lead.score}%` }} />
                        </div>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium text-slate-600">
                        {lead.owner.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm text-slate-600">{lead.owner}</span>
                      <Link to="/leads" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View</Link>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Activity Timeline */}
            <Card className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-900">Activity Timeline <span className="text-slate-500 font-normal">(11)</span></h3>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="w-4 h-4 mr-1.5" />
                  Log Activity
                </Button>
              </div>
              <div className="space-y-0">
                {activities.map((activity, i) => (
                  <div key={i} className="relative pl-8 pb-6">
                    {i < activities.length - 1 && (
                      <div className="absolute left-[15px] top-8 bottom-0 w-0.5 bg-slate-200" />
                    )}
                    <div className={cn('absolute left-0 top-1 w-8 h-8 rounded-full flex items-center justify-center', activityTypeColors[activity.type])}>
                      {activityIcons[activity.type]}
                    </div>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-slate-900">{activity.title}</div>
                        <div className="text-sm text-slate-500 mt-0.5">
                          {activity.type} · {activity.contact} · by {activity.owner}
                        </div>
                        {activity.nextAction && (
                          <div className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg">
                            <ArrowRight className="w-3.5 h-3.5" />
                            Next: {activity.nextAction} · {activity.nextDate}
                          </div>
                        )}
                      </div>
                      <div className="text-right flex-shrink-0 ml-4">
                        <div className="text-sm text-slate-500">{activity.date}</div>
                        <div className={cn('text-sm font-medium mt-0.5', activity.outcome === 'Positive' ? 'text-green-600' : 'text-slate-500')}>
                          {activity.outcome}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column (1/3) */}
          <div className="space-y-6">
            {/* Company Events */}
            <Card className="p-5">
              <h3 className="font-semibold text-slate-900 mb-3">Company Events <span className="text-slate-500 font-normal">(1)</span></h3>
              <div className="bg-purple-50 border border-purple-100 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-slate-900">Series C Round</span>
                      <span className="text-xs bg-purple-600 text-white px-2 py-0.5 rounded-full font-medium">Funding</span>
                    </div>
                    <div className="text-sm text-slate-500 mt-0.5">Raised $40M — Total $120M to date</div>
                    <div className="text-sm text-slate-500">March 2025</div>
                  </div>
                </div>
              </div>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 mt-3">
                <Plus className="w-4 h-4" />
                Add event
              </button>
            </Card>

            {/* Meetings */}
            <Card className="p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-900">Meetings <span className="text-slate-500 font-normal">(3)</span></h3>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                  <Plus className="w-4 h-4" />
                  Schedule
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {meetings.map((meeting, i) => (
                  <div key={i} className="py-3 flex items-center justify-between">
                    <div>
                      <div className="font-medium text-slate-900 text-sm">{meeting.title}</div>
                      <div className="text-xs text-slate-500">{meeting.date}</div>
                    </div>
                    <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', meetingTypeColors[meeting.type])}>
                      {meeting.type}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Open Tasks */}
            <Card className="p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-900">Open Tasks <span className="text-slate-500 font-normal">(3)</span></h3>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                  <Plus className="w-4 h-4" />
                  Add task
                </button>
              </div>
              <div className="space-y-3">
                {openTasks.map((task, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Checkbox checked={false} onChange={() => {}} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-slate-900">{task.title}</div>
                      <div className="text-xs text-slate-500">Due {task.due}</div>
                    </div>
                    <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', task.priorityColor)}>
                      {task.priority}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Note */}
            <Card className="p-5">
              <h3 className="font-semibold text-slate-900 mb-3">Quick Note</h3>
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add a note about this company..."
                className="w-full h-24 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
              <Button size="sm" className="mt-3 bg-blue-600 hover:bg-blue-700">
                Save Note
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

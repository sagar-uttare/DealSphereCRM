import { Link } from 'react-router-dom';
import { Building2, TrendingUp, Calendar, CheckSquare, Mail, ArrowRight, Filter, ArrowUpRight, ArrowDownRight, Phone, MessageSquare, Link as LinkIcon } from 'lucide-react';
import { Header } from '../components/Header';
import { Card } from '../components/ui';
import { dashboardStats, pipelineFunnel, leads as mockLeads } from '../data/mockData';
import { cn } from '../utils/cn';
import type { Lead } from '../types';

const statCards = [
  { label: 'Total Companies', value: dashboardStats.totalCompanies, change: dashboardStats.companiesChange, icon: Building2, iconBg: 'bg-blue-50', iconColor: 'text-blue-600', positive: true },
  { label: 'Active Leads', value: dashboardStats.activeLeads, change: dashboardStats.leadsChange, icon: TrendingUp, iconBg: 'bg-purple-50', iconColor: 'text-purple-600', positive: true },
  { label: 'Meetings This Week', value: dashboardStats.meetingsThisWeek, change: dashboardStats.meetingsChange, icon: Calendar, iconBg: 'bg-amber-50', iconColor: 'text-amber-600', positive: true },
  { label: 'Open Tasks', value: dashboardStats.openTasks, change: dashboardStats.tasksChange, icon: CheckSquare, iconBg: 'bg-red-50', iconColor: 'text-red-600', positive: false },
  { label: 'Campaign Reply Rate', value: `${dashboardStats.campaignReplyRate}%`, change: dashboardStats.campaignChange, icon: Mail, iconBg: 'bg-green-50', iconColor: 'text-green-600', positive: true },
];

const recentActivities = [
  { type: 'Email', subject: 'Initial outreach re: strategic partnership', company: 'Apex Capital Group', contact: 'Sarah Chen', outcome: 'Positive', time: '2h ago', icon: Mail },
  { type: 'Call', subject: 'Q3 earnings discussion and pipeline update', company: 'Meridian Ventures', contact: 'James Holloway', outcome: 'Positive', time: '3h ago', icon: Phone },
  { type: 'Meeting', subject: 'Term sheet walkthrough — Series C round', company: 'NovaTech Industries', contact: 'Priya Nair', outcome: 'Positive', time: '5h ago', icon: Calendar },
  { type: 'LinkedIn', subject: 'Connection request and intro message sent', company: 'Blue Ridge PE', contact: 'Thomas Müller', outcome: 'No Response', time: '7h ago', icon: LinkIcon },
  { type: 'Email', subject: 'Follow-up: LOI documentation package', company: 'Frontier Digital', contact: 'Angela Brooks', outcome: 'No Response', time: '9h ago', icon: Mail },
  { type: 'Call', subject: 'Management team Q&A call — due diligence', company: 'Cascade Biotech', contact: 'Ryan Takeda', outcome: 'Positive', time: '1d ago', icon: Phone },
  { type: 'Email', subject: 'Introductory deck + market landscape analysis', company: 'Stonewall Capital', contact: 'Nina Osei', outcome: 'Positive', time: '1d ago', icon: Mail },
  { type: 'SMS', subject: 'Quick check-in on next steps post-meeting', company: 'Vantage Holdings', contact: 'Carlos Rivera', outcome: 'No Response', time: '2d ago', icon: MessageSquare },
  { type: 'Meeting', subject: 'Kick-off call with CEO and CTO', company: 'Quantum Leap Fund', contact: 'Emily Zhang', outcome: 'Positive', time: '2d ago', icon: Calendar },
  { type: 'LinkedIn', subject: 'Sent InMail re: acquisition advisory mandate', company: 'Summit Equity', contact: 'David Okafor', outcome: 'No Response', time: '3d ago', icon: LinkIcon },
];

const upcomingMeetings = [
  { title: 'Q3 Strategy Review', company: 'Apex Capital Group', contact: 'Sarah Chen', type: 'Follow-up', time: 'Today, 2:00 PM' },
  { title: 'Series C Intro Call', company: 'NovaTech Industries', contact: 'Priya Nair', type: 'Intro Call', time: 'Today, 4:30 PM' },
  { title: 'Management Diligence', company: 'Meridian Ventures', contact: 'James Holloway', type: 'Due Diligence', time: 'Thu, 10:00 AM' },
  { title: 'Term Sheet Walkthrough', company: 'Cascade Biotech', contact: 'Ryan Takeda', type: 'Closing', time: 'Thu, 1:00 PM' },
  { title: 'Pitch Deck Presentation', company: 'Frontier Digital', contact: 'Angela Brooks', type: 'Pitch', time: 'Fri, 9:00 AM' },
];

const myTasks = [
  { title: 'Send LOI draft to legal team', company: 'Meridian Ventures', priority: 'High', due: '2 days ago', overdue: true },
  { title: 'Review financial model v3', company: 'NovaTech Industries', priority: 'High', due: 'Yesterday', overdue: true },
  { title: 'Schedule management call', company: 'Cascade Biotech', priority: 'Medium', due: 'Yesterday', overdue: true },
  { title: 'Update CRM stage for Frontier', company: 'Frontier Digital', priority: 'Low', due: '3 days ago', overdue: true },
  { title: 'Prepare DD checklist', company: 'Apex Capital Group', priority: 'High', due: 'Today', overdue: false },
  { title: 'Call back Thomas re: syndicate', company: 'Blue Ridge PE', priority: 'Medium', due: 'Today', overdue: false },
  { title: 'Send outreach to Summit Eq...', company: 'Summit Equity', priority: 'Medium', due: 'Today', overdue: false },
  { title: 'Compile sector comp analysis', company: 'Quantum Leap Fund', priority: 'Medium', due: 'Thu', overdue: false },
  { title: 'Upload data room documents', company: 'Stonewall Capital', priority: 'Low', due: 'Fri', overdue: false },
  { title: 'First meeting debrief write-up', company: 'Vantage Holdings', priority: 'Low', due: 'Fri', overdue: false, completed: true },
];

const typeColors: Record<string, string> = {
  Email: 'bg-blue-50 text-blue-600',
  Call: 'bg-green-50 text-green-600',
  Meeting: 'bg-amber-50 text-amber-600',
  LinkedIn: 'bg-blue-50 text-blue-700',
  SMS: 'bg-slate-100 text-slate-600',
};

const meetingTypeColors: Record<string, string> = {
  'Follow-up': 'bg-blue-50 text-blue-700',
  'Intro Call': 'bg-cyan-50 text-cyan-700',
  'Due Diligence': 'bg-amber-50 text-amber-700',
  Closing: 'bg-green-50 text-green-700',
  Pitch: 'bg-purple-50 text-purple-700',
};

const priorityColors: Record<string, string> = {
  High: 'bg-red-50 text-red-700',
  Medium: 'bg-amber-50 text-amber-700',
  Low: 'bg-slate-100 text-slate-600',
};

const stageColors: Record<string, string> = {
  Hot: 'bg-red-50 text-red-700',
  'In Discussion': 'bg-amber-50 text-amber-700',
  Warm: 'bg-blue-50 text-blue-700',
  Cold: 'bg-slate-100 text-slate-700',
  Won: 'bg-green-50 text-green-700',
  Lost: 'bg-slate-200 text-slate-700',
};

interface DashboardProps {
  onOpenNewLead?: () => void;
  leads?: Lead[];
}

export function Dashboard({ onOpenNewLead, leads = mockLeads }: DashboardProps) {
  const overdueCount = myTasks.filter(t => t.overdue && !t.completed).length;

  return (
    <div>
      <Header
        title="Good morning, James"
        subtitle="Wednesday, July 16, 2025 · Q3 FY2025"
        actionLabel="New Lead"
        onAction={onOpenNewLead}
      />

      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-5 gap-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="p-5">
                <div className="flex items-start justify-between">
                  <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', stat.iconBg)}>
                    <Icon className={cn('w-5 h-5', stat.iconColor)} />
                  </div>
                  <div className={cn('flex items-center gap-1 text-sm font-medium px-2 py-0.5 rounded-full', stat.positive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700')}>
                    {stat.positive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                    {stat.change > 0 ? '+' : ''}{stat.change}{typeof stat.value === 'string' && stat.value.includes('%') ? '%' : ''}
                  </div>
                </div>
                <div className="mt-3">
                  <div className="text-2xl font-semibold text-slate-900">{stat.value}</div>
                  <div className="text-sm text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Pipeline Funnel, Top Leads, Upcoming Meetings */}
        <div className="grid grid-cols-3 gap-6">
          {/* Pipeline Funnel */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-900">Pipeline Funnel</h3>
              <span className="text-sm text-slate-500">213 total leads</span>
            </div>
            <div className="space-y-3">
              {pipelineFunnel.map((stage) => (
                <div key={stage.stage} className="flex items-center gap-3">
                  <span className="text-sm text-slate-600 w-28">{stage.stage}</span>
                  <div className="flex-1 relative">
                    <div className="h-8 bg-slate-100 rounded-lg overflow-hidden">
                      <div
                        className={cn('h-full rounded-lg flex items-center px-3 text-white text-sm font-medium', stage.color)}
                        style={{ width: `${(stage.count / 84) * 100}%` }}
                      >
                        {stage.count}
                      </div>
                    </div>
                  </div>
                  <div className={cn('w-12 text-center text-sm font-medium px-2 py-1 rounded-lg', stage.lightColor, stage.textColor)}>
                    {stage.count}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200 flex items-center gap-2 text-sm text-slate-600">
              <ArrowRight className="w-4 h-4" />
              <span>Conversion: Cold → Won</span>
              <span className="font-semibold text-slate-900 ml-1">14.3%</span>
            </div>
          </Card>

          {/* Top Leads by Score */}
          <Card className="p-0">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-semibold text-slate-900">Top Leads by Score</h3>
              <Link to="/leads" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all</Link>
            </div>
            <div className="divide-y divide-slate-100">
              {leads.slice(0, 5).map((lead, i) => (
                <div key={lead.id} className="p-4 flex items-center gap-4">
                  <span className="text-sm text-slate-400 w-4">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-slate-900">{lead.company}</div>
                    <span className={cn('inline-block mt-1 text-xs px-2 py-0.5 rounded-full font-medium', stageColors[lead.stage] || 'bg-slate-100 text-slate-600')}>
                      {lead.stage}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-xs text-slate-500">Score</div>
                      <div className="text-sm font-semibold text-slate-900">{lead.score}</div>
                    </div>
                    <div className="w-24">
                      <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={cn('h-full rounded-full', lead.score >= 80 ? 'bg-green-500' : lead.score >= 60 ? 'bg-blue-500' : 'bg-amber-500')}
                          style={{ width: `${lead.score}%` }}
                        />
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium text-slate-600">
                      {lead.contact.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-sm text-slate-600 w-16">{lead.contact}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Upcoming Meetings */}
          <Card className="p-0">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-semibold text-slate-900">Upcoming Meetings</h3>
              <Link to="/meetings" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View calendar</Link>
            </div>
            <div className="divide-y divide-slate-100">
              {upcomingMeetings.map((meeting, i) => (
                <div key={i} className="p-4 flex items-center gap-4">
                  <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium text-slate-600">
                    {meeting.contact.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-slate-900 text-sm">{meeting.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{meeting.company} · {meeting.contact}</div>
                  </div>
                  <div className="text-right">
                    <span className={cn('inline-block text-xs px-2 py-0.5 rounded-full font-medium', meetingTypeColors[meeting.type] || 'bg-slate-100 text-slate-600')}>
                      {meeting.type}
                    </span>
                    <div className="text-xs text-slate-500 mt-1">{meeting.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Activity and My Tasks */}
        <div className="grid grid-cols-3 gap-6">
          {/* Recent Activity */}
          <Card className="p-0 col-span-2">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h3 className="font-semibold text-slate-900">Recent Activity</h3>
                <button className="text-sm text-slate-500 hover:text-slate-700 px-2 py-1 rounded-lg hover:bg-slate-100">All types</button>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-800 px-3 py-1.5 border border-slate-300 rounded-lg hover:bg-slate-50">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <Link to="/activities" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all</Link>
              </div>
            </div>
            <div className="divide-y divide-slate-100">
              {recentActivities.map((activity, i) => {
                const Icon = activity.icon;
                return (
                  <div key={i} className="p-4 flex items-center gap-4">
                    <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center', typeColors[activity.type] || 'bg-slate-100 text-slate-600')}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-slate-900 text-sm">{activity.subject}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {activity.company} · {activity.contact} · <span className={cn(activity.outcome === 'Positive' ? 'text-green-600' : 'text-slate-500')}>{activity.outcome}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">{activity.type}</span>
                      <div className="text-xs text-slate-500 mt-1">{activity.time}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* My Tasks */}
          <Card className="p-0">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-slate-900">My Tasks</h3>
                <span className="text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded-full font-medium">{overdueCount} overdue</span>
              </div>
              <Link to="/tasks" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all</Link>
            </div>
            <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
              <div>
                <div className="text-xs font-semibold text-red-600 uppercase tracking-wider mb-2">Overdue</div>
                <div className="space-y-2">
                  {myTasks.filter(t => t.overdue && !t.completed).map((task, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50">
                      <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-slate-900">{task.title}</div>
                        <div className="text-xs text-slate-500">{task.company}</div>
                      </div>
                      <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', priorityColors[task.priority])}>{task.priority}</span>
                      <span className="text-xs text-red-600 font-medium">{task.due}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-amber-600 uppercase tracking-wider mb-2">Due Today</div>
                <div className="space-y-2">
                  {myTasks.filter(t => t.due === 'Today' && !t.completed).map((task, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50">
                      <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-slate-900">{task.title}</div>
                        <div className="text-xs text-slate-500">{task.company}</div>
                      </div>
                      <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', priorityColors[task.priority])}>{task.priority}</span>
                      <span className="text-xs text-amber-600 font-medium">{task.due}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">This Week</div>
                <div className="space-y-2">
                  {myTasks.filter(t => !t.overdue && t.due !== 'Today' && !t.completed).slice(0, 3).map((task, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50">
                      <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-slate-900">{task.title}</div>
                        <div className="text-xs text-slate-500">{task.company}</div>
                      </div>
                      <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', priorityColors[task.priority])}>{task.priority}</span>
                      <span className="text-xs text-slate-500">{task.due}</span>
                    </div>
                  ))}
                  {myTasks.filter(t => t.completed).map((task, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-lg">
                      <input type="checkbox" checked className="w-4 h-4 rounded border-slate-300 text-blue-600" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-slate-400 line-through">{task.title}</div>
                        <div className="text-xs text-slate-400">{task.company}</div>
                      </div>
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-slate-100 text-slate-500">{task.priority}</span>
                      <span className="text-xs text-slate-400">{task.due}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

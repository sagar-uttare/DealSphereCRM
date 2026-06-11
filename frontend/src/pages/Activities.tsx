import { useState } from 'react';
import { Search, Plus, ChevronLeft, ChevronRight, Filter, Mail, Phone, Calendar, Link as LinkIcon, MessageSquare } from 'lucide-react';
import { Card, Button, Checkbox } from '../components/ui';
import { activities } from '../data/mockData';
import { cn } from '../utils/cn';

const typeIcons: Record<string, React.FC<{ className?: string }>> = {
  Email: Mail,
  Call: Phone,
  Meeting: Calendar,
  LinkedIn: LinkIcon,
  SMS: MessageSquare,
};

const typeColors: Record<string, string> = {
  Email: 'bg-blue-50 text-blue-600',
  Call: 'bg-green-50 text-green-600',
  Meeting: 'bg-purple-50 text-purple-600',
  LinkedIn: 'bg-blue-50 text-blue-700',
  SMS: 'bg-pink-50 text-pink-600',
};

const statusColors: Record<string, string> = {
  Completed: 'bg-green-50 text-green-700 border-green-200',
  Logged: 'bg-slate-100 text-slate-600 border-slate-200',
  Scheduled: 'bg-blue-50 text-blue-700 border-blue-200',
};

const outcomeColors: Record<string, string> = {
  Positive: 'bg-green-50 text-green-700',
  Opened: 'bg-blue-50 text-blue-700',
  'No answer': 'bg-slate-100 text-slate-600',
  Accepted: 'bg-green-50 text-green-700',
  Sent: 'bg-blue-50 text-blue-700',
  'No Response': 'bg-slate-100 text-slate-600',
};

const timelineActivities = [
  {
    date: 'Monday, Feb 24, 2025',
    items: [
      { type: 'Meeting', subject: 'IC intro meeting', company: 'Helios Bio', contact: 'R. Mehta', owner: 'A. Kapoor', time: '2:00 PM', outcome: 'Positive', description: 'Strong interest in Series C lead. Discussed deal structure and board seat. CFO joining next call.', nextAction: 'Send updated term sheet', nextActionDate: 'Feb 26' },
    ],
  },
  {
    date: 'Monday, Feb 18, 2025',
    items: [
      { type: 'Email', subject: 'Q1 outreach', company: 'Nuvei Pay', contact: 'S. Park', owner: 'A. Kapoor', time: '10:15 AM', outcome: 'Opened', description: 'Initial cold outreach for Q1 pipeline. Included product overview deck.', nextAction: 'Follow up if no reply', nextActionDate: 'Feb 28' },
    ],
  },
  {
    date: 'Wednesday, Feb 12, 2025',
    items: [
      { type: 'Call', subject: 'Discovery call', company: 'Tract', contact: 'J. Lin', owner: 'D. Shah', time: '11:30 AM', outcome: 'No answer', description: 'Called twice. No answer. Left voicemail on second attempt.', nextAction: 'Retry discovery call', nextActionDate: 'Feb 14' },
      { type: 'Email', subject: 'Follow-up: LOI documentation package', company: 'Frontier Digital', contact: 'A. Brooks', owner: 'J. Harlow', time: '9:00 AM', outcome: 'No Response', description: 'Sent full LOI documentation package with data room access instructions.', nextAction: 'Check response on docs' },
    ],
  },
  {
    date: 'Monday, Feb 10, 2025',
    items: [
      { type: 'LinkedIn', subject: 'Connection request', company: 'Zest Labs', contact: 'A. Roy', owner: 'M. Iyer', time: '3:45 PM', outcome: 'Accepted', description: 'Sent personalised connection note referencing CleanTech Summit.', nextAction: 'Send intro message' },
    ],
  },
];

export function Activities() {
  const [view, setView] = useState<'table' | 'timeline'>('table');

  return (
    <div>
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Activities</h1>
            <p className="text-sm text-slate-500 mt-0.5">All touchpoints and logged interactions across your pipeline</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search activities..."
                className="pl-9 pr-4 py-2 w-64 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Button>
              <Plus className="w-4 h-4 mr-1.5" />
              Log Activity
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => setView('table')}
              className={cn('flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md font-medium transition-colors', view === 'table' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900')}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="3" y1="15" x2="21" y2="15" />
                <line x1="9" y1="3" x2="9" y2="21" />
              </svg>
              Table
            </button>
            <button
              onClick={() => setView('timeline')}
              className={cn('flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md font-medium transition-colors', view === 'timeline' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900')}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
              Timeline
            </button>
          </div>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Type</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Date range</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Owner</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Status</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Outcome</option>
          </select>
          <button className="ml-auto text-sm text-slate-600 hover:text-slate-800 flex items-center gap-1">
            <Filter className="w-4 h-4" />
            Clear filters
          </button>
        </div>
      </div>

      <div className="p-6">
        {view === 'table' ? (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="w-12 px-4 py-3">
                      <Checkbox checked={false} onChange={() => {}} />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Subject</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Company</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Lead</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Owner</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Next Action</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Outcome</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activities.map((activity) => {
                    const Icon = typeIcons[activity.type] || Mail;
                    return (
                      <tr key={activity.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3">
                          <Checkbox checked={false} onChange={() => {}} />
                        </td>
                        <td className="px-4 py-3">
                          <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', typeColors[activity.type] || 'bg-slate-100 text-slate-600')}>
                            <Icon className="w-4 h-4" />
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-900 font-medium max-w-48 truncate">{activity.subject}</td>
                        <td className="px-4 py-3 text-sm text-blue-600">{activity.company}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{activity.contact}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{activity.lead}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{activity.owner}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{activity.date}</td>
                        <td className="px-4 py-3">
                          {activity.nextAction ? (
                            <span className="text-xs bg-amber-50 text-amber-700 px-2 py-1 rounded-full">{activity.nextAction}</span>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', statusColors[activity.status])}>
                            {activity.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium', outcomeColors[activity.outcome] || 'bg-slate-100 text-slate-600')}>
                            {activity.outcome}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 bg-slate-50">
              <div className="text-sm text-slate-600">Showing 1–8 of 124 activities</div>
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-sm font-medium">1</button>
                <button className="px-3 py-1.5 rounded-lg hover:bg-slate-200 text-slate-600 text-sm">2</button>
                <button className="px-3 py-1.5 rounded-lg hover:bg-slate-200 text-slate-600 text-sm">3</button>
                <span className="px-2 text-slate-400">...</span>
                <button className="px-3 py-1.5 rounded-lg hover:bg-slate-200 text-slate-600 text-sm">13</button>
                <button className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Timeline View</h2>
              <span className="text-sm text-slate-500">Switch to Timeline tab to expand</span>
            </div>
            {timelineActivities.map((day, i) => (
              <div key={i}>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">{day.date}</div>
                <div className="space-y-3">
                  {day.items.map((item, j) => {
                    const Icon = typeIcons[item.type] || Mail;
                    return (
                      <Card key={j} className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0', typeColors[item.type] || 'bg-slate-100 text-slate-600')}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="font-medium text-slate-900">{item.subject}</div>
                              <div className="text-sm text-slate-500 mt-0.5">
                                <span className="text-blue-600">{item.company}</span> · {item.contact} · by {item.owner}
                              </div>
                              {item.description && (
                                <div className="text-sm text-slate-600 mt-2">{item.description}</div>
                              )}
                              {item.nextAction && (
                                <div className="flex items-center gap-2 mt-2 text-sm text-slate-500">
                                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                  </svg>
                                  Next: {item.nextAction}
                                  <span className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">{item.nextActionDate}</span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="text-sm text-slate-500">{item.time}</div>
                            <span className={cn('inline-block mt-1 text-xs px-2 py-0.5 rounded-full font-medium', outcomeColors[item.outcome] || 'bg-slate-100 text-slate-600')}>
                              {item.outcome}
                            </span>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

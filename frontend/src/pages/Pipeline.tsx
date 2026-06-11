import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Bookmark, Plus, Filter as FilterIcon, Clock, Mail, Phone, Calendar, Link as LinkIcon, MessageSquare } from 'lucide-react';
import { Card, Button, Checkbox } from '../components/ui';
import { pipelineStages, leads as mockLeads, users } from '../data/mockData';
import { cn } from '../utils/cn';
import type { Lead } from '../types';

const stageDotColors: Record<string, string> = {
  Cold: 'bg-slate-400',
  Warm: 'bg-blue-500',
  Hot: 'bg-red-500',
  'In Discussion': 'bg-amber-600',
  Won: 'bg-green-500',
  Lost: 'bg-slate-600',
};

const priorityColors: Record<string, string> = {
  High: 'text-red-600',
  Medium: 'text-amber-700',
  Low: 'text-slate-500',
};

const priorityDotColors: Record<string, string> = {
  High: 'bg-red-500',
  Medium: 'bg-amber-600',
  Low: 'bg-slate-400',
};

const scoreBarColors: Record<string, string> = {
  High: 'bg-green-500',
  Medium: 'bg-blue-500',
  Low: 'bg-amber-600',
};

const activityIcons: Record<string, React.FC<{ className?: string }>> = {
  Email: Mail,
  Call: Phone,
  Meeting: Calendar,
  LinkedIn: LinkIcon,
  SMS: MessageSquare,
};

interface PipelineProps {
  leads?: Lead[];
  onSelectLead?: (leadId: string) => void;
}

export function Pipeline({ leads = mockLeads, onSelectLead }: PipelineProps) {
  const [view, setView] = useState<'kanban' | 'list'>('kanban');
  const [selectedOwners, setSelectedOwners] = useState<string[]>([]);
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([]);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);

  const kanbanLeads: Record<string, Lead[]> = useMemo(() => ({
    Cold: leads.filter((l) => l.stage === 'Cold'),
    Warm: leads.filter((l) => l.stage === 'Warm'),
    Hot: leads.filter((l) => l.stage === 'Hot'),
    'In Discussion': leads.filter((l) => l.stage === 'In Discussion'),
    Won: leads.filter((l) => l.stage === 'Won'),
    Lost: leads.filter((l) => l.stage === 'Lost'),
  }), [leads]);

  return (
    <div>
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-semibold text-slate-900">Pipeline</h1>
            <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
              <button
                onClick={() => setView('kanban')}
                className={cn('flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md font-medium transition-colors', view === 'kanban' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900')}
              >
                <FilterIcon className="w-4 h-4" />
                Kanban
              </button>
              <button
                onClick={() => setView('list')}
                className={cn('flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md font-medium transition-colors', view === 'list' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900')}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="8" y1="6" x2="21" y2="6" />
                  <line x1="8" y1="12" x2="21" y2="12" />
                  <line x1="8" y1="18" x2="21" y2="18" />
                  <line x1="3" y1="6" x2="3.01" y2="6" />
                  <line x1="3" y1="12" x2="3.01" y2="12" />
                  <line x1="3" y1="18" x2="3.01" y2="18" />
                </svg>
                List
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search leads..."
                className="pl-9 pr-4 py-2 w-64 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-800 px-3 py-2 border border-slate-300 rounded-lg hover:bg-slate-50">
              <Bookmark className="w-4 h-4" />
              Saved view
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
            </button>
            <Button>+ New Lead</Button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Filters Sidebar */}
        <div className="w-64 bg-white border-r border-slate-200 p-4 min-h-[calc(100vh-73px)]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Filters</span>
            <button className="text-sm text-blue-600 hover:text-blue-700">Clear</button>
          </div>

          <div className="space-y-6">
            <div>
              <div className="text-sm font-medium text-slate-900 mb-2">Owner</div>
              <div className="space-y-2">
                {users.slice(0, 4).map((user) => (
                  <label key={user.id} className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      checked={selectedOwners.includes(user.id)}
                      onChange={(checked) => {
                        if (checked) setSelectedOwners([...selectedOwners, user.id]);
                        else setSelectedOwners(selectedOwners.filter(id => id !== user.id));
                      }}
                    />
                    <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium text-slate-600">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-sm text-slate-700">{user.fullName}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-medium text-slate-900 mb-2">Priority</div>
              <div className="space-y-2">
                {['High', 'Medium', 'Low'].map((priority) => (
                  <label key={priority} className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      checked={selectedPriorities.includes(priority)}
                      onChange={(checked) => {
                        if (checked) setSelectedPriorities([...selectedPriorities, priority]);
                        else setSelectedPriorities(selectedPriorities.filter(p => p !== priority));
                      }}
                    />
                    <span className={cn('w-2.5 h-2.5 rounded-full', priorityDotColors[priority])} />
                    <span className="text-sm text-slate-700">{priority}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-medium text-slate-900 mb-2">Source</div>
              <div className="space-y-2">
                {['Referral', 'Inbound', 'Outbound', 'Conference'].map((source) => (
                  <label key={source} className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      checked={selectedSources.includes(source)}
                      onChange={(checked) => {
                        if (checked) setSelectedSources([...selectedSources, source]);
                        else setSelectedSources(selectedSources.filter(s => s !== source));
                      }}
                    />
                    <span className="text-sm text-slate-700">{source}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-medium text-slate-900 mb-2">Score Range</div>
              <div className="px-1">
                <div className="relative h-2 bg-slate-200 rounded-full">
                  <div className="absolute h-full bg-blue-500 rounded-full" style={{ left: '0%', right: '0%' }} />
                </div>
                <div className="flex justify-between mt-2 text-xs text-slate-500">
                  <span>40</span>
                  <span>100</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="flex-1 p-6 overflow-x-auto">
          <div className="flex gap-4 min-w-max">
            {pipelineStages.slice(0, 5).map((stage) => (
              <div key={stage.name} className="w-72 flex-shrink-0">
                <div className="flex items-center gap-2 mb-4">
                  <span className={cn('w-3 h-3 rounded-full', stageDotColors[stage.name])} />
                  <h3 className="font-semibold text-slate-900">{stage.name}</h3>
                  <span className="text-sm text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{stage.count}</span>
                  <button className="ml-auto text-slate-400 hover:text-slate-600">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3">
                  {kanbanLeads[stage.name]?.map((lead) => {
                    const ActivityIcon = activityIcons[lead.lastActivityType] || Mail;
                    return (
                      <Link key={lead.id} to={`/leads/${lead.id}`} onClick={() => onSelectLead?.(lead.id)}>
                        <Card className={cn('p-4 cursor-pointer hover:shadow-md transition-shadow', stage.name === 'In Discussion' ? 'ring-2 ring-blue-500' : '')}>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-1.5">
                              <span className={cn('w-2 h-2 rounded-full', priorityDotColors[lead.priority])} />
                              <span className={cn('text-xs font-medium', priorityColors[lead.priority])}>{lead.priority}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                <div
                                  className={cn('h-full rounded-full', scoreBarColors[lead.priority])}
                                  style={{ width: `${lead.score}%` }}
                                />
                              </div>
                              <span className="text-sm font-semibold text-slate-900">{lead.score}</span>
                            </div>
                          </div>
                          <div className="font-medium text-slate-900 mb-0.5">{lead.company}</div>
                          <div className="text-sm text-slate-500 mb-3">{lead.contact}</div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-slate-400">
                              <span className="flex items-center gap-1 text-xs">
                                <Clock className="w-3.5 h-3.5" />
                                {lead.lastActivity}d
                              </span>
                              <ActivityIcon className="w-3.5 h-3.5" />
                            </div>
                            <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium text-slate-600">
                              {lead.owner.split(' ').map(n => n[0]).join('')}
                            </div>
                          </div>
                        </Card>
                      </Link>
                    );
                  })}

                  {stage.name === 'In Discussion' && (
                    <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center bg-blue-50/50">
                      <span className="text-sm text-blue-600 font-medium">Drop here</span>
                    </div>
                  )}

                  <button className="w-full py-2 text-sm text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-lg flex items-center justify-center gap-1 transition-colors">
                    <Plus className="w-4 h-4" />
                    Add lead
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

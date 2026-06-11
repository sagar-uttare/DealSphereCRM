import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, Edit, Plus, Send, Trash2, Save } from 'lucide-react';
import { Card, Button, Checkbox, Input, Select } from '../components/ui';
import { stageHistory as mockStageHistory, scoreBreakdown, tasks } from '../data/mockData';
import { cn } from '../utils/cn';
import type { Lead } from '../types';

const tabs = ['Overview', 'Activity', 'Tasks', 'Meetings', 'Notes'];

const priorityColors: Record<string, string> = {
  High: 'bg-red-50 text-red-700 border-red-200',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200',
  Low: 'bg-slate-100 text-slate-600 border-slate-200',
};


interface LeadsProps {
  lead?: Lead;
  onUpdateLead?: (lead: Lead) => void;
  onDeleteLead?: (leadId: string) => void;
}

export function Leads({ lead, onUpdateLead, onDeleteLead }: LeadsProps) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [noteType, setNoteType] = useState('Note');
  const [noteText, setNoteText] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [draftLead, setDraftLead] = useState<Lead | undefined>(lead);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    setDraftLead(lead);
  }, [lead, id]);

  const openTasks = useMemo(
    () => tasks.filter((t) => !t.completed && draftLead && t.lead.toLowerCase().includes(draftLead.company.split(' ')[0].toLowerCase())),
    [draftLead]
  );

  if (!draftLead) {
    return <div className="p-6 text-slate-500">Lead not found.</div>;
  }

  const handleSave = () => {
    if (draftLead) {
      onUpdateLead?.(draftLead);
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    onDeleteLead?.(draftLead.id);
    navigate('/pipeline');
  };

  const computedStageHistory = [
    { stage: draftLead.stage, owner: draftLead.owner, date: 'Today', note: 'Stage updated from lead detail.' },
    ...mockStageHistory,
  ];

  return (
    <div>
      <div className="bg-white border-b border-slate-200 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="hover:text-slate-700 cursor-pointer" onClick={() => navigate('/pipeline')}>Leads</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-slate-900 font-medium">{draftLead.company} · {draftLead.contact}</span>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-slate-200 px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center text-xl font-bold text-blue-600">
              {draftLead.company[0]}
            </div>
            <div>
              <div className="flex items-center gap-3">
                {isEditing ? (
                  <Input value={draftLead.company} onChange={(v) => setDraftLead({ ...draftLead, company: v })} className="w-56" />
                ) : (
                  <h1 className="text-xl font-semibold text-slate-900">{draftLead.company}</h1>
                )}
                <span className="text-slate-500">·</span>
                {isEditing ? (
                  <Input value={draftLead.contact} onChange={(v) => setDraftLead({ ...draftLead, contact: v })} className="w-48" />
                ) : (
                  <span className="text-slate-700">{draftLead.contact} ({draftLead.contactRole})</span>
                )}
              </div>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                <Select
                  value={draftLead.stage}
                  onChange={(v) => setDraftLead({ ...draftLead, stage: v as Lead['stage'] })}
                  options={[
                    { value: 'Cold', label: 'Cold' },
                    { value: 'Warm', label: 'Warm' },
                    { value: 'Hot', label: 'Hot' },
                    { value: 'In Discussion', label: 'In Discussion' },
                    { value: 'Won', label: 'Won' },
                    { value: 'Lost', label: 'Lost' },
                  ]}
                  className="min-w-40"
                />
                <Select
                  value={draftLead.priority}
                  onChange={(v) => setDraftLead({ ...draftLead, priority: v as Lead['priority'] })}
                  options={[
                    { value: 'High', label: 'High' },
                    { value: 'Medium', label: 'Medium' },
                    { value: 'Low', label: 'Low' },
                  ]}
                  className="min-w-28"
                />
                <div className="flex items-center gap-1.5 text-sm text-slate-600">
                  <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium">
                    {draftLead.owner.split(' ').map((n) => n[0]).join('')}
                  </div>
                  {isEditing ? (
                    <Input value={draftLead.owner} onChange={(v) => setDraftLead({ ...draftLead, owner: v })} className="w-36" />
                  ) : (
                    draftLead.owner
                  )}
                </div>
                <span className="text-sm px-2.5 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full font-medium">{draftLead.status}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {isEditing ? (
              <Button onClick={handleSave}>
                <Save className="w-4 h-4 mr-1.5" />
                Save
              </Button>
            ) : (
              <Button onClick={() => setIsEditing(true)}>
                <Edit className="w-4 h-4 mr-1.5" />
                Edit
              </Button>
            )}
            <Button variant="outline" onClick={handleDelete}>
              <Trash2 className="w-4 h-4 mr-1.5" />
              Delete
            </Button>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-slate-200 px-6">
        <div className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'py-3 text-sm font-medium border-b-2 transition-colors',
                activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-6">
            <Card className="p-5">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Stage History</h3>
              <div className="space-y-0">
                {computedStageHistory.slice(0, 4).map((stage, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={cn('w-5 h-5 rounded-full border-2 flex items-center justify-center', i === 0 ? 'border-amber-500 bg-amber-500' : 'border-slate-300 bg-white')}>
                        {i === 0 && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                      {i < 3 && <div className="w-0.5 h-12 bg-slate-200 mt-1" />}
                    </div>
                    <div className="pb-6">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900">{stage.stage}</span>
                        <span className="text-sm text-slate-500">·</span>
                        <span className="text-sm text-slate-500">{stage.owner}</span>
                        <span className="text-sm text-slate-500">·</span>
                        <span className="text-sm text-slate-500">{stage.date}</span>
                      </div>
                      {stage.note && <div className="text-sm text-slate-600 mt-1">{stage.note}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Lead Details</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-slate-500 mb-1">Contact Role</div>
                  {isEditing ? <Input value={draftLead.contactRole} onChange={(v) => setDraftLead({ ...draftLead, contactRole: v })} /> : <div className="font-medium text-slate-900">{draftLead.contactRole}</div>}
                </div>
                <div>
                  <div className="text-slate-500 mb-1">Email</div>
                  {isEditing ? <Input value={draftLead.email || ''} onChange={(v) => setDraftLead({ ...draftLead, email: v })} /> : <div className="font-medium text-slate-900">{draftLead.email || '—'}</div>}
                </div>
                <div>
                  <div className="text-slate-500 mb-1">Phone</div>
                  {isEditing ? <Input value={draftLead.phone || ''} onChange={(v) => setDraftLead({ ...draftLead, phone: v })} /> : <div className="font-medium text-slate-900">{draftLead.phone || '—'}</div>}
                </div>
                <div>
                  <div className="text-slate-500 mb-1">Score</div>
                  {isEditing ? <Input type="number" value={String(draftLead.score)} onChange={(v) => setDraftLead({ ...draftLead, score: Number(v) || 0 })} /> : <div className="font-medium text-slate-900">{draftLead.score}/100</div>}
                </div>
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Quick Note</h3>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Add a note or log activity..."
                  className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button onClick={() => setDraftLead({ ...draftLead, notes: [draftLead.notes, noteText].filter(Boolean).join('\n') })}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex items-center gap-4 mt-3">
                {['Note', 'Email', 'Call', 'Meeting'].map((type) => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="noteType"
                      checked={noteType === type}
                      onChange={() => setNoteType(type)}
                      className="w-4 h-4 text-blue-600 border-slate-300"
                    />
                    <span className="text-sm text-slate-600">{type}</span>
                  </label>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Open Tasks</h3>
                  <span className="text-sm font-semibold text-blue-600">{openTasks.length}</span>
                </div>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                  <Plus className="w-4 h-4" />
                  Add Task
                </button>
              </div>
              <div className="space-y-3">
                {openTasks.slice(0, 3).map((task) => (
                  <div key={task.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50">
                    <Checkbox checked={false} onChange={() => {}} />
                    <span className="flex-1 text-sm text-slate-900">{task.title}</span>
                    <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium border', priorityColors[task.priority])}>{task.priority}</span>
                    <span className="text-sm text-slate-500">due {task.dueDate}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Score Breakdown</h3>
                <div className="text-right">
                  <span className="text-2xl font-bold text-slate-900">{draftLead.score}</span>
                  <span className="text-slate-500">/100</span>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-slate-600">Engagement</span>
                    <span className="text-sm font-medium text-green-600">{scoreBreakdown.engagement}/{scoreBreakdown.maxEngagement}</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: `${(scoreBreakdown.engagement / scoreBreakdown.maxEngagement) * 100}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-slate-600">Fit</span>
                    <span className="text-sm font-medium text-blue-600">{scoreBreakdown.fit}/{scoreBreakdown.maxFit}</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(scoreBreakdown.fit / scoreBreakdown.maxFit) * 100}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-slate-600">Intent</span>
                    <span className="text-sm font-medium text-amber-600">{scoreBreakdown.intent}/{scoreBreakdown.maxIntent}</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.min((scoreBreakdown.intent / scoreBreakdown.maxIntent) * 100, 100)}%` }} />
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Notes</h3>
              <div className="text-sm text-slate-600 whitespace-pre-wrap min-h-28">
                {draftLead.notes || 'No notes yet.'}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

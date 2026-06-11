import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, List, User, Link as LinkIcon, Edit, Activity, CheckSquare } from 'lucide-react';
import { Card, Button } from '../components/ui';
import { meetings } from '../data/mockData';
import { cn } from '../utils/cn';

const typeColors: Record<string, string> = {
  'Intro Call': 'bg-blue-100 text-blue-700 border-blue-200',
  'Management Pres': 'bg-teal-100 text-teal-700 border-teal-200',
  'Due Diligence': 'bg-purple-100 text-purple-700 border-purple-200',
  Closing: 'bg-green-100 text-green-700 border-green-200',
  'Follow-up': 'bg-amber-100 text-amber-700 border-amber-200',
};

const typeDotColors: Record<string, string> = {
  'Intro Call': 'bg-blue-500',
  'Management Pres': 'bg-teal-500',
  'Due Diligence': 'bg-purple-500',
  Closing: 'bg-green-500',
  'Follow-up': 'bg-amber-500',
};

const outcomeColors: Record<string, string> = {
  Positive: 'bg-green-50 text-green-700 border-green-200',
  Neutral: 'bg-amber-50 text-amber-700 border-amber-200',
  Pending: 'bg-slate-100 text-slate-600 border-slate-200',
  Completed: 'bg-green-50 text-green-700 border-green-200',
};

const locationColors: Record<string, string> = {
  Zoom: 'text-teal-600',
  'Google Meet': 'text-teal-600',
  'HQ Board Room': 'text-slate-500',
};

const timeSlots = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];
const days = ['Mon 24', 'Tue 25', 'Wed 26', 'Thu 27', 'Fri 28', 'Sat Mar 1'];

const calendarEvents: Record<string, Array<{ title: string; company: string; time: string; type: string; row: number; span: number }>> = {
  'Mon 24': [
    { title: 'IC Intro Meeting', company: 'Helios Bio', time: '10:00–11:00a', type: 'Intro Call', row: 2, span: 1 },
  ],
  'Tue 25': [
    { title: 'Mgmt Presentation', company: 'Nuvei', time: '1:00–2:00p', type: 'Management Pres', row: 5, span: 1 },
    { title: 'Portfolio Update', company: 'Vantage Holdings', time: '4:00–4:30p', type: 'Follow-up', row: 8, span: 1 },
  ],
  'Wed 26': [
    { title: 'Pitch Walkthrough', company: 'Orbital AI', time: '11:00–11:30a', type: 'Intro Call', row: 3, span: 1 },
  ],
  'Thu 27': [
    { title: 'DD Deep-Dive', company: 'Apex Capital', time: '9:00–10:30a', type: 'Due Diligence', row: 1, span: 1 },
    { title: 'Term Sheet Review', company: 'Cascade Biotech', time: '2:00–3:00p', type: 'Closing', row: 6, span: 1 },
  ],
  'Fri 28': [
    { title: 'DD Session', company: 'Tract Lending', time: '10:00–11:30a', type: 'Due Diligence', row: 2, span: 1 },
    { title: 'Closing Call', company: 'NovaTech', time: '2:00–3:00p', type: 'Closing', row: 6, span: 1 },
  ],
};

export function Meetings() {
  const [view, setView] = useState<'week' | 'list'>('week');
  const [selectedMeeting, setSelectedMeeting] = useState<typeof meetings[0] | null>(meetings[0]);

  return (
    <div>
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-semibold text-slate-900">Meetings</h1>
            <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
              <button
                onClick={() => setView('week')}
                className={cn('flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md font-medium transition-colors', view === 'week' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900')}
              >
                <CalendarIcon className="w-4 h-4" />
                Week
              </button>
              <button
                onClick={() => setView('list')}
                className={cn('flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md font-medium transition-colors', view === 'list' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900')}
              >
                <List className="w-4 h-4" />
                List
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm font-medium text-slate-900 px-2">Feb 24 – Mar 1</span>
              <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <Button variant="outline" size="sm">Today</Button>
            <Button>
              <Plus className="w-4 h-4 mr-1.5" />
              New Meeting
            </Button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 text-sm text-slate-600">
          {Object.entries(typeDotColors).map(([type, color]) => (
            <div key={type} className="flex items-center gap-2">
              <span className={cn('w-3 h-3 rounded-full', color)} />
              {type}
            </div>
          ))}
          <span className="ml-auto text-slate-400">14 meetings this week</span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Calendar View */}
        {view === 'week' && (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="w-20 px-4 py-3 text-xs font-medium text-slate-500"></th>
                    {days.map((day, i) => (
                      <th key={day} className={cn('px-4 py-3 text-center', i === 0 ? 'bg-blue-50' : '')}>
                        <div className={cn('text-xs font-medium', i === 0 ? 'text-blue-600' : 'text-slate-500')}>{day.split(' ')[0]}</div>
                        <div className={cn('text-lg font-semibold', i === 0 ? 'text-blue-600' : 'text-slate-900')}>{day.split(' ')[1]}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {timeSlots.map((time, rowIdx) => (
                    <tr key={time} className="border-b border-slate-100">
                      <td className="px-4 py-2 text-xs text-slate-500 text-right pr-4">{time}</td>
                      {days.map((day, colIdx) => {
                        const event = calendarEvents[day]?.find(e => e.row === rowIdx);
                        return (
                          <td key={`${day}-${time}`} className={cn('p-1 h-16 align-top', colIdx === 0 ? 'bg-blue-50/30' : '')}>
                            {event && (
                              <div
                                className={cn(
                                  'p-2 rounded-lg text-xs cursor-pointer',
                                  event.type === 'Intro Call' ? 'bg-blue-100 text-blue-800' :
                                  event.type === 'Management Pres' ? 'bg-teal-100 text-teal-800' :
                                  event.type === 'Due Diligence' ? 'bg-purple-100 text-purple-800' :
                                  event.type === 'Closing' ? 'bg-green-100 text-green-800' :
                                  'bg-amber-100 text-amber-800'
                                )}
                              >
                                <div className="font-medium">{event.title}</div>
                                <div className="opacity-80">{event.company}</div>
                                <div className="opacity-70">{event.time}</div>
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* List View */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-900">List View</h2>
            <span className="text-sm text-slate-500">5 meetings · Feb 24–28</span>
          </div>
          <Card className="overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Lead / Company</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Date & Time</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Created By</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {meetings.slice(0, 5).map((meeting) => (
                  <tr key={meeting.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => setSelectedMeeting(meeting)}>
                    <td className="px-4 py-3 text-sm font-medium text-slate-900">{meeting.title}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{meeting.company}</td>
                    <td className="px-4 py-3">
                      <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', typeColors[meeting.type])}>
                        {meeting.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">{meeting.date} · {meeting.time}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 text-sm text-slate-600">
                        <span className={cn('w-2 h-2 rounded-full', locationColors[meeting.location] === 'text-teal-600' ? 'bg-teal-500' : 'bg-slate-400')} />
                        {meeting.location}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">{meeting.createdBy}</td>
                    <td className="px-4 py-3">
                      <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', outcomeColors[meeting.outcome])}>
                        {meeting.outcome}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        {/* Meeting Detail Modal */}
        {selectedMeeting && (
          <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50" onClick={() => setSelectedMeeting(null)}>
            <div className="w-full max-w-2xl max-h-[80vh] overflow-y-auto m-4 bg-white rounded-xl border border-slate-200 shadow-sm" onClick={(e: React.MouseEvent) => e.stopPropagation()}>
              <div className="p-6 border-b border-slate-200 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-lg font-semibold text-slate-900">{selectedMeeting.title}</h2>
                    <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', typeColors[selectedMeeting.type])}>
                      {selectedMeeting.type}
                    </span>
                    <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', outcomeColors[selectedMeeting.outcome])}>
                      {selectedMeeting.outcome}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
                      {selectedMeeting.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarIcon className="w-4 h-4" />
                      {selectedMeeting.date.split(' ').slice(1).join(' ')} · {selectedMeeting.time}–{selectedMeeting.endTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className={cn('w-2 h-2 rounded-full', locationColors[selectedMeeting.location] === 'text-teal-600' ? 'bg-teal-500' : 'bg-slate-400')} />
                      {selectedMeeting.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      Created by {selectedMeeting.createdBy}
                    </span>
                  </div>
                </div>
                <button onClick={() => setSelectedMeeting(null)} className="text-slate-400 hover:text-slate-600">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Participants */}
                <div>
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Participants</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-slate-500 w-16">Internal</span>
                      <div className="flex items-center gap-2">
                        {selectedMeeting.participants.internal.map((p, i) => (
                          <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg">
                            <div className="w-6 h-6 rounded-full bg-slate-300 flex items-center justify-center text-xs font-medium text-slate-600">
                              {p.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className="text-sm text-slate-700">{p}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-slate-500 w-16">External</span>
                      <div className="flex items-center gap-2">
                        {selectedMeeting.participants.external.map((p, i) => (
                          <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg">
                            <div className="w-6 h-6 rounded-full bg-slate-300 flex items-center justify-center text-xs font-medium text-slate-600">
                              {p.split(' ')[0][0]}
                            </div>
                            <span className="text-sm text-slate-700">{p}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Outcome */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Outcome</h3>
                    <span className={cn('inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border', outcomeColors[selectedMeeting.outcome])}>
                      {selectedMeeting.outcome}
                    </span>
                  </div>
                  {selectedMeeting.description && (
                    <p className="text-sm text-slate-700">"{selectedMeeting.description}"</p>
                  )}
                </div>

                {/* Linked Lead */}
                {selectedMeeting.linkedLead && (
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <LinkIcon className="w-4 h-4" />
                    <span>Linked Lead:</span>
                    <span className="text-blue-600 font-medium">{selectedMeeting.linkedLead.name}</span>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                    <span className={cn('inline-flex px-2 py-0.5 rounded text-xs font-medium', typeColors[selectedMeeting.linkedLead.stage] || 'bg-slate-100')}>
                      {selectedMeeting.linkedLead.stage}
                    </span>
                    <button className="ml-auto text-blue-600 hover:text-blue-700 flex items-center gap-1">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                      Open
                    </button>
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-slate-200 flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <CheckSquare className="w-4 h-4 mr-1.5" />
                  Add follow-up task
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-1.5" />
                  Edit
                </Button>
                <Button variant="outline" size="sm">
                  <Activity className="w-4 h-4 mr-1.5" />
                  Log activity
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

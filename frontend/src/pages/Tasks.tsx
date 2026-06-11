import { useState } from 'react';
import { Search, ChevronDown, Calendar as CalendarIcon, User, Flag, Filter, Link as LinkIcon, Plus } from 'lucide-react';
import { Card, Button, Checkbox } from '../components/ui';
import { tasks } from '../data/mockData';
import { cn } from '../utils/cn';

const priorityColors: Record<string, string> = {
  High: 'bg-red-50 text-red-700 border-red-200',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200',
  Low: 'bg-green-50 text-green-700 border-green-200',
};

const priorityDotColors: Record<string, string> = {
  High: 'bg-red-500',
  Medium: 'bg-amber-500',
  Low: 'bg-green-500',
};

const sectionColors: Record<string, string> = {
  Overdue: 'text-red-600',
  Today: 'text-amber-600',
  'This Week': 'text-blue-600',
  Later: 'text-slate-500',
};

const groupedTasks = {
  Overdue: tasks.filter(t => t.status === 'Overdue'),
  Today: tasks.filter(t => t.status === 'Today'),
  'This Week': tasks.filter(t => t.status === 'This Week'),
  Later: tasks.filter(t => t.status === 'Later'),
};

export function Tasks() {
  const [view, setView] = useState<'my' | 'all'>('my');
  const [taskInput, setTaskInput] = useState('');
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set(['19']));

  const toggleComplete = (id: string) => {
    const newCompleted = new Set(completedTasks);
    if (newCompleted.has(id)) {
      newCompleted.delete(id);
    } else {
      newCompleted.add(id);
    }
    setCompletedTasks(newCompleted);
  };

  const totalTasks = Object.values(groupedTasks).flat().length;

  return (
    <div>
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-semibold text-slate-900">Tasks</h1>
            <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
              <button
                onClick={() => setView('my')}
                className={cn('flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md font-medium transition-colors', view === 'my' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900')}
              >
                <User className="w-4 h-4" />
                My Tasks
              </button>
              <button
                onClick={() => setView('all')}
                className={cn('flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md font-medium transition-colors', view === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900')}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                All Tasks
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                className="pl-9 pr-4 py-2 w-64 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white flex items-center gap-1">
              <User className="w-4 h-4" />
              Assignee
              <ChevronDown className="w-4 h-4" />
            </select>
            <select className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white flex items-center gap-1">
              <Flag className="w-4 h-4" />
              Priority
              <ChevronDown className="w-4 h-4" />
            </select>
            <select className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white flex items-center gap-1">
              <Filter className="w-4 h-4" />
              Group: Due Date
              <ChevronDown className="w-4 h-4" />
            </select>
          </div>
        </div>
      </div>

      <div className="p-6">
        <Card className="overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Task</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Lead / Contact</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Due Date</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Priority</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Owner</th>
              </tr>
            </thead>
          </table>

          <div className="divide-y divide-slate-100">
            {Object.entries(groupedTasks).map(([section, sectionTasks]) => {
              const count = sectionTasks.length;
              if (count === 0) return null;
              return (
                <div key={section}>
                  <div className={cn('px-4 py-2 text-xs font-semibold uppercase tracking-wider flex items-center gap-2', section === 'Overdue' ? 'bg-red-50/50' : section === 'Today' ? 'bg-amber-50/50' : section === 'This Week' ? 'bg-blue-50/50' : 'bg-slate-50')}>
                    {section === 'Overdue' && <svg className="w-4 h-4 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>}
                    {section === 'Today' && <CalendarIcon className="w-4 h-4 text-amber-500" />}
                    {section === 'This Week' && <CalendarIcon className="w-4 h-4 text-blue-500" />}
                    {section === 'Later' && <CalendarIcon className="w-4 h-4 text-slate-400" />}
                    <span className={cn(sectionColors[section])}>{section}</span>
                    <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', section === 'Overdue' ? 'bg-red-100 text-red-700' : section === 'Today' ? 'bg-amber-100 text-amber-700' : section === 'This Week' ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-600')}>
                      {count}
                    </span>
                  </div>
                  {sectionTasks.map((task) => {
                    const isCompleted = completedTasks.has(task.id);
                    return (
                      <div key={task.id} className={cn('px-4 py-3 flex items-center gap-4 hover:bg-slate-50', isCompleted ? 'bg-slate-50/50' : '')}>
                        <Checkbox checked={isCompleted} onChange={() => toggleComplete(task.id)} />
                        <span className={cn('flex-1 text-sm', isCompleted ? 'text-slate-400 line-through' : 'text-slate-900 font-medium')}>{task.title}</span>
                        <div className="flex items-center gap-1 text-sm">
                          <span className="text-blue-600">{task.lead}</span>
                          <span className="text-slate-400">·</span>
                          <span className="text-slate-500">{task.contact}</span>
                        </div>
                        <span className={cn('text-sm font-medium w-24 text-right', task.dueDate.includes('ago') || task.dueDate === 'Yesterday' ? 'text-red-600' : task.dueDate === 'Today' || task.dueDate.includes('PM') || task.dueDate === 'EOD' ? 'text-amber-600' : 'text-slate-600')}>
                          {task.dueDate}
                        </span>
                        <span className={cn('inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border', priorityColors[task.priority])}>
                          <span className={cn('w-1.5 h-1.5 rounded-full', priorityDotColors[task.priority])} />
                          {task.priority === 'Medium' ? 'Med' : task.priority}
                        </span>
                        <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium text-slate-600">
                          {task.owner.split('.').map(n => n[0]).join('')}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* Add Task Input */}
          <div className="px-4 py-3 border-t border-slate-200 bg-slate-50 flex items-center gap-3">
            <div className="w-4 h-4 rounded border-2 border-dashed border-slate-300" />
            <input
              type="text"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              placeholder="Task title..."
              className="flex-1 px-3 py-1.5 text-sm bg-transparent border-none focus:outline-none placeholder:text-slate-400"
            />
            <button className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 px-3 py-1.5 rounded-lg hover:bg-slate-200">
              <LinkIcon className="w-4 h-4" />
              Link to lead
            </button>
            <button className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 px-3 py-1.5 rounded-lg hover:bg-slate-200">
              <User className="w-4 h-4" />
              Assignee
            </button>
            <button className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 px-3 py-1.5 rounded-lg hover:bg-slate-200">
              <CalendarIcon className="w-4 h-4" />
              Due date
            </button>
            <button className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 px-3 py-1.5 rounded-lg hover:bg-slate-200">
              <Flag className="w-4 h-4" />
              Priority
            </button>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-1.5" />
              Add task
            </Button>
          </div>
        </Card>

        <div className="mt-4 text-sm text-slate-500 flex items-center gap-1">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
          Showing {totalTasks} of {totalTasks} tasks · Sorted by due date
        </div>
      </div>
    </div>
  );
}

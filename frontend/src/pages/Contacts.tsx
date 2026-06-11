import { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Download, Upload, MoreHorizontal, X, Mail, Megaphone, Tag } from 'lucide-react';
import { Card, Button, Checkbox } from '../components/ui';
import { contacts } from '../data/mockData';
import { cn } from '../utils/cn';

const seniorityColors: Record<string, string> = {
  'C-Suite': 'bg-purple-50 text-purple-700 border-purple-200',
  VP: 'bg-blue-50 text-blue-700 border-blue-200',
  Director: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  IC: 'bg-slate-100 text-slate-600 border-slate-200',
};

const statusColors: Record<string, string> = {
  Active: 'bg-green-50 text-green-700 border-green-200',
  Cold: 'bg-slate-100 text-slate-600 border-slate-200',
  Bounced: 'bg-red-50 text-red-700 border-red-200',
};

export function Contacts() {
  const [selectedContacts, setSelectedContacts] = useState<Set<string>>(new Set(['1']));
  const rowsPerPage = 50;
  const displayedContacts = contacts.slice(0, rowsPerPage);

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedContacts);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedContacts(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedContacts.size === displayedContacts.length) {
      setSelectedContacts(new Set());
    } else {
      setSelectedContacts(new Set(displayedContacts.map(c => c.id)));
    }
  };

  return (
    <div>
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold text-slate-900">Contacts</h1>
            <span className="text-sm text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">3,902</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Upload className="w-4 h-4 mr-1.5" />
              Import
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-1.5" />
              Export
            </Button>
            <Button size="sm">+ Add Contact</Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-500">FILTERS</span>
            <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
              <option>Seniority</option>
            </select>
            <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
              <option>Department</option>
            </select>
            <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
              <option>Status</option>
            </select>
            <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
              <option>Company</option>
            </select>
          </div>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search contacts..."
              className="pl-9 pr-4 py-2 w-64 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="p-6">
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="w-12 px-4 py-3">
                    <Checkbox checked={selectedContacts.size === displayedContacts.length} onChange={toggleSelectAll} />
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Full Name <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Company <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Title <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Seniority <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Department <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Status <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 w-12"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {displayedContacts.map((contact) => (
                  <tr key={contact.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <Checkbox checked={selectedContacts.has(contact.id)} onChange={() => toggleSelect(contact.id)} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium text-slate-600">
                          {contact.fullName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-medium text-slate-900 text-sm">{contact.fullName}</div>
                          <div className="flex items-center gap-1 text-xs text-slate-500">
                            {contact.email}
                            <button className="text-slate-400 hover:text-slate-600">
                              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-900 font-medium">{contact.company}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{contact.title}</td>
                    <td className="px-4 py-3">
                      <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', seniorityColors[contact.seniority] || 'bg-slate-100 text-slate-600')}>
                        {contact.seniority}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">{contact.department}</td>
                    <td className="px-4 py-3">
                      <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', statusColors[contact.status])}>
                        {contact.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="text-slate-400 hover:text-slate-600">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 bg-slate-50">
            <div className="text-sm text-slate-600">Showing 1–50 of 3,902</div>
            <div className="flex items-center gap-1">
              <button className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-sm font-medium">1</button>
              <button className="px-3 py-1.5 rounded-lg hover:bg-slate-200 text-slate-600 text-sm">2</button>
              <button className="px-3 py-1.5 rounded-lg hover:bg-slate-200 text-slate-600 text-sm">3</button>
              <span className="px-2 text-slate-400">...</span>
              <button className="px-3 py-1.5 rounded-lg hover:bg-slate-200 text-slate-600 text-sm">79</button>
              <button className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <select className="px-2 py-1 text-sm border border-slate-300 rounded bg-white">
              <option>50 rows</option>
            </select>
          </div>
        </Card>
      </div>

      {/* Bottom Action Bar */}
      {selectedContacts.size > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-4 z-50">
          <span className="text-sm font-medium">{selectedContacts.size} contact{selectedContacts.size > 1 ? 's' : ''} selected</span>
          <div className="h-6 w-px bg-slate-700" />
          <Button variant="outline" size="sm" className="bg-transparent border-slate-600 text-white hover:bg-slate-800">
            <Mail className="w-4 h-4 mr-1.5" />
            Send Email
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent border-slate-600 text-white hover:bg-slate-800">
            <Megaphone className="w-4 h-4 mr-1.5" />
            Add to Campaign
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent border-slate-600 text-white hover:bg-slate-800">
            <Download className="w-4 h-4 mr-1.5" />
            Export
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent border-slate-600 text-white hover:bg-slate-800">
            <Tag className="w-4 h-4 mr-1.5" />
            Set Status
          </Button>
          <button className="text-slate-400 hover:text-white ml-2" onClick={() => setSelectedContacts(new Set())}>
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}

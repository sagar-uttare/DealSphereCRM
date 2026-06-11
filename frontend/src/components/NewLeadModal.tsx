import { useState } from 'react';
import { X, Upload, FileSpreadsheet, UserPlus } from 'lucide-react';
import { Button, Input, Select } from './ui';
import { cn } from '../utils/cn';
import type { Lead } from '../types';

interface NewLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddLead?: (lead: Lead) => void;
}

export function NewLeadModal({ isOpen, onClose, onAddLead }: NewLeadModalProps) {
  const [activeTab, setActiveTab] = useState<'upload' | 'manual'>('upload');
  
  // Upload state
  const [file, setFile] = useState<File | null>(null);
  const [department, setDepartment] = useState('');
  const [listName, setListName] = useState('');

  // Manual state
  const [manualData, setManualData] = useState({
    company: '',
    contact: '',
    role: '',
    owner: '',
    stage: 'Cold',
    priority: 'Medium',
  });

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Uploading:', { file, department, listName });
    // Handle upload logic here
    onClose();
    // Reset form
    setFile(null);
    setDepartment('');
    setListName('');
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newLead: Lead = {
      id: Date.now().toString(),
      company: manualData.company || 'New Company',
      contact: manualData.contact || 'New Contact',
      contactRole: manualData.role || 'Decision Maker',
      owner: manualData.owner || 'James H.',
      stage: manualData.stage as Lead['stage'],
      priority: manualData.priority as Lead['priority'],
      score: 50,
      status: 'Active',
      lastActivity: '0',
      lastActivityType: 'Email',
      email: `${(manualData.contact || 'contact').toLowerCase().replace(/\s+/g, '.')}@${(manualData.company || 'company').toLowerCase().replace(/\s+/g, '')}.com`,
      phone: '+1 617 555 0100',
      notes: '',
    };

    onAddLead?.(newLead);
    onClose();
    setManualData({
      company: '',
      contact: '',
      role: '',
      owner: '',
      stage: 'Cold',
      priority: 'Medium',
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 className="text-xl font-semibold text-slate-900">Add New Lead</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab('upload')}
            className={cn(
              'flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors',
              activeTab === 'upload' ? 'border-blue-600 text-blue-600 bg-blue-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            )}
          >
            <FileSpreadsheet className="w-4 h-4" />
            Upload Excel
          </button>
          <button
            onClick={() => setActiveTab('manual')}
            className={cn(
              'flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors',
              activeTab === 'manual' ? 'border-blue-600 text-blue-600 bg-blue-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            )}
          >
            <UserPlus className="w-4 h-4" />
            Add Manually
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {activeTab === 'upload' ? (
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Upload Excel File</label>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-50 transition-colors relative">
                  <input
                    type="file"
                    accept=".xlsx, .xls, .csv"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm text-slate-600">
                    {file ? file.name : 'Click to upload or drag and drop'}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">XLSX, XLS, or CSV</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
                <Input
                  type="text"
                  value={department}
                  onChange={setDepartment}
                  placeholder="e.g. Sales, Marketing"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">List Name</label>
                <Input
                  type="text"
                  value={listName}
                  onChange={setListName}
                  placeholder="e.g. Q3 Prospects"
                  className="w-full"
                />
              </div>

              <div className="pt-4">
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5" disabled={!file}>
                  Upload & Process
                </Button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleManualSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                  <Input
                    type="text"
                    value={manualData.company}
                    onChange={(v) => setManualData({...manualData, company: v})}
                    placeholder="e.g. Acme Corp"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Contact Name</label>
                  <Input
                    type="text"
                    value={manualData.contact}
                    onChange={(v) => setManualData({...manualData, contact: v})}
                    placeholder="e.g. John Doe"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Role / Title</label>
                  <Input
                    type="text"
                    value={manualData.role}
                    onChange={(v) => setManualData({...manualData, role: v})}
                    placeholder="e.g. CEO"
                    className="w-full"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Owner</label>
                  <Input
                    type="text"
                    value={manualData.owner}
                    onChange={(v) => setManualData({...manualData, owner: v})}
                    placeholder="e.g. James Harlow"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Stage</label>
                  <Select
                    value={manualData.stage}
                    onChange={(v) => setManualData({...manualData, stage: v})}
                    options={[
                      { value: 'Cold', label: 'Cold' },
                      { value: 'Warm', label: 'Warm' },
                      { value: 'Hot', label: 'Hot' },
                      { value: 'In Discussion', label: 'In Discussion' },
                      { value: 'Won', label: 'Won' },
                      { value: 'Lost', label: 'Lost' },
                    ]}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Priority</label>
                  <Select
                    value={manualData.priority}
                    onChange={(v) => setManualData({...manualData, priority: v})}
                    options={[
                      { value: 'High', label: 'High' },
                      { value: 'Medium', label: 'Medium' },
                      { value: 'Low', label: 'Low' },
                    ]}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="pt-4">
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5">
                  Save Lead
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

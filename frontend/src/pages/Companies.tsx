import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronLeft, ChevronRight, Eye, ExternalLink, Download, Upload, Columns, X, Tag, Trash2 } from 'lucide-react';
import { Card, Button, Checkbox } from '../components/ui';
import { companies } from '../data/mockData';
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

export function Companies() {
  const [selectedCompanies, setSelectedCompanies] = useState<Set<string>>(new Set(['2']));
  const rowsPerPage = 50;
  const displayedCompanies = companies.slice(0, rowsPerPage);

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedCompanies);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedCompanies(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedCompanies.size === displayedCompanies.length) {
      setSelectedCompanies(new Set());
    } else {
      setSelectedCompanies(new Set(displayedCompanies.map(c => c.id)));
    }
  };

  return (
    <div>
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold text-slate-900">Companies</h1>
            <span className="text-sm text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">1,284</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Upload className="w-4 h-4 mr-1.5" />
              Import
            </Button>
            <Button variant="outline" size="sm">
              <Columns className="w-4 h-4 mr-1.5" />
              Columns
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-1.5" />
              Export
              <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
            <Button size="sm">
              + Add Company
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-sm font-medium text-slate-500">FILTERS</span>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Sector</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Sub-sector</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Country</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Bucket</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Source</option>
          </select>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>Employees:</span>
            <input type="text" placeholder="Min" className="w-16 px-2 py-1 text-sm border border-slate-300 rounded" />
            <span>—</span>
            <input type="text" placeholder="Max" className="w-16 px-2 py-1 text-sm border border-slate-300 rounded" />
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>Revenue:</span>
            <input type="text" placeholder="Min" className="w-16 px-2 py-1 text-sm border border-slate-300 rounded" />
            <span>—</span>
            <input type="text" placeholder="Max" className="w-16 px-2 py-1 text-sm border border-slate-300 rounded" />
          </div>
          <button className="text-sm text-blue-600 hover:text-blue-700">Clear all</button>
        </div>

        {/* Applied Filters */}
        <div className="flex items-center gap-2 mt-3">
          <span className="text-sm text-slate-500">Applied:</span>
          <span className="inline-flex items-center gap-1 text-sm bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
            Fintech <X className="w-3 h-3 cursor-pointer" />
          </span>
          <span className="inline-flex items-center gap-1 text-sm bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
            Series B-D <X className="w-3 h-3 cursor-pointer" />
          </span>
          <span className="inline-flex items-center gap-1 text-sm bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
            US <X className="w-3 h-3 cursor-pointer" />
          </span>
          <div className="ml-auto">
            <button className="text-sm text-slate-600 hover:text-slate-800 flex items-center gap-1 px-3 py-1.5 border border-slate-300 rounded-lg">
              <Tag className="w-4 h-4" />
              Saved view
              <ChevronDown className="w-4 h-4" />
            </button>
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
                    <Checkbox checked={selectedCompanies.size === displayedCompanies.length} onChange={toggleSelectAll} />
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Company <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Sector <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Sub-sector</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Country <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center justify-end gap-1">Employees <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center justify-end gap-1">Revenue <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Bucket <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Source</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Created At <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {displayedCompanies.map((company) => (
                  <tr key={company.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <Checkbox checked={selectedCompanies.has(company.id)} onChange={() => toggleSelect(company.id)} />
                    </td>
                    <td className="px-4 py-3">
                      <Link to={`/companies/${company.id}`} className="flex items-center gap-2 hover:text-blue-600">
                        <span className="font-medium text-slate-900">{company.name}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', sectorColors[company.sector] || 'bg-slate-100 text-slate-600')}>
                        {company.sector}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">{company.subSector}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{company.country}</td>
                    <td className="px-4 py-3 text-sm text-slate-900 text-right">{company.employees.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-slate-900 text-right font-medium">{company.revenue}</td>
                    <td className="px-4 py-3">
                      <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', bucketColors[company.bucket])}>
                        {company.bucket}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">{company.source}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{company.createdAt}</td>
                    <td className="px-4 py-3">
                      <button className="text-slate-400 hover:text-slate-600">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 bg-slate-50">
            <div className="flex items-center gap-1">
              <button className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-sm font-medium">1</button>
              <button className="px-3 py-1.5 rounded-lg hover:bg-slate-200 text-slate-600 text-sm">2</button>
              <button className="px-3 py-1.5 rounded-lg hover:bg-slate-200 text-slate-600 text-sm">3</button>
              <span className="px-2 text-slate-400">...</span>
              <button className="px-3 py-1.5 rounded-lg hover:bg-slate-200 text-slate-600 text-sm">26</button>
              <button className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <span>Showing 1–50 of 1,284</span>
              <select className="px-2 py-1 text-sm border border-slate-300 rounded bg-white">
                <option>50 rows</option>
              </select>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Action Bar */}
      {selectedCompanies.size > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-4 z-50">
          <span className="text-sm font-medium">{selectedCompanies.size} company{selectedCompanies.size > 1 ? 'ies' : 'y'} selected</span>
          <div className="h-6 w-px bg-slate-700" />
          <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Download className="w-4 h-4 mr-1.5" />
            Export selected
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent border-slate-600 text-white hover:bg-slate-800">
            <Tag className="w-4 h-4 mr-1.5" />
            Change bucket
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent border-slate-600 text-white hover:bg-slate-800">
            <Trash2 className="w-4 h-4 mr-1.5" />
            Delete
          </Button>
          <button className="text-slate-400 hover:text-white ml-2" onClick={() => setSelectedCompanies(new Set())}>
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}

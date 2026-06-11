import { Link } from 'react-router-dom';
import { Plus, ChevronDown, Megaphone, Mail, Reply, Users } from 'lucide-react';
import { Card, Button } from '../components/ui';
import { campaigns } from '../data/mockData';
import { cn } from '../utils/cn';

const typeColors: Record<string, string> = {
  Cold: 'bg-purple-50 text-purple-700 border-purple-200',
  Nurture: 'bg-green-50 text-green-700 border-green-200',
  'Re-engage': 'bg-amber-50 text-amber-700 border-amber-200',
};

const statusColors: Record<string, string> = {
  Draft: 'bg-slate-100 text-slate-600 border-slate-200', 
  Scheduled: 'bg-blue-50 text-blue-700 border-blue-200',
  Sending: 'bg-amber-50 text-amber-700 border-amber-200',
  Sent: 'bg-green-50 text-green-700 border-green-200',
  Paused: 'bg-red-50 text-red-700 border-red-200',
};

export function Campaigns() {
  const totalCampaigns = campaigns.length;
  const avgOpenRate = (campaigns.reduce((sum, c) => sum + c.openRate, 0) / campaigns.filter(c => c.openRate > 0).length).toFixed(1);
  const avgReplyRate = (campaigns.reduce((sum, c) => sum + c.replyRate, 0) / campaigns.filter(c => c.replyRate > 0).length).toFixed(1);
  const totalContacts = campaigns.reduce((sum, c) => sum + c.contactsSent, 0);

  return (
    <div>
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold text-slate-900">Campaigns</h1>
              <span className="text-sm text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">{totalCampaigns}</span>
            </div>
            <p className="text-sm text-slate-500 mt-0.5">Email outreach campaigns and performance tracking</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1.5" />
            New Campaign
          </Button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-500">FILTERS</span>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Type</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Status</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Owner</option>
          </select>
          <select className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-white">
            <option>Date</option>
          </select>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Campaigns Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Campaign Name <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Type <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Status <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Send Date <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Open Rate <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Reply Rate <ChevronDown className="w-3 h-3" /></div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer">
                    <div className="flex items-center gap-1">Bounce Rate <ChevronDown className="w-3 h-3" /></div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {campaigns.map((campaign) => (
                  <tr key={campaign.id} className="hover:bg-slate-50">
                    <td className="px-4 py-4">
                      <Link to={`/campaigns/${campaign.id}`} className="font-medium text-blue-600 hover:text-blue-700">
                        {campaign.name}
                      </Link>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {campaign.contactsSent > 0 ? `${campaign.contactsSent} contacts sent` : 'Not sent yet'}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', typeColors[campaign.type])}>
                        {campaign.type}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', statusColors[campaign.status])}>
                        {campaign.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-slate-600">{campaign.sendDate || '—'}</td>
                    <td className="px-4 py-4">
                      {campaign.openRate > 0 ? (
                        <div className="flex items-center gap-3">
                          <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${campaign.openRate}%` }} />
                          </div>
                          <span className="text-sm font-medium text-slate-900">{campaign.openRate}%</span>
                        </div>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      {campaign.replyRate > 0 ? (
                        <div className="flex items-center gap-3">
                          <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-400 rounded-full" style={{ width: `${campaign.replyRate * 5}%` }} />
                          </div>
                          <span className="text-sm font-medium text-slate-900">{campaign.replyRate}%</span>
                        </div>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      {campaign.bounceRate > 0 ? (
                        <div className="flex items-center gap-3">
                          <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div className={cn('h-full rounded-full', campaign.bounceRate > 5 ? 'bg-red-500' : 'bg-slate-400')} style={{ width: `${campaign.bounceRate * 10}%` }} />
                          </div>
                          <span className={cn('text-sm font-medium', campaign.bounceRate > 5 ? 'text-red-600' : 'text-slate-900')}>{campaign.bounceRate}%</span>
                        </div>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-4">
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <Megaphone className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-slate-900">{totalCampaigns}</div>
                <div className="text-sm text-slate-500">Total Campaigns</div>
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-slate-900">{avgOpenRate}%</div>
                <div className="text-sm text-slate-500">Avg Open Rate</div>
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <Reply className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-slate-900">{avgReplyRate}%</div>
                <div className="text-sm text-slate-500">Avg Reply Rate</div>
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-slate-900">{totalContacts.toLocaleString()}</div>
                <div className="text-sm text-slate-500">Contacts Reached</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

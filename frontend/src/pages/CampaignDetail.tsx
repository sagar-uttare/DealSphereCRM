import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Copy, Download, Users, Mail, MousePointer, Reply, AlertCircle, Check } from 'lucide-react';
import { Card, Button } from '../components/ui';
import { campaigns, campaignContacts } from '../data/mockData';
import { cn } from '../utils/cn';

const statusColors: Record<string, string> = {
  Draft: 'bg-slate-100 text-slate-600 border-slate-200',
  Scheduled: 'bg-blue-50 text-blue-700 border-blue-200',
  Sending: 'bg-amber-50 text-amber-700 border-amber-200',
  Sent: 'bg-green-50 text-green-700 border-green-200',
  Paused: 'bg-red-50 text-red-700 border-red-200',
};

const typeColors: Record<string, string> = {
  Cold: 'bg-purple-50 text-purple-700 border-purple-200',
  Nurture: 'bg-green-50 text-green-700 border-green-200',
  'Re-engage': 'bg-amber-50 text-amber-700 border-amber-200',
};

export function CampaignDetail() {
  const { id } = useParams();
  const [filter, setFilter] = useState<'all' | 'replied' | 'opened' | 'bounced'>('all');
  const campaign = campaigns.find(c => c.id === id);

  if (!campaign) {
    return <div className="p-6">Campaign not found</div>;
  }

  const filteredContacts = campaignContacts.filter(c => {
    if (filter === 'replied') return c.replied;
    if (filter === 'opened') return c.opened;
    if (filter === 'bounced') return c.bounced;
    return true;
  });

  const sent = campaign.contactsSent;
  const opened = Math.round(sent * campaign.openRate / 100);
  const clicked = Math.round(sent * 0.152);
  const replied = Math.round(sent * campaign.replyRate / 100);
  const bounced = Math.round(sent * campaign.bounceRate / 100);

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200 px-6 py-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Link to="/campaigns" className="hover:text-slate-700">Campaigns</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-slate-900 font-medium">{campaign.name}</span>
        </div>
      </div>

      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold text-slate-900">{campaign.name}</h1>
              <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', typeColors[campaign.type])}>
                {campaign.type}
              </span>
              <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium border', statusColors[campaign.status])}>
                {campaign.status}
              </span>
              <span className="text-sm text-slate-500">{campaign.sendDate}, 2025</span>
              <div className="flex items-center gap-1.5 text-sm text-slate-600">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-xs font-medium text-white">
                  {campaign.owner?.[0]}
                </div>
                {campaign.owner}
              </div>
            </div>
            {campaign.template && (
              <p className="text-sm text-slate-500 mt-1">Template: "{campaign.template}"</p>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Copy className="w-4 h-4 mr-1.5" />
              Duplicate
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-1.5" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Performance Summary & Engagement Rates */}
        <div className="grid grid-cols-2 gap-6">
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Performance Summary</h3>
            <div className="grid grid-cols-5 gap-4">
              <div className="text-center p-3 bg-slate-50 rounded-xl">
                <div className="w-8 h-8 mx-auto mb-2 text-slate-500">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-slate-900">{sent}</div>
                <div className="text-xs text-slate-500 mt-0.5">Sent</div>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-xl">
                <div className="w-8 h-8 mx-auto mb-2 text-slate-500">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-2xl font-bold text-slate-900">{opened}</div>
                <div className="text-xs text-slate-500 mt-0.5">Opened</div>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-xl">
                <div className="w-8 h-8 mx-auto mb-2 text-slate-500">
                  <MousePointer className="w-5 h-5" />
                </div>
                <div className="text-2xl font-bold text-slate-900">{clicked}</div>
                <div className="text-xs text-slate-500 mt-0.5">Clicked</div>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-xl">
                <div className="w-8 h-8 mx-auto mb-2 text-slate-500">
                  <Reply className="w-5 h-5" />
                </div>
                <div className="text-2xl font-bold text-slate-900">{replied}</div>
                <div className="text-xs text-slate-500 mt-0.5">Replied</div>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-xl">
                <div className="w-8 h-8 mx-auto mb-2 text-slate-500">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div className="text-2xl font-bold text-slate-900">{bounced}</div>
                <div className="text-xs text-slate-500 mt-0.5">Bounced</div>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Engagement Rates</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Open Rate</span>
                <div className="flex items-center gap-3 flex-1 mx-4">
                  <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${campaign.openRate}%` }} />
                  </div>
                </div>
                <span className="text-sm font-semibold text-slate-900 w-12 text-right">{campaign.openRate}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Click Rate</span>
                <div className="flex items-center gap-3 flex-1 mx-4">
                  <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: '15.2%' }} />
                  </div>
                </div>
                <span className="text-sm font-semibold text-slate-900 w-12 text-right">15.2%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Reply Rate</span>
                <div className="flex items-center gap-3 flex-1 mx-4">
                  <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${campaign.replyRate * 3}%` }} />
                  </div>
                </div>
                <span className="text-sm font-semibold text-slate-900 w-12 text-right">{campaign.replyRate}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Bounce Rate</span>
                <div className="flex items-center gap-3 flex-1 mx-4">
                  <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-400 rounded-full" style={{ width: `${campaign.bounceRate * 10}%` }} />
                  </div>
                </div>
                <span className="text-sm font-semibold text-slate-900 w-12 text-right">{campaign.bounceRate}%</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Contact Engagement Table */}
        <Card className="overflow-hidden">
          <div className="p-5 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Contact Engagement</h3>
            <div className="flex items-center gap-2">
              {(['all', 'replied', 'opened', 'bounced'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    'px-3 py-1.5 text-sm rounded-lg font-medium transition-colors',
                    filter === f ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  )}
                >
                  {f === 'all' ? 'All contacts' : f === 'replied' ? 'Replied only' : f === 'opened' ? 'Opened only' : 'Bounced'}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Company</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Email Status</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Opened</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Clicked</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Replied</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Bounced</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider"></th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Responded At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredContacts.map((contact, i) => (
                  <tr key={i} className={cn('hover:bg-slate-50', contact.emailStatus === 'Bounced' ? 'bg-red-50/50' : '')}>
                    <td className="px-4 py-3 text-sm font-medium text-slate-900">{contact.contact}</td>
                    <td className="px-4 py-3 text-sm text-blue-600">{contact.company}</td>
                    <td className="px-4 py-3">
                      <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-medium', contact.emailStatus === 'Delivered' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700')}>
                        {contact.emailStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {contact.opened ? <Check className="w-4 h-4 text-green-600 mx-auto" /> : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {contact.clicked ? <Check className="w-4 h-4 text-green-600 mx-auto" /> : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {contact.replied ? <Check className="w-4 h-4 text-green-600 mx-auto" /> : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {contact.bounced ? <Check className="w-4 h-4 text-green-600 mx-auto" /> : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="px-4 py-3">
                      {(contact.replied && contact.emailStatus !== 'Bounced') && (
                        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          Convert to Lead
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">{contact.respondedAt || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

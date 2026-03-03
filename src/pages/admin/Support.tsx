import { useState } from 'react';
import { 
  Search, 
  Calendar,
  Send
} from 'lucide-react';
import { supportTickets } from '@/data/admin';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const priorityBadges = {
  low: 'bg-gray-100 text-gray-700',
  medium: 'bg-blue-100 text-blue-700',
  high: 'bg-red-100 text-red-700',
};

const statusBadges = {
  open: 'bg-amber-100 text-amber-700',
  in_progress: 'bg-blue-100 text-blue-700',
  resolved: 'bg-green-100 text-green-700',
};

export function Support() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState<typeof supportTickets[0] | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [replyText, setReplyText] = useState('');

  const filteredTickets = supportTickets.filter(ticket => {
    const matchesSearch = ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ticket.userName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Support Tickets</h1>
          <p className="text-muted-foreground mt-1">Manage customer queries and issues</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Open Tickets</p>
          <h3 className="text-2xl font-bold mt-1 text-amber-600">
            {supportTickets.filter(t => t.status === 'open').length}
          </h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">In Progress</p>
          <h3 className="text-2xl font-bold mt-1 text-blue-600">
            {supportTickets.filter(t => t.status === 'in_progress').length}
          </h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Resolved Today</p>
          <h3 className="text-2xl font-bold mt-1 text-green-600">12</h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Avg Response Time</p>
          <h3 className="text-2xl font-bold mt-1">2.5h</h3>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search tickets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-border rounded-xl bg-white dark:bg-card"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-3 border border-border rounded-xl bg-white dark:bg-card"
        >
          <option value="all">All Status</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      {/* Tickets Table */}
      <div className="bg-white dark:bg-card rounded-2xl card-shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left px-6 py-4 font-medium">Ticket ID</th>
              <th className="text-left px-6 py-4 font-medium">Customer</th>
              <th className="text-left px-6 py-4 font-medium">Subject</th>
              <th className="text-left px-6 py-4 font-medium">Priority</th>
              <th className="text-left px-6 py-4 font-medium">Status</th>
              <th className="text-left px-6 py-4 font-medium">Created</th>
              <th className="text-right px-6 py-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTickets.map((ticket) => (
              <tr key={ticket.id} className="border-t border-border hover:bg-muted/30">
                <td className="px-6 py-4">
                  <p className="font-medium">{ticket.id}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[var(--coral)] rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">{ticket.userName[0]}</span>
                    </div>
                    <span>{ticket.userName}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="font-medium">{ticket.subject}</p>
                  <p className="text-sm text-muted-foreground line-clamp-1">{ticket.message}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${priorityBadges[ticket.priority as keyof typeof priorityBadges]}`}>
                    {ticket.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusBadges[ticket.status as keyof typeof statusBadges]}`}>
                    {ticket.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-muted-foreground">
                    {new Date(ticket.createdAt).toLocaleDateString()}
                  </p>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => { setSelectedTicket(ticket); setIsViewDialogOpen(true); }}
                    className="px-4 py-2 bg-[var(--coral)] text-white rounded-lg text-sm font-medium hover:bg-[var(--coral)]/90 transition-colors"
                  >
                    Reply
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View/Reply Ticket Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Support Ticket</DialogTitle>
          </DialogHeader>
          {selectedTicket && (
            <div className="space-y-4">
              {/* Ticket Header */}
              <div className="flex items-start justify-between p-4 bg-muted rounded-xl">
                <div>
                  <p className="text-sm text-muted-foreground">Ticket ID</p>
                  <p className="font-bold">{selectedTicket.id}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${priorityBadges[selectedTicket.priority as keyof typeof priorityBadges]}`}>
                    {selectedTicket.priority}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusBadges[selectedTicket.status as keyof typeof statusBadges]}`}>
                    {selectedTicket.status.replace('_', ' ')}
                  </span>
                </div>
              </div>

              {/* Customer Info */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[var(--coral)] rounded-full flex items-center justify-center">
                  <span className="text-white">{selectedTicket.userName[0]}</span>
                </div>
                <div>
                  <p className="font-medium">{selectedTicket.userName}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(selectedTicket.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Subject & Message */}
              <div>
                <h4 className="font-semibold mb-2">{selectedTicket.subject}</h4>
                <div className="p-4 bg-muted rounded-xl">
                  <p>{selectedTicket.message}</p>
                </div>
              </div>

              {/* Reply Box */}
              <div className="border-t border-border pt-4">
                <label className="block text-sm font-medium mb-2">Your Reply</label>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type your response..."
                  rows={4}
                  className="w-full px-4 py-3 border border-border rounded-xl"
                />
                <div className="flex justify-between items-center mt-3">
                  <select className="px-3 py-2 border border-border rounded-lg text-sm">
                    <option value="">Update Status</option>
                    <option value="in_progress">Mark In Progress</option>
                    <option value="resolved">Mark Resolved</option>
                  </select>
                  <button 
                    onClick={() => setIsViewDialogOpen(false)}
                    className="btn-primary"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Reply
                  </button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

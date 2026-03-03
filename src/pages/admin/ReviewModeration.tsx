import { useState } from 'react';
import { 
  Search, 
  CheckCircle, 
  XCircle, 
  Flag,
  Star,
  Eye,
  Trash2
} from 'lucide-react';
import { pendingReviews } from '@/data/admin';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const statusBadges = {
  pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  approved: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  flagged: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export function ReviewModeration() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedReview, setSelectedReview] = useState<typeof pendingReviews[0] | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  const filteredReviews = pendingReviews.filter(review => {
    const matchesSearch = review.bookTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         review.userName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || review.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Review Moderation</h1>
          <p className="text-muted-foreground mt-1">Approve, reject, or flag customer reviews</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Pending Reviews</p>
          <h3 className="text-2xl font-bold mt-1 text-amber-600">45</h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Approved Today</p>
          <h3 className="text-2xl font-bold mt-1 text-green-600">28</h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Rejected</p>
          <h3 className="text-2xl font-bold mt-1 text-red-600">5</h3>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
          <p className="text-muted-foreground text-sm">Flagged</p>
          <h3 className="text-2xl font-bold mt-1 text-red-600">3</h3>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search reviews..."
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
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="flagged">Flagged</option>
        </select>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <div key={review.id} className="bg-white dark:bg-card rounded-2xl p-6 card-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[var(--coral)] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-medium">{review.userName[0]}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium">{review.userName}</p>
                    <span className="text-muted-foreground">•</span>
                    <p className="text-sm text-muted-foreground">{new Date(review.date).toLocaleDateString()}</p>
                  </div>
                  <p className="text-sm text-[var(--coral)] mb-2">{review.bookTitle}</p>
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`}
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground">{review.comment}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusBadges[review.status as keyof typeof statusBadges]}`}>
                {review.status}
              </span>
            </div>
            
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
              <button 
                onClick={() => { setSelectedReview(review); setIsViewDialogOpen(true); }}
                className="px-4 py-2 bg-muted rounded-lg text-sm font-medium hover:bg-muted/80 transition-colors"
              >
                <Eye className="w-4 h-4 inline mr-1" />
                View
              </button>
              {review.status === 'pending' && (
                <>
                  <button className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors">
                    <CheckCircle className="w-4 h-4 inline mr-1" />
                    Approve
                  </button>
                  <button className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors">
                    <XCircle className="w-4 h-4 inline mr-1" />
                    Reject
                  </button>
                </>
              )}
              <button className="px-4 py-2 bg-amber-100 text-amber-700 rounded-lg text-sm font-medium hover:bg-amber-200 transition-colors">
                <Flag className="w-4 h-4 inline mr-1" />
                Flag
              </button>
              <button className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors ml-auto">
                <Trash2 className="w-4 h-4 inline mr-1" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View Review Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Review Details</DialogTitle>
          </DialogHeader>
          {selectedReview && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[var(--coral)] rounded-full flex items-center justify-center">
                  <span className="text-white font-medium">{selectedReview.userName[0]}</span>
                </div>
                <div>
                  <p className="font-medium">{selectedReview.userName}</p>
                  <p className="text-sm text-muted-foreground">{new Date(selectedReview.date).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="p-4 bg-muted rounded-xl">
                <p className="text-sm text-muted-foreground mb-1">Book</p>
                <p className="font-medium">{selectedReview.bookTitle}</p>
              </div>
              
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star 
                    key={i}
                    className={`w-5 h-5 ${i < selectedReview.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`}
                  />
                ))}
              </div>
              
              <div className="p-4 bg-muted rounded-xl">
                <p className="text-sm text-muted-foreground mb-1">Review</p>
                <p>{selectedReview.comment}</p>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button className="flex-1 btn-primary">
                  <CheckCircle className="w-4 h-4 inline mr-1" />
                  Approve
                </button>
                <button className="flex-1 btn-outline">
                  <XCircle className="w-4 h-4 inline mr-1" />
                  Reject
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

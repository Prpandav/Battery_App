import { useEffect, useState } from 'react';
import { adminStatsService } from '../../services/adminService';
import type { DashboardStats } from '../../types';
import { Card } from '../../components/ui/Card';
import { PageSpinner } from '../../components/ui/Spinner';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { Package, MessageSquare, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    adminStatsService
      .getStats()
      .then(setStats)
      .catch((err) => setError(err.message || 'Failed to load stats'))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <AdminLayout><PageSpinner /></AdminLayout>;
  if (error) return <AdminLayout><ErrorMessage message={error} /></AdminLayout>;
  if (!stats) return null;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">Here's what's happening today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Products"
            value={stats.products.total}
            icon={Package}
            color="bg-blue-50 text-blue-600"
          />
          <StatCard
            title="Out of Stock"
            value={stats.products.outOfStock}
            icon={AlertTriangle}
            color="bg-red-50 text-red-600"
          />
          <StatCard
            title="Total Inquiries"
            value={stats.inquiries.total}
            icon={MessageSquare}
            color="bg-purple-50 text-purple-600"
          />
          <StatCard
            title="New Inquiries"
            value={stats.inquiries.new}
            icon={Clock}
            color="bg-amber-50 text-amber-600"
          />
        </div>

        {/* Detailed Breakdowns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Inquiry Status</h2>
            <div className="space-y-4">
              <BreakdownRow label="New" value={stats.inquiries.new} total={stats.inquiries.total} color="bg-amber-500" />
              <BreakdownRow label="In Progress" value={stats.inquiries.inProgress} total={stats.inquiries.total} color="bg-blue-500" />
              <BreakdownRow label="Resolved" value={stats.inquiries.resolved} total={stats.inquiries.total} color="bg-green-500" />
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Products by Category</h2>
            <div className="space-y-4">
              {Object.entries(stats.products.byCategory).map(([category, count]) => (
                <div key={category} className="flex justify-between items-center border-b border-gray-100 pb-2 last:border-0">
                  <span className="text-gray-600 capitalize">{category}</span>
                  <span className="font-semibold text-gray-900">{count}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}

function StatCard({ title, value, icon: Icon, color }: any) {
  return (
    <Card className="p-6 flex items-center shadow-sm hover:shadow-md transition-shadow">
      <div className={`p-4 rounded-full ${color} mr-4`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </Card>
  );
}

function BreakdownRow({ label, value, total, color }: any) {
  const percentage = total === 0 ? 0 : Math.round((value / total) * 100);
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{label}</span>
        <span className="font-medium text-gray-900">{value} ({percentage}%)</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}

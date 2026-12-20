import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Layers,
  MessageSquare,
  Package,
  Plus,
  RefreshCw,
  TrendingUp,
  User,
} from 'lucide-react';
import { adminStatsService } from '../../services/adminService';
import type { DashboardStats } from '../../types';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { PageSpinner } from '../../components/ui/Spinner';
import { CANONICAL_CATEGORIES, COMPANY_INFO, ROUTES } from '../../constants';

const CATEGORY_COLORS: Record<string, { dot: string; bar: string }> = {
  ebike: { dot: 'bg-[#006d34]', bar: 'from-[#006d34] to-[#00d26a]' },
  sprayer: { dot: 'bg-lime-500', bar: 'from-lime-500 to-lime-400' },
  solar: { dot: 'bg-amber-500', bar: 'from-amber-500 to-amber-400' },
  inverter: { dot: 'bg-sky-500', bar: 'from-sky-500 to-sky-400' },
  custom: { dot: 'bg-violet-500', bar: 'from-violet-500 to-violet-400' },
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const loadStats = useCallback(async (isManualRefresh = false) => {
    if (isManualRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setError('');
    try {
      const data = await adminStatsService.getStats();
      setStats(data);
      if (data.timeline && data.timeline.length > 0) {
        setSelectedDate((prev) =>
          prev && data.timeline?.some((d) => d.date === prev)
            ? prev
            : data.timeline[data.timeline.length - 1].date,
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard stats');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadStats(false);
  }, [loadStats]);

  const timeline = stats?.timeline ?? [];
  const maxInquiryCount = Math.max(...timeline.map((t) => t.count), 5);
  const activeDay = timeline.find((d) => d.date === selectedDate) ?? timeline[timeline.length - 1];

  const totalInquiries = stats?.inquiries.total ?? 0;
  const contactCount = stats?.inquiries.byType['contact'] || 0;
  const partnerCount = stats?.inquiries.byType['partner'] || 0;
  const customCount = stats?.inquiries.byType['custom-build'] || 0;

  const contactPercent = totalInquiries === 0 ? 0 : Math.round((contactCount / totalInquiries) * 100);
  const partnerPercent = totalInquiries === 0 ? 0 : Math.round((partnerCount / totalInquiries) * 100);
  const customPercent = totalInquiries === 0 ? 0 : Math.round((customCount / totalInquiries) * 100);

  const resolvedPercent =
    totalInquiries === 0 || !stats
      ? 0
      : Math.round((stats.inquiries.resolved / totalInquiries) * 100);

  const inStockRatio =
    !stats || stats.products.total === 0
      ? 100
      : Math.round(((stats.products.total - stats.products.outOfStock) / stats.products.total) * 100);

  return (
    <AdminLayout>
      <div className="space-y-6 animate-fade-slide-up">
        {/* ── Header + Quick Actions ───────────────────────────────────────── */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#006d34] mb-1">
              {COMPANY_INFO.shortName} • Admin Overview
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#151e16] tracking-tight">
              Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-[#6c7b6c] mt-0.5">
              Live products, stock alerts, and customer inquiry stats.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => loadStats(true)}
              disabled={isLoading || isRefreshing}
              className="min-h-[42px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#dce5d9] text-xs sm:text-sm font-semibold text-[#151e16] hover:border-[#006d34] hover:text-[#006d34] active:scale-[0.98] transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>

            <Link
              to={ROUTES.ADMIN_PRODUCT_NEW}
              className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#006d34] text-white text-xs sm:text-sm font-semibold hover:bg-[#005a2b] active:scale-[0.98] transition-all shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Add Product
            </Link>
          </div>
        </header>

        {/* Error State */}
        {error && (
          <div className="space-y-2.5">
            <ErrorMessage message={error} />
            <button
              type="button"
              onClick={() => loadStats(false)}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#dce5d9] text-xs font-semibold text-[#006d34] hover:border-[#006d34] transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Try Again
            </button>
          </div>
        )}

        {isLoading && !stats ? (
          <div className="py-16 flex justify-center items-center">
            <PageSpinner message="Loading dashboard..." />
          </div>
        ) : stats ? (
          <>
            {/* ── 2x2 Mobile / 4-Col Desktop KPI Cards ───────────────────────── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <StatCard
                title="Total Products"
                value={stats.products.total}
                icon={Package}
                iconBg="bg-[#e7f1e4] text-[#006d34]"
                subtext="In live catalog"
                to={ROUTES.ADMIN_PRODUCTS}
              />
              <StatCard
                title="Out of Stock"
                value={stats.products.outOfStock}
                icon={AlertTriangle}
                iconBg={
                  stats.products.outOfStock > 0
                    ? 'bg-[#ffdad6]/70 text-[#ba1a1a]'
                    : 'bg-[#f3fcef] text-[#6c7b6c]'
                }
                subtext={stats.products.outOfStock > 0 ? 'Needs restock' : 'All stocked'}
                highlight={stats.products.outOfStock > 0}
                to={ROUTES.ADMIN_PRODUCTS}
              />
              <StatCard
                title="Total Leads"
                value={stats.inquiries.total}
                icon={MessageSquare}
                iconBg="bg-sky-50 text-sky-700"
                subtext="All inquiries"
                to={ROUTES.ADMIN_INQUIRIES}
              />
              <StatCard
                title="New Leads"
                value={stats.inquiries.new}
                icon={Clock}
                iconBg={
                  stats.inquiries.new > 0
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-[#f3fcef] text-[#6c7b6c]'
                }
                subtext={stats.inquiries.new > 0 ? 'Needs reply' : 'All caught up'}
                to={ROUTES.ADMIN_INQUIRIES}
              />
            </div>

            {/* ── Analytics Row: 7-Day Activity + Lead Sources ───────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              {/* Interactive Tappable 7-Day Bar Chart */}
              <Card className="lg:col-span-2 p-4 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-[#006d34]" />
                      <h2 className="text-base sm:text-lg font-bold text-[#151e16]">
                        7-Day Inquiry Activity
                      </h2>
                    </div>

                    {activeDay && (
                      <div className="px-2.5 py-1 rounded-full bg-[#e7f1e4] border border-[#bbcbba] text-[11px] font-mono font-semibold text-[#006d34]">
                        {activeDay.label.split(',')[0]}: {activeDay.count}{' '}
                        {activeDay.count === 1 ? 'lead' : 'leads'}
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-[#6c7b6c] mb-4">
                    Tap any bar to inspect that day&apos;s inquiries.
                  </p>

                  {/* Bar Chart Track */}
                  <div className="h-48 sm:h-52 flex items-end justify-between gap-2 sm:gap-3 pt-4 border-b border-[#eef5ec] pb-2 relative">
                    <div className="absolute inset-x-0 top-4 bottom-7 flex flex-col justify-between pointer-events-none">
                      <div className="border-t border-dashed border-[#dce5d9] w-full" />
                      <div className="border-t border-dashed border-[#dce5d9] w-full" />
                      <div className="border-t border-dashed border-[#dce5d9] w-full" />
                      <div className="border-t border-[#dce5d9] w-full" />
                    </div>

                    {timeline.map((day) => {
                      const rawPercent = (day.count / maxInquiryCount) * 100;
                      const barHeight = day.count > 0 ? Math.max(rawPercent, 14) : 0;
                      const isSelected = activeDay?.date === day.date;

                      return (
                        <button
                          key={day.date}
                          type="button"
                          onClick={() => setSelectedDate(day.date)}
                          aria-label={`${day.label}: ${day.count} inquiries`}
                          className="flex-1 h-full flex flex-col items-center justify-end relative z-10 group focus:outline-none"
                        >
                          <div className="w-full flex-1 flex items-end justify-center pb-1">
                            {day.count > 0 ? (
                              <div
                                style={{ height: `${barHeight}%` }}
                                className={`w-full max-w-[38px] rounded-t-md transition-all duration-300 flex items-start justify-center pt-1 shadow-sm ${
                                  isSelected
                                    ? 'bg-gradient-to-t from-[#005a2b] to-[#00d26a] ring-2 ring-[#00d26a]/40'
                                    : 'bg-gradient-to-t from-[#006d34] via-[#009247] to-[#2fe378] opacity-85 group-hover:opacity-100'
                                }`}
                              >
                                <span className="text-[10px] font-mono font-bold text-white select-none">
                                  {day.count}
                                </span>
                              </div>
                            ) : (
                              <div
                                className={`w-full max-w-[38px] h-1.5 rounded-full transition-colors ${
                                  isSelected ? 'bg-[#006d34]/50' : 'bg-[#dce5d9]'
                                }`}
                              />
                            )}
                          </div>

                          <span
                            className={`text-[10px] sm:text-[11px] font-mono mt-1 text-center truncate w-full transition-colors ${
                              isSelected
                                ? 'font-bold text-[#006d34]'
                                : 'text-[#6c7b6c] group-hover:text-[#151e16]'
                            }`}
                          >
                            {day.label.split(',')[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeDay && (
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#6c7b6c] mt-3">
                    <span>Selected: {activeDay.date}</span>
                    <span className="text-[#006d34] font-semibold">
                      {activeDay.count} {activeDay.count === 1 ? 'inquiry' : 'inquiries'}
                    </span>
                  </div>
                )}
              </Card>

              {/* Leads by Form Type */}
              <Card className="p-4 sm:p-6 flex flex-col justify-between">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#151e16] mb-4">
                    Leads by Form Type
                  </h2>

                  <div className="h-3.5 w-full bg-[#e7f1e4] rounded-full overflow-hidden flex mb-5">
                    <div
                      className="bg-[#006d34] h-full transition-all duration-500"
                      style={{ width: `${contactPercent}%` }}
                      title={`Contact: ${contactPercent}%`}
                    />
                    <div
                      className="bg-sky-500 h-full transition-all duration-500"
                      style={{ width: `${partnerPercent}%` }}
                      title={`Partner: ${partnerPercent}%`}
                    />
                    <div
                      className="bg-violet-500 h-full transition-all duration-500"
                      style={{ width: `${customPercent}%` }}
                      title={`Custom Build: ${customPercent}%`}
                    />
                  </div>

                  <div className="space-y-3">
                    <SourceRow
                      label="Contact Forms"
                      count={contactCount}
                      percent={contactPercent}
                      color="bg-[#006d34]"
                    />
                    <SourceRow
                      label="Partner / Dealer"
                      count={partnerCount}
                      percent={partnerPercent}
                      color="bg-sky-500"
                    />
                    <SourceRow
                      label="Custom Build"
                      count={customCount}
                      percent={customPercent}
                      color="bg-violet-500"
                    />
                  </div>
                </div>

                <div className="border-t border-[#eef5ec] mt-5 pt-3 text-center">
                  <p className="text-xs text-[#6c7b6c]">
                    Total submitted online:{' '}
                    <span className="font-mono font-bold text-[#151e16]">{totalInquiries}</span>
                  </p>
                </div>
              </Card>
            </div>

            {/* ── Bottom Row: Catalog Categories + Resolution + Recent Leads ──── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              {/* Canonical Catalog Distribution */}
              <Card className="p-4 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <Layers className="w-5 h-5 text-[#006d34]" />
                      <h2 className="text-base sm:text-lg font-bold text-[#151e16]">
                        Catalog by Category
                      </h2>
                    </div>
                    <span className="text-xs font-mono text-[#6c7b6c]">
                      {stats.products.total} {stats.products.total === 1 ? 'pack' : 'packs'}
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    {CANONICAL_CATEGORIES.map((cat) => {
                      const count = stats.products.byCategory[cat.value] || 0;
                      const percent =
                        stats.products.total === 0
                          ? 0
                          : Math.round((count / stats.products.total) * 100);
                      const palette = CATEGORY_COLORS[cat.value] ?? {
                        dot: 'bg-[#006d34]',
                        bar: 'from-[#006d34] to-[#00d26a]',
                      };
                      return (
                        <div key={cat.value}>
                          <div className="flex items-center justify-between text-xs mb-1.5">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className={`w-2.5 h-2.5 rounded-full ${palette.dot} shrink-0`} />
                              <span className="text-[#3c4a3d] font-medium truncate">
                                {cat.label}
                              </span>
                            </div>
                            <span className="font-mono font-bold text-[#151e16] shrink-0">
                              {count}{' '}
                              <span className="text-[#6c7b6c] font-normal text-[10px]">
                                ({percent}%)
                              </span>
                            </span>
                          </div>
                          <div className="w-full bg-[#e7f1e4] rounded-full h-2 overflow-hidden">
                            <div
                              className={`h-full rounded-full bg-gradient-to-r ${palette.bar} transition-all duration-500`}
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <Link
                  to={ROUTES.ADMIN_PRODUCTS}
                  className="mt-5 min-h-[40px] w-full inline-flex items-center justify-center gap-1.5 py-2 border border-[#dce5d9] text-xs font-semibold text-[#151e16] rounded-lg hover:bg-[#f3fcef] hover:border-[#006d34] active:scale-[0.98] transition-all"
                >
                  Manage All Products
                  <ArrowRight className="w-3.5 h-3.5 text-[#006d34]" />
                </Link>
              </Card>

              {/* Resolution Progress */}
              <Card className="p-4 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#006d34]" />
                      <h2 className="text-base sm:text-lg font-bold text-[#151e16]">
                        Resolution Progress
                      </h2>
                    </div>
                    <span className="text-[11px] font-mono text-[#006d34] font-bold bg-[#e7f1e4] border border-[#bbcbba] px-2 py-0.5 rounded-full">
                      {resolvedPercent}% done
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    <BreakdownRow
                      label="New (Pending)"
                      value={stats.inquiries.new}
                      total={totalInquiries}
                      color="bg-amber-500"
                    />
                    <BreakdownRow
                      label="In Progress"
                      value={stats.inquiries.inProgress}
                      total={totalInquiries}
                      color="bg-sky-500"
                    />
                    <BreakdownRow
                      label="Resolved"
                      value={stats.inquiries.resolved}
                      total={totalInquiries}
                      color="bg-[#006d34]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-[#eef5ec]">
                    <div className="p-3 bg-[#f3fcef] border border-[#dce5d9] rounded-xl">
                      <p className="text-[10px] font-mono uppercase text-[#6c7b6c]">Open Backlog</p>
                      <p className="text-lg font-bold text-[#151e16] mt-0.5">
                        {stats.inquiries.new + stats.inquiries.inProgress}
                      </p>
                    </div>
                    <div className="p-3 bg-[#f3fcef] border border-[#dce5d9] rounded-xl">
                      <p className="text-[10px] font-mono uppercase text-[#6c7b6c]">In-Stock Rate</p>
                      <p className="text-lg font-bold text-[#006d34] mt-0.5">{inStockRatio}%</p>
                    </div>
                  </div>
                </div>

                <Link
                  to={ROUTES.ADMIN_INQUIRIES}
                  className="mt-5 min-h-[40px] w-full inline-flex items-center justify-center gap-1.5 py-2 border border-[#dce5d9] text-xs font-semibold text-[#151e16] rounded-lg hover:bg-[#f3fcef] hover:border-[#006d34] active:scale-[0.98] transition-all"
                >
                  Open Inquiries
                  <ArrowRight className="w-3.5 h-3.5 text-[#006d34]" />
                </Link>
              </Card>

              {/* Recent Leads Feed */}
              <Card className="p-4 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-[#006d34]" />
                      <h2 className="text-base sm:text-lg font-bold text-[#151e16]">Recent Leads</h2>
                    </div>
                    <Link
                      to={ROUTES.ADMIN_INQUIRIES}
                      className="text-xs font-semibold text-[#006d34] hover:underline inline-flex items-center gap-1"
                    >
                      View all
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  <div className="divide-y divide-[#eef5ec]">
                    {!stats.recentInquiries || stats.recentInquiries.length === 0 ? (
                      <p className="text-[#6c7b6c] text-sm py-6 text-center">
                        No recent inquiries yet.
                      </p>
                    ) : (
                      stats.recentInquiries.slice(0, 4).map((inq) => (
                        <Link
                          key={inq._id}
                          to={ROUTES.ADMIN_INQUIRIES}
                          className="py-3 flex items-center justify-between gap-3 group hover:bg-[#f9fdf7] -mx-2 px-2 rounded-lg transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-8 h-8 rounded-full bg-[#e7f1e4] flex items-center justify-center text-[#006d34] shrink-0">
                              <User className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-[#151e16] text-xs truncate group-hover:text-[#006d34] transition-colors">
                                {inq.name}
                              </p>
                              <p className="text-[11px] text-[#6c7b6c] truncate">{inq.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <Badge variant="outline" className="uppercase text-[9px] px-1.5 py-0">
                              {inq.type.replace('-', ' ')}
                            </Badge>
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                inq.status === 'new'
                                  ? 'bg-amber-500'
                                  : inq.status === 'in-progress'
                                    ? 'bg-sky-500'
                                    : 'bg-[#006d34]'
                              }`}
                              title={`Status: ${inq.status}`}
                            />
                          </div>
                        </Link>
                      ))
                    )}
                  </div>
                </div>

                <Link
                  to={ROUTES.ADMIN_INQUIRIES}
                  className="mt-4 pt-3 border-t border-[#eef5ec] text-center text-[11px] font-mono text-[#6c7b6c] hover:text-[#006d34] transition-colors"
                >
                  Tap any lead to reply or update status →
                </Link>
              </Card>
            </div>
          </>
        ) : null}
      </div>
    </AdminLayout>
  );
}

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  iconBg: string;
  subtext: string;
  to: string;
  highlight?: boolean;
}

function StatCard({ title, value, icon: Icon, iconBg, subtext, to, highlight }: StatCardProps) {
  return (
    <Link to={to} className="group block">
      <Card
        className={`p-3.5 sm:p-5 flex items-center gap-3 sm:gap-4 h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
          highlight ? 'border-[#ba1a1a]/30' : 'border-[#dce5d9] hover:border-[#006d34]'
        }`}
      >
        <div className={`p-2.5 sm:p-3 rounded-xl shrink-0 ${iconBg}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] sm:text-xs font-medium text-[#6c7b6c] truncate">{title}</p>
          <p className="text-xl sm:text-2xl font-bold text-[#151e16] leading-tight mt-0.5">
            {value}
          </p>
          <p className="text-[10px] font-mono text-[#6c7b6c] truncate mt-0.5">{subtext}</p>
        </div>
      </Card>
    </Link>
  );
}

interface SourceRowProps {
  label: string;
  count: number;
  percent: number;
  color: string;
}

function SourceRow({ label, count, percent, color }: SourceRowProps) {
  return (
    <div className="flex items-center justify-between text-xs py-1.5 border-b border-[#eef5ec] last:border-0">
      <div className="flex items-center gap-2 min-w-0">
        <span className={`w-2.5 h-2.5 rounded-full ${color} shrink-0`} />
        <span className="text-[#3c4a3d] font-medium truncate">{label}</span>
      </div>
      <div className="text-right font-mono shrink-0">
        <span className="font-bold text-[#151e16]">{count}</span>
        <span className="text-[#6c7b6c] ml-1.5">({percent}%)</span>
      </div>
    </div>
  );
}

interface BreakdownRowProps {
  label: string;
  value: number;
  total: number;
  color: string;
}

function BreakdownRow({ label, value, total, color }: BreakdownRowProps) {
  const percentage = total === 0 ? 0 : Math.round((value / total) * 100);
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-[#3c4a3d] font-medium">{label}</span>
        <span className="font-mono font-bold text-[#151e16]">
          {value}{' '}
          <span className="text-[#6c7b6c] font-normal text-[10px]">({percentage}%)</span>
        </span>
      </div>
      <div className="w-full bg-[#e7f1e4] rounded-full h-2 overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

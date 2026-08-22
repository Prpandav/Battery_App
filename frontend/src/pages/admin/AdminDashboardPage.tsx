import { useEffect, useState } from 'react';
import { adminStatsService } from '../../services/adminService';
import type { DashboardStats } from '../../types';
import { Card } from '../../components/ui/Card';
import { PageSpinner } from '../../components/ui/Spinner';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { Package, MessageSquare, AlertTriangle, Clock, Calendar, TrendingUp, ArrowRight, User, Layers, CheckCircle2 } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Link } from 'react-router-dom';
import { Badge } from '../../components/ui/Badge';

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

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1.5 text-sm">Lithium battery business overview and inquiry stats.</p>
        </div>

        {error && <ErrorMessage message={error} />}

        {isLoading || !stats ? (
          <div className="py-20 flex justify-center items-center">
            <PageSpinner />
          </div>
        ) : (
          <>
            {(() => {
              const maxInquiryCount = Math.max(...(stats.timeline || []).map((t) => t.count), 5);
              const totalInquiries = stats.inquiries.total;
              const contactCount = stats.inquiries.byType['contact'] || 0;
              const partnerCount = stats.inquiries.byType['partner'] || 0;
              const customCount = stats.inquiries.byType['custom-build'] || 0;

              const contactPercent = totalInquiries === 0 ? 0 : Math.round((contactCount / totalInquiries) * 100);
              const partnerPercent = totalInquiries === 0 ? 0 : Math.round((partnerCount / totalInquiries) * 100);
              const customPercent = totalInquiries === 0 ? 0 : Math.round((customCount / totalInquiries) * 100);

              return (
                <>
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    <StatCard
                      title="Total Products"
                      value={stats.products.total}
                      icon={Package}
                      color="bg-emerald-50 text-emerald-600"
                      subtext="Available in catalog"
                    />
                    <StatCard
                      title="Out of Stock"
                      value={stats.products.outOfStock}
                      icon={AlertTriangle}
                      color={stats.products.outOfStock > 0 ? "bg-rose-50 text-rose-600 animate-pulse" : "bg-gray-50 text-gray-400"}
                      subtext="Requires restock"
                    />
                    <StatCard
                      title="Total Inquiries"
                      value={stats.inquiries.total}
                      icon={MessageSquare}
                      color="bg-sky-50 text-sky-600"
                      subtext="Lifetime client leads"
                    />
                    <StatCard
                      title="New Inquiries"
                      value={stats.inquiries.new}
                      icon={Clock}
                      color={stats.inquiries.new > 0 ? "bg-amber-50 text-amber-600 font-semibold" : "bg-gray-50 text-gray-400"}
                      subtext="Unread messages"
                    />
                  </div>

                  {/* Analytics Charts Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* 7-Day Timeline Bar Chart */}
                    <Card className="lg:col-span-2 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-[#006d34]" />
                            <h2 className="text-lg font-bold text-gray-900">7-Day Inquiry Activity</h2>
                          </div>
                          <span className="text-xs text-gray-500 font-medium">Last 7 days timeline</span>
                        </div>
                        
                        {/* Bar Chart Container */}
                        <div className="h-52 flex items-end justify-between gap-3 pt-6 border-b border-gray-100 pb-3 relative">
                          {/* Grid background lines */}
                          <div className="absolute inset-x-0 top-6 bottom-8 flex flex-col justify-between pointer-events-none text-[10px] text-gray-300 font-mono">
                            <div className="border-t border-dashed border-gray-200/70 w-full"></div>
                            <div className="border-t border-dashed border-gray-200/70 w-full"></div>
                            <div className="border-t border-dashed border-gray-200/70 w-full"></div>
                            <div className="border-t border-gray-200 w-full"></div>
                          </div>

                          {stats.timeline && stats.timeline.map((day) => {
                            const rawPercent = (day.count / maxInquiryCount) * 100;
                            // Ensure non-zero values have at least 14% height for visibility
                            const barHeight = day.count > 0 ? Math.max(rawPercent, 14) : 0;

                            return (
                              <div key={day.date} className="flex-1 h-full flex flex-col items-center justify-end group relative z-10">
                                {/* Floating Tooltip */}
                                <div className="absolute -top-3 scale-0 group-hover:scale-100 transition-all duration-200 bg-gray-900 text-white text-[11px] font-medium py-1 px-2.5 rounded-lg shadow-lg pointer-events-none whitespace-nowrap z-30">
                                  <span className="font-bold text-[#00d26a]">{day.count}</span> {day.count === 1 ? 'inquiry' : 'inquiries'}
                                  <span className="text-gray-400 text-[10px] ml-1">({day.date})</span>
                                </div>

                                {/* Bar Column Track Area */}
                                <div className="w-full flex-1 flex items-end justify-center pb-1">
                                  {day.count > 0 ? (
                                    <div
                                      style={{ height: `${barHeight}%` }}
                                      className="w-full max-w-[36px] bg-gradient-to-t from-[#006d34] via-[#009247] to-[#00d26a] group-hover:from-[#005227] group-hover:to-[#00f079] rounded-t-md transition-all duration-500 relative cursor-pointer shadow-sm flex items-start justify-center pt-1"
                                    >
                                      <span className="text-[10px] font-bold text-white drop-shadow-sm select-none">
                                        {day.count}
                                      </span>
                                    </div>
                                  ) : (
                                    <div className="w-full max-w-[36px] h-1.5 bg-gray-200/80 rounded-full group-hover:bg-gray-300 transition-colors" />
                                  )}
                                </div>

                                {/* X-axis Date Label */}
                                <span className="text-[11px] text-gray-500 group-hover:text-gray-900 font-medium mt-1 text-center truncate w-full transition-colors">
                                  {day.label.split(',')[0]}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      <div className="flex justify-between items-center text-xs text-gray-400 mt-4">
                        <span>Timeline timezone: Local</span>
                        <span className="font-semibold text-[#006d34]">Activity Graph</span>
                      </div>
                    </Card>

                    {/* Source Breakdown Pie-style Percentage gauge */}
                    <Card className="p-6">
                      <h2 className="text-lg font-bold text-gray-900 mb-5">Leads by Form Type</h2>
                      
                      <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden flex mb-6">
                        <div 
                          className="bg-emerald-500 h-full transition-all duration-500" 
                          style={{ width: `${contactPercent}%` }} 
                          title={`Contact Forms: ${contactPercent}%`}
                        ></div>
                        <div 
                          className="bg-sky-500 h-full transition-all duration-500" 
                          style={{ width: `${partnerPercent}%` }} 
                          title={`Partner Forms: ${partnerPercent}%`}
                        ></div>
                        <div 
                          className="bg-violet-500 h-full transition-all duration-500" 
                          style={{ width: `${customPercent}%` }} 
                          title={`Custom Build Forms: ${customPercent}%`}
                        ></div>
                      </div>

                      <div className="space-y-4">
                        <SourceRow 
                          label="Direct Inquiries (Pricing)" 
                          count={contactCount} 
                          percent={contactPercent} 
                          color="bg-emerald-500" 
                        />
                        <SourceRow 
                          label="Partner Proposals" 
                          count={partnerCount} 
                          percent={partnerPercent} 
                          color="bg-sky-500" 
                        />
                        <SourceRow 
                          label="Custom Battery Packs" 
                          count={customCount} 
                          percent={customPercent} 
                          color="bg-violet-500" 
                        />
                      </div>

                      <div className="border-t border-gray-100 mt-6 pt-4 text-center">
                        <p className="text-xs text-gray-500">
                          Total leads submitted online: <span className="font-semibold text-gray-900">{totalInquiries}</span>
                        </p>
                      </div>
                    </Card>
                  </div>

                  {/* Recent Inquiries & Operations Breakdown Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Catalog Distribution by Category */}
                    <Card className="p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <div className="flex items-center gap-2">
                            <Layers className="w-5 h-5 text-[#006d34]" />
                            <h2 className="text-lg font-bold text-gray-900">Catalog by Category</h2>
                          </div>
                          <span className="text-xs text-gray-500 font-medium">
                            {stats.products.total} {stats.products.total === 1 ? 'model' : 'models'}
                          </span>
                        </div>

                        {/* Category Progress Bars */}
                        <div className="space-y-4">
                          {[
                            { key: 'ebike', label: 'E-Bike Packs', color: 'bg-emerald-500', barColor: 'from-emerald-400 to-emerald-600' },
                            { key: 'sprayer', label: 'Agricultural Sprayer', color: 'bg-lime-500', barColor: 'from-lime-400 to-lime-600' },
                            { key: 'solar', label: 'Solar Storage', color: 'bg-amber-500', barColor: 'from-amber-400 to-amber-600' },
                            { key: 'inverter', label: 'Inverter Systems', color: 'bg-sky-500', barColor: 'from-sky-400 to-sky-600' },
                            { key: 'custom', label: 'Custom Builds', color: 'bg-purple-500', barColor: 'from-purple-400 to-purple-600' },
                          ].map((cat) => {
                            const count = stats.products.byCategory[cat.key] || 0;
                            const percent = stats.products.total === 0 ? 0 : Math.round((count / stats.products.total) * 100);
                            return (
                              <div key={cat.key} className="group">
                                <div className="flex items-center justify-between text-xs mb-1.5">
                                  <div className="flex items-center gap-2">
                                    <span className={`w-2.5 h-2.5 rounded-full ${cat.color} shrink-0`}></span>
                                    <span className="text-gray-700 font-medium group-hover:text-gray-950 transition-colors">
                                      {cat.label}
                                    </span>
                                  </div>
                                  <span className="font-bold text-gray-900">
                                    {count} <span className="text-gray-400 font-normal text-[10px]">({percent}%)</span>
                                  </span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                                  <div
                                    className={`h-full rounded-full bg-gradient-to-r ${cat.barColor} transition-all duration-500`}
                                    style={{ width: `${percent}%` }}
                                  ></div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="border-t border-gray-100 mt-6 pt-4 text-center">
                        <Link to="/admin/products">
                          <button className="w-full py-2 border border-gray-200 text-xs font-semibold text-gray-700 rounded-lg hover:bg-gray-50 active:scale-[0.98] transition-all flex items-center justify-center gap-1">
                            Manage All Products <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </Link>
                      </div>
                    </Card>

                    {/* Status Breakdown & Resolution Progress card */}
                    <Card className="p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            <h2 className="text-lg font-bold text-gray-900">Resolution Progress</h2>
                          </div>
                          <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                            {totalInquiries === 0 ? 0 : Math.round((stats.inquiries.resolved / totalInquiries) * 100)}% resolved
                          </span>
                        </div>

                        <div className="space-y-4">
                          <BreakdownRow label="New Leads (Pending)" value={stats.inquiries.new} total={totalInquiries} color="bg-amber-500" />
                          <BreakdownRow label="In Negotiation" value={stats.inquiries.inProgress} total={totalInquiries} color="bg-blue-500" />
                          <BreakdownRow label="Closed / Resolved" value={stats.inquiries.resolved} total={totalInquiries} color="bg-emerald-500" />
                        </div>

                        {/* Operational KPI summary pills */}
                        <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-gray-100">
                          <div className="p-3 bg-gray-50 rounded-xl">
                            <p className="text-[10px] text-gray-500 font-medium">Active Backlog</p>
                            <p className="text-base font-bold text-gray-900 mt-0.5">
                              {stats.inquiries.new + stats.inquiries.inProgress}
                            </p>
                            <span className="text-[9px] text-amber-600 font-medium">Awaiting action</span>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-xl">
                            <p className="text-[10px] text-gray-500 font-medium">In-Stock Ratio</p>
                            <p className="text-base font-bold text-emerald-700 mt-0.5">
                              {stats.products.total === 0 ? '100%' : `${Math.round(((stats.products.total - stats.products.outOfStock) / stats.products.total) * 100)}%`}
                            </p>
                            <span className="text-[9px] text-emerald-600 font-medium">Ready to ship</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6">
                        <Link to="/admin/inquiries">
                          <button className="w-full py-2 border border-gray-200 text-xs font-semibold text-gray-700 rounded-lg hover:bg-gray-50 active:scale-[0.98] transition-all flex items-center justify-center gap-1">
                            Manage Leads Database <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </Link>
                      </div>
                    </Card>

                    {/* Recent Inquiries Feed */}
                    <Card className="p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-5">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-gray-600" />
                            <h2 className="text-lg font-bold text-gray-900">Recent Leads</h2>
                          </div>
                          <Link 
                            to="/admin/inquiries" 
                            className="text-xs font-semibold text-[#006d34] hover:underline flex items-center gap-1"
                          >
                            View all <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>

                        <div className="divide-y divide-gray-100">
                          {(!stats.recentInquiries || stats.recentInquiries.length === 0) ? (
                            <p className="text-gray-500 text-sm py-4">No recent inquiries found.</p>
                          ) : (
                            stats.recentInquiries.slice(0, 4).map((inq) => (
                              <div key={inq._id} className="py-3 flex items-center justify-between gap-3 group">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className="w-8 h-8 rounded-full bg-[#f3fcef] flex items-center justify-center text-[#006d34] shrink-0">
                                    <User className="w-3.5 h-3.5" />
                                  </div>
                                  <div className="truncate">
                                    <p className="font-semibold text-gray-900 text-xs truncate group-hover:text-[#006d34] transition-colors">
                                      {inq.name}
                                    </p>
                                    <p className="text-[11px] text-gray-400 truncate">{inq.email}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <Badge variant="outline" className="uppercase text-[9px] px-1.5 py-0 tracking-wide font-semibold">
                                    {inq.type.replace('-', ' ')}
                                  </Badge>
                                  <span className={`w-2 h-2 rounded-full shrink-0 ${
                                    inq.status === 'new' ? 'bg-amber-500' :
                                    inq.status === 'in-progress' ? 'bg-blue-500' : 'bg-emerald-500'
                                  }`} title={`Status: ${inq.status}`}></span>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                      <div className="border-t border-gray-100 mt-4 pt-3 text-center">
                        <span className="text-[11px] text-gray-400">Live MongoDB inquiry stream</span>
                      </div>
                    </Card>
                  </div>
                </>
              );
            })()}
          </>
        )}
      </div>
    </AdminLayout>
  );
}

function StatCard({ title, value, icon: Icon, color, subtext }: any) {
  return (
    <Card className="p-5 flex items-center shadow-sm hover:shadow-md transition-shadow bg-white border border-gray-100">
      <div className={`p-3.5 rounded-2xl ${color} mr-4`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-xs font-medium text-gray-400">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-0.5">{value}</p>
        <p className="text-[10px] text-gray-400 font-medium mt-0.5">{subtext}</p>
      </div>
    </Card>
  );
}

function SourceRow({ label, count, percent, color }: any) {
  return (
    <div className="flex items-center justify-between text-xs py-1 border-b border-gray-50 last:border-0 pb-2">
      <div className="flex items-center gap-2">
        <span className={`w-3 h-3 rounded-full ${color} shrink-0`}></span>
        <span className="text-gray-600 font-medium">{label}</span>
      </div>
      <div className="text-right">
        <span className="font-bold text-gray-950">{count}</span>
        <span className="text-gray-400 ml-1.5 font-medium">({percent}%)</span>
      </div>
    </div>
  );
}

function BreakdownRow({ label, value, total, color }: any) {
  const percentage = total === 0 ? 0 : Math.round((value / total) * 100);
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-gray-500 font-medium">{label}</span>
        <span className="font-bold text-gray-900">{value} <span className="text-gray-400 font-normal text-[10px]">({percentage}%)</span></span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-1.5">
        <div className={`h-1.5 rounded-full ${color}`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}

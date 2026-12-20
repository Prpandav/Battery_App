import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  Inbox,
  Loader2,
  Mail,
  Phone,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { adminInquiryService } from '../../services/adminService';
import type { Inquiry, InquiryStatus } from '../../types';
import { COMPANY_INFO } from '../../constants';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Badge } from '../../components/ui/Badge';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { PageSpinner } from '../../components/ui/Spinner';
import { WhatsAppIcon } from '../../components/ui/WhatsAppIcon';

const TYPE_OPTIONS = [
  { value: '', label: 'All Types' },
  { value: 'contact', label: 'Contact' },
  { value: 'partner', label: 'Partner' },
  { value: 'custom-build', label: 'Custom Build' },
] as const;

const STATUS_OPTIONS: { value: InquiryStatus | ''; label: string }[] = [
  { value: '', label: 'All Statuses' },
  { value: 'new', label: 'New' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'resolved', label: 'Resolved' },
];

const STATUS_STYLES: Record<InquiryStatus, { border: string; select: string }> = {
  new: {
    border: 'border-l-amber-500',
    select: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  'in-progress': {
    border: 'border-l-sky-500',
    select: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  resolved: {
    border: 'border-l-[#006d34]',
    select: 'bg-[#e7f1e4] text-[#006d34] border-[#bbcbba]',
  },
};

function buildCustomerWhatsAppUrl(phone: string, name: string, type: string): string | null {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) return null;
  const intlDigits = digits.length === 10 ? `91${digits}` : digits;
  const topicLabel = type.replace(/-/g, ' ');
  const msg = `Hello ${name}, thank you for contacting ${COMPANY_INFO.name} regarding your ${topicLabel} inquiry. How can we help you?`;
  return `https://wa.me/${intlDigits}?text=${encodeURIComponent(msg)}`;
}

function formatFieldLabel(key: string): string {
  return key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase()).trim();
}

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [toast, setToast] = useState('');
  const [statusFilter, setStatusFilter] = useState<InquiryStatus | ''>('');
  const [typeFilter, setTypeFilter] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const requestSeqRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const fetchInquiries = useCallback(async () => {
    const seq = ++requestSeqRef.current;
    setIsLoading(true);
    setError('');
    try {
      const res = await adminInquiryService.getAll({
        status: statusFilter || undefined,
        type: typeFilter || undefined,
      });
      if (seq === requestSeqRef.current) {
        setInquiries(res.data);
      }
    } catch (err) {
      if (seq === requestSeqRef.current) {
        setInquiries([]);
        setError(err instanceof Error ? err.message : 'Failed to load inquiries');
      }
    } finally {
      if (seq === requestSeqRef.current) {
        setIsLoading(false);
      }
    }
  }, [statusFilter, typeFilter]);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  const filteredInquiries = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    if (!q) return inquiries;
    return inquiries.filter((inq) => {
      if (
        inq.name.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        (inq.phone && inq.phone.toLowerCase().includes(q)) ||
        inq.type.toLowerCase().includes(q)
      ) {
        return true;
      }
      return Object.values(inq.data ?? {}).some((val) =>
        String(val ?? '').toLowerCase().includes(q),
      );
    });
  }, [inquiries, searchInput]);

  const statusCounts = useMemo(
    () => ({
      new: inquiries.filter((i) => i.status === 'new').length,
      inProgress: inquiries.filter((i) => i.status === 'in-progress').length,
      resolved: inquiries.filter((i) => i.status === 'resolved').length,
    }),
    [inquiries],
  );

  const handleStatusChange = async (inquiry: Inquiry, newStatus: InquiryStatus) => {
    if (updatingId || inquiry.status === newStatus) return;
    setUpdatingId(inquiry._id);
    setActionError('');
    try {
      const updated = await adminInquiryService.updateStatus(inquiry._id, newStatus);
      setInquiries((prev) =>
        prev.map((item) =>
          item._id === inquiry._id ? { ...item, status: updated.status } : item,
        ),
      );
      showToast(`Updated ${inquiry.name} to ${updated.status.replace('-', ' ')}.`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to update lead status');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleCopy = async (key: string, value: string) => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const handleExportCSV = async () => {
    setIsExporting(true);
    setActionError('');
    try {
      const blob = await adminInquiryService.exportCSV({
        status: statusFilter || undefined,
        type: typeFilter || undefined,
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute(
        'download',
        `inquiries-export-${new Date().toISOString().split('T')[0]}.csv`,
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      showToast('Leads CSV exported.');
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to export CSV');
    } finally {
      setIsExporting(false);
    }
  };

  const handleClearFilters = () => {
    setTypeFilter('');
    setStatusFilter('');
    setSearchInput('');
  };

  const hasFilters = Boolean(typeFilter || statusFilter || searchInput.trim());

  return (
    <AdminLayout>
      <div className="space-y-5 sm:space-y-6 animate-fade-slide-up">
        {/* ── Header ───────────────────────────────────────────────────────── */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#006d34] mb-1">
              {COMPANY_INFO.shortName} • Lead Management
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#151e16] tracking-tight">
              Inquiries
            </h1>
            <p className="text-xs sm:text-sm text-[#6c7b6c] mt-0.5">
              Reply to contact, partner, and custom build requests in one tap.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={fetchInquiries}
              disabled={isLoading}
              className="min-h-[42px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#dce5d9] text-xs sm:text-sm font-semibold text-[#151e16] hover:border-[#006d34] hover:text-[#006d34] active:scale-[0.98] transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>

            <button
              type="button"
              onClick={handleExportCSV}
              disabled={isExporting || inquiries.length === 0}
              className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#006d34] text-white text-xs sm:text-sm font-semibold hover:bg-[#005a2b] active:scale-[0.98] transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isExporting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              {isExporting ? 'Exporting...' : 'Export CSV'}
            </button>
          </div>
        </header>

        {/* ── Search + Chip Filters + Summary Counts ───────────────────────── */}
        <section className="bg-white rounded-2xl border border-[#dce5d9] p-3.5 sm:p-4 shadow-sm space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#6c7b6c] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                aria-label="Search inquiries"
                placeholder="Search name, email, phone, or notes..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full rounded-xl border border-[#dce5d9] bg-[#f9fdf7] pl-9 pr-10 py-2.5 sm:py-2 text-base sm:text-sm text-[#151e16] placeholder:text-[#6c7b6c] focus:outline-none focus:bg-white focus:border-[#006d34] focus:ring-2 focus:ring-[#006d34]/15 transition-all"
              />
              {searchInput && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchInput('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-[#6c7b6c] hover:text-[#151e16] hover:bg-[#e7f1e4]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono shrink-0">
              <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 font-semibold">
                {statusCounts.new} New
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-sky-50 border border-sky-200 text-sky-800 font-semibold">
                {statusCounts.inProgress} Active
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#e7f1e4] border border-[#bbcbba] text-[#006d34] font-semibold">
                {statusCounts.resolved} Done
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2.5 border-t border-[#eef5ec]">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 overflow-hidden">
              {/* Type Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-0.5">
                {TYPE_OPTIONS.map((opt) => {
                  const active = typeFilter === opt.value;
                  return (
                    <button
                      key={opt.value || 'all-types'}
                      type="button"
                      onClick={() => setTypeFilter(opt.value)}
                      className={`px-3 py-1.5 min-h-[34px] rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 transition-all active:scale-95 ${
                        active
                          ? 'bg-[#151e16] text-white border-[#151e16]'
                          : 'bg-[#f9fdf7] text-[#3c4a3d] border-[#dce5d9] hover:border-[#006d34]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <span className="hidden sm:inline text-[#dce5d9]">|</span>

              {/* Status Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-0.5">
                {STATUS_OPTIONS.map((opt) => {
                  const active = statusFilter === opt.value;
                  return (
                    <button
                      key={opt.value || 'all-statuses'}
                      type="button"
                      onClick={() => setStatusFilter(opt.value)}
                      className={`px-3 py-1.5 min-h-[34px] rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 transition-all active:scale-95 ${
                        active
                          ? 'bg-[#006d34] text-white border-[#006d34]'
                          : 'bg-[#f9fdf7] text-[#3c4a3d] border-[#dce5d9] hover:border-[#006d34]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="self-start sm:self-auto min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold text-[#006d34] hover:bg-[#e7f1e4] transition-colors shrink-0"
              >
                Clear Filters
              </button>
            )}
          </div>
        </section>

        {/* Inline Toast & Errors */}
        {toast && (
          <div className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#e6f7ec] border border-[#006d34]/30 text-xs sm:text-sm font-semibold text-[#006d34] animate-fade-slide-up">
            <span className="flex items-center gap-2 min-w-0">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="truncate">{toast}</span>
            </span>
            <button
              type="button"
              onClick={() => setToast('')}
              aria-label="Dismiss notification"
              className="p-1 rounded-full hover:bg-[#006d34]/10 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {actionError && <ErrorMessage message={actionError} />}

        {error && (
          <div className="space-y-2.5">
            <ErrorMessage message={error} />
            <button
              type="button"
              onClick={fetchInquiries}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#dce5d9] text-xs font-semibold text-[#006d34] hover:border-[#006d34] transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Try Again
            </button>
          </div>
        )}

        {/* List / Empty / Loading */}
        {isLoading ? (
          <PageSpinner message="Loading inquiries..." />
        ) : !error && filteredInquiries.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#dce5d9] py-12 px-6 text-center shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#f3fcef] border border-[#dce5d9] flex items-center justify-center mx-auto mb-3 text-[#006d34]">
              <Inbox className="w-6 h-6" />
            </div>
            <p className="font-bold text-[#151e16] text-base">No matching inquiries</p>
            <p className="text-sm text-[#6c7b6c] mt-1">
              {hasFilters
                ? 'Try clearing your search or changing type/status filters.'
                : 'New customer, dealer, and custom pack requests will appear here.'}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-4 min-h-[40px] px-4 py-2 rounded-lg bg-[#006d34] text-white text-xs sm:text-sm font-semibold hover:bg-[#005a2b]"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          !error && (
            <div className="space-y-3.5 sm:space-y-4">
              {filteredInquiries.map((inquiry) => {
                const style = STATUS_STYLES[inquiry.status] ?? STATUS_STYLES.new;
                const waUrl = inquiry.phone
                  ? buildCustomerWhatsAppUrl(inquiry.phone, inquiry.name, inquiry.type)
                  : null;
                const isUpdating = updatingId === inquiry._id;
                const dataEntries = Object.entries(inquiry.data ?? {}).filter(
                  ([, val]) => val !== undefined && val !== null && String(val).trim() !== '',
                );

                return (
                  <article
                    key={inquiry._id}
                    className={`bg-white rounded-2xl border border-[#dce5d9] border-l-4 ${style.border} p-4 sm:p-5 shadow-sm space-y-4`}
                  >
                    {/* Top Row: Lead Title + Status Select */}
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="outline" className="uppercase text-[10px] font-mono font-bold tracking-wider">
                            {inquiry.type.replace(/-/g, ' ')}
                          </Badge>
                          <h2 className="font-bold text-base sm:text-lg text-[#151e16] leading-snug">
                            {inquiry.name}
                          </h2>
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#6c7b6c] sm:ml-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(inquiry.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                        </div>

                        {/* Contact Metadata (Wrapped cleanly for narrow phones!) */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#3c4a3d]">
                          <a
                            href={`mailto:${inquiry.email}`}
                            className="inline-flex items-center gap-1.5 hover:text-[#006d34] break-all"
                          >
                            <Mail className="w-3.5 h-3.5 text-[#006d34] shrink-0" />
                            {inquiry.email}
                          </a>
                          {inquiry.phone && (
                            <a
                              href={`tel:${inquiry.phone.replace(/\s+/g, '')}`}
                              className="inline-flex items-center gap-1.5 font-medium hover:text-[#006d34]"
                            >
                              <Phone className="w-3.5 h-3.5 text-[#006d34] shrink-0" />
                              {inquiry.phone}
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Status Selector with Visible Chevron */}
                      <div className="w-full md:w-44 shrink-0">
                        <label
                          htmlFor={`status-${inquiry._id}`}
                          className="block text-[10px] font-mono uppercase tracking-wider text-[#6c7b6c] mb-1"
                        >
                          Lead Status
                        </label>
                        <div className="relative">
                          <select
                            id={`status-${inquiry._id}`}
                            disabled={isUpdating}
                            value={inquiry.status}
                            onChange={(e) =>
                              handleStatusChange(inquiry, e.target.value as InquiryStatus)
                            }
                            className={`w-full min-h-[42px] rounded-xl border text-base sm:text-sm font-semibold pl-3 pr-9 py-2 outline-none appearance-none cursor-pointer transition-colors disabled:opacity-60 ${style.select}`}
                          >
                            <option value="new">New</option>
                            <option value="in-progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                          </select>
                          <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2">
                            {isUpdating ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Structured Inquiry Details */}
                    {dataEntries.length > 0 && (
                      <div className="rounded-xl bg-[#f9fdf7] border border-[#eef5ec] p-3.5 sm:p-4 space-y-2">
                        {dataEntries.map(([key, value]) => (
                          <div
                            key={key}
                            className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-4 text-xs sm:text-sm"
                          >
                            <span className="font-mono text-[11px] sm:text-xs font-semibold text-[#006d34] sm:min-w-[155px] shrink-0">
                              {formatFieldLabel(key)}
                            </span>
                            <span className="text-[#151e16] leading-relaxed whitespace-pre-wrap break-words flex-1">
                              {String(value)}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 1-Tap Quick Reply / Copy Action Row */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {waUrl && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1fb359] active:scale-95 transition-all"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5" />
                          WhatsApp Reply
                        </a>
                      )}

                      {inquiry.phone && (
                        <a
                          href={`tel:${inquiry.phone.replace(/\s+/g, '')}`}
                          className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#dce5d9] bg-white text-[#151e16] text-xs font-semibold hover:border-[#006d34] hover:text-[#006d34] transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#006d34]" />
                          Call
                        </a>
                      )}

                      {inquiry.phone && (
                        <button
                          type="button"
                          onClick={() => handleCopy(`${inquiry._id}-phone`, inquiry.phone!)}
                          className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#dce5d9] bg-[#f9fdf7] text-[#3c4a3d] text-xs font-semibold hover:border-[#006d34] transition-colors"
                        >
                          {copiedKey === `${inquiry._id}-phone` ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#006d34]" />
                              Copied Phone
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copy Phone
                            </>
                          )}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleCopy(`${inquiry._id}-email`, inquiry.email)}
                        className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#dce5d9] bg-[#f9fdf7] text-[#3c4a3d] text-xs font-semibold hover:border-[#006d34] transition-colors"
                      >
                        {copiedKey === `${inquiry._id}-email` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#006d34]" />
                            Copied Email
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy Email
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )
        )}
      </div>
    </AdminLayout>
  );
}

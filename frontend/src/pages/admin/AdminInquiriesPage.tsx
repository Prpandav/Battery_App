import { useEffect, useState } from 'react';
import { adminInquiryService } from '../../services/adminService';
import type { Inquiry, InquiryStatus } from '../../types';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { Badge } from '../../components/ui/Badge';
import { PageSpinner } from '../../components/ui/Spinner';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { Card } from '../../components/ui/Card';
import { Filter, Calendar, Download } from 'lucide-react';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState<InquiryStatus | ''>('');
  const [typeFilter, setTypeFilter] = useState<string>('');
  const [isExporting, setIsExporting] = useState(false);

  const fetchInquiries = () => {
    setIsLoading(true);
    adminInquiryService
      .getAll({ status: statusFilter || undefined, type: typeFilter || undefined })
      .then((res) => setInquiries(res.data))
      .catch((err) => setError(err.message || 'Failed to fetch inquiries'))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchInquiries();
  }, [statusFilter, typeFilter]);

  const handleStatusChange = async (id: string, newStatus: InquiryStatus) => {
    try {
      const updated = await adminInquiryService.updateStatus(id, newStatus);
      setInquiries((prev) =>
        prev.map((inq) => (inq._id === id ? { ...inq, status: updated.status } : inq))
      );
    } catch (err: any) {
      alert(err.message || 'Failed to update status');
    }
  };

  const handleExportCSV = async () => {
    try {
      setIsExporting(true);
      const blob = await adminInquiryService.exportCSV({
        status: statusFilter || undefined,
        type: typeFilter || undefined,
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `inquiries-export-${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      alert(err.message || 'Failed to export CSV');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <AdminLayout>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inquiries</h1>
          <p className="text-gray-500 mt-1">Manage customer contacts and custom build requests</p>
        </div>
        <button
          onClick={handleExportCSV}
          disabled={isExporting || inquiries.length === 0}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-[#6c7b6c] text-[#151e16] bg-white hover:bg-[#f3fcef] active:scale-[0.98] font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#006d34] disabled:opacity-50 disabled:cursor-not-allowed text-sm shadow-sm"
        >
          <Download size={16} />
          {isExporting ? 'Exporting...' : 'Export Leads (CSV)'}
        </button>
      </div>

      <Card className="p-4 mb-6 flex flex-wrap gap-4 items-center bg-white">
        <div className="flex items-center text-gray-500 mr-2">
          <Filter size={18} className="mr-2" />
          <span className="font-medium text-sm">Filters:</span>
        </div>
        
        <select
          className="border border-gray-300 rounded-md text-sm px-3 py-2 focus:ring-primary focus:border-primary outline-none"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="contact">Contact</option>
          <option value="partner">Partner</option>
          <option value="custom-build">Custom Build</option>
        </select>

        <select
          className="border border-gray-300 rounded-md text-sm px-3 py-2 focus:ring-primary focus:border-primary outline-none"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as InquiryStatus | '')}
        >
          <option value="">All Statuses</option>
          <option value="new">New</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </Card>

      {error && <ErrorMessage message={error} className="mb-4" />}

      {isLoading ? (
        <PageSpinner />
      ) : (
        <div className="space-y-4">
          {inquiries.length === 0 ? (
            <Card className="p-8 text-center text-gray-500">
              No inquiries found matching your filters.
            </Card>
          ) : (
            inquiries.map((inquiry) => (
              <Card key={inquiry._id} className="p-0 overflow-hidden border-l-4" style={{
                borderLeftColor: inquiry.status === 'new' ? '#f59e0b' : inquiry.status === 'in-progress' ? '#3b82f6' : '#10b981'
              }}>
                <div className="p-5 md:flex justify-between items-start">
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge variant="outline" className="uppercase text-xs font-bold tracking-wider">
                        {inquiry.type.replace('-', ' ')}
                      </Badge>
                      <h3 className="font-bold text-lg text-gray-900">{inquiry.name}</h3>
                      <div className="text-gray-500 text-sm flex items-center ml-auto md:ml-0">
                        <Calendar size={14} className="mr-1" />
                        {new Date(inquiry.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-600 flex gap-4">
                      <a href={`mailto:${inquiry.email}`} className="hover:text-primary transition-colors">{inquiry.email}</a>
                      {inquiry.phone && <span>• {inquiry.phone}</span>}
                    </div>

                    <div className="bg-gray-50 p-4 rounded-md mt-2 text-sm text-gray-700 whitespace-pre-wrap">
                      {/* Render data fields dynamically based on inquiry type */}
                      {Object.entries(inquiry.data).map(([key, value]) => (
                        <div key={key} className="mb-2 last:mb-0 flex flex-col sm:flex-row gap-1 sm:gap-4">
                          <span className="font-semibold capitalize text-gray-900 min-w-[150px]">
                            {key.replace(/([A-Z])/g, ' $1').trim()}:
                          </span>
                          <span className="flex-1">{String(value)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 md:mt-0 md:ml-6 flex flex-col items-start md:items-end gap-3 min-w-[140px]">
                    <div className="w-full">
                      <label className="block text-xs text-gray-500 mb-1">Status</label>
                      <select
                        className={`w-full border rounded-md text-sm font-medium px-3 py-2 outline-none appearance-none cursor-pointer
                          ${inquiry.status === 'new' ? 'bg-amber-50 text-amber-700 border-amber-200' : 
                            inquiry.status === 'in-progress' ? 'bg-blue-50 text-blue-700 border-blue-200' : 
                            'bg-green-50 text-green-700 border-green-200'}`}
                        value={inquiry.status}
                        onChange={(e) => handleStatusChange(inquiry._id, e.target.value as InquiryStatus)}
                      >
                        <option value="new">New</option>
                        <option value="in-progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      )}
    </AdminLayout>
  );
}

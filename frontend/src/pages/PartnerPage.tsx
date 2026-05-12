import { useState } from 'react';
import { Send, Handshake } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Textarea, Select } from '../components/ui/Input';
import { partnerService } from '../services';
import { VOLUME_OPTIONS } from '../constants';
import type { PartnerFormData } from '../types';

const INITIAL_FORM: PartnerFormData = {
  companyName: '',
  contactName: '',
  email: '',
  phone: '',
  annualVolume: VOLUME_OPTIONS[0].value,
  productInterest: '',
  message: '',
};

const BENEFITS = [
  'Exclusive wholesale pricing',
  'Priority order fulfilment',
  'Dedicated technical account manager',
  'Early access to new product lines',
  'Co-marketing opportunities',
  'Volume-based rebate programme',
];

export default function PartnerPage() {
  const [form, setForm] = useState<PartnerFormData>(INITIAL_FORM);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await partnerService.submit(form);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-14">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-2">
          Wholesale & Distribution
        </p>
        <h1 className="text-3xl font-bold text-[#151e16]">Partner With Us</h1>
        <p className="text-[#6c7b6c] mt-3 max-w-lg mx-auto">
          Join our growing network of technical partners and distributors. Access bulk pricing,
          schematics, and direct engineering support.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Benefits */}
        <div className="lg:col-span-2">
          <div className="bg-[#006d34] rounded-2xl p-6 text-white mb-4">
            <Handshake className="w-8 h-8 mb-4 text-[#00d26a]" />
            <h2 className="text-xl font-semibold mb-4">Partner Benefits</h2>
            <ul className="space-y-3">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-[#a7f3d0]">
                  <span className="text-[#00d26a] mt-0.5">✓</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Partner Form */}
        <div className="lg:col-span-3">
          {success ? (
            <div className="flex flex-col items-center justify-center min-h-[300px] gap-4 text-center bg-white rounded-2xl border border-[#dce5d9] p-8">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#e7f1e4]">
                <Handshake className="w-8 h-8 text-[#006d34]" />
              </div>
              <h3 className="text-xl font-semibold text-[#151e16]">Application Received!</h3>
              <p className="text-[#6c7b6c] max-w-xs">
                Our partnership team will review your application and contact you within 48 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-[#dce5d9] p-6 lg:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input
                  label="Company Name"
                  name="companyName"
                  value={form.companyName}
                  onChange={handleChange}
                  placeholder="Acme Batteries Ltd."
                  required
                />
                <Input
                  label="Contact Name"
                  name="contactName"
                  value={form.contactName}
                  onChange={handleChange}
                  placeholder="Jane Smith"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input
                  label="Business Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@acmebatteries.com"
                  required
                />
                <Input
                  label="Phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  required
                />
              </div>
              <Select
                label="Annual Order Volume"
                name="annualVolume"
                value={form.annualVolume}
                onChange={handleChange as React.ChangeEventHandler<HTMLSelectElement>}
                options={[...VOLUME_OPTIONS]}
              />
              <Input
                label="Products of Interest"
                name="productInterest"
                value={form.productInterest}
                onChange={handleChange}
                placeholder="e.g. 12V sprayer packs, 48V e-bike packs"
              />
              <Textarea
                label="Additional Information"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your business and distribution needs..."
              />

              {error && (
                <p className="text-sm text-[#ba1a1a] bg-[#ffdad6] px-4 py-3 rounded-lg">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                isLoading={isLoading}
                size="lg"
                className="w-full"
                rightIcon={<Send className="w-4 h-4" />}
              >
                Submit Partnership Application
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

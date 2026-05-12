import { useState } from 'react';
import { Zap, Send } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Textarea, Select } from '../components/ui/Input';
import { customBuildService } from '../services';
import { CHEMISTRY_OPTIONS } from '../constants';
import type { CustomBuildFormData } from '../types';

const INITIAL_FORM: CustomBuildFormData = {
  name: '',
  email: '',
  phone: '',
  voltage: '',
  capacity: '',
  chemistry: CHEMISTRY_OPTIONS[0].value,
  application: '',
  quantity: '',
  additionalRequirements: '',
};

const STEPS = [
  { num: 1, title: 'Define Specs', desc: 'Voltage, capacity, chemistry' },
  { num: 2, title: 'Engineering Review', desc: 'Our team validates your design' },
  { num: 3, title: 'Prototype & Test', desc: 'Lab testing and verification' },
  { num: 4, title: 'Production', desc: 'Batch manufacturing & QC' },
];

export default function CustomBuildPage() {
  const [form, setForm] = useState<CustomBuildFormData>(INITIAL_FORM);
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
      await customBuildService.submit(form);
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
          Custom Engineering
        </p>
        <h1 className="text-3xl font-bold text-[#151e16]">Custom Battery Build</h1>
        <p className="text-[#6c7b6c] mt-3 max-w-lg mx-auto">
          Specify your exact requirements and our engineers will design, prototype, and manufacture
          your bespoke battery solution.
        </p>
      </div>

      {/* Process Steps */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {STEPS.map((step) => (
          <div key={step.num} className="flex flex-col items-center text-center p-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#e7f1e4] text-[#006d34] font-bold text-sm mb-3">
              {step.num}
            </div>
            <p className="font-semibold text-sm text-[#151e16] mb-1">{step.title}</p>
            <p className="text-xs text-[#6c7b6c]">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Form */}
      <div className="max-w-2xl mx-auto">
        {success ? (
          <div className="flex flex-col items-center justify-center min-h-[300px] gap-4 text-center bg-white rounded-2xl border border-[#dce5d9] p-8">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#e7f1e4]">
              <Zap className="w-8 h-8 text-[#006d34]" />
            </div>
            <h3 className="text-xl font-semibold text-[#151e16]">Specification Received!</h3>
            <p className="text-[#6c7b6c] max-w-xs">
              Our engineering team will review your requirements and respond within 2 business days.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-[#dce5d9] p-6 lg:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Your Name" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" required />
              <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@company.com" required />
            </div>
            <Input label="Phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />

            <div className="border-t border-[#dce5d9] pt-5">
              <h3 className="text-sm font-semibold text-[#151e16] mb-4">Battery Specifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input label="Voltage (V)" name="voltage" value={form.voltage} onChange={handleChange} placeholder="e.g. 48" required />
                <Input label="Capacity (Ah)" name="capacity" value={form.capacity} onChange={handleChange} placeholder="e.g. 50" required />
              </div>
              <Select
                label="Cell Chemistry"
                name="chemistry"
                value={form.chemistry}
                onChange={handleChange as React.ChangeEventHandler<HTMLSelectElement>}
                options={[...CHEMISTRY_OPTIONS]}
                className="mt-5"
              />
            </div>

            <Input label="Application / Use Case" name="application" value={form.application} onChange={handleChange} placeholder="e.g. Electric cargo vehicle" required />
            <Input label="Required Quantity" name="quantity" value={form.quantity} onChange={handleChange} placeholder="e.g. 100 units" />
            <Textarea
              label="Additional Requirements"
              name="additionalRequirements"
              value={form.additionalRequirements}
              onChange={handleChange}
              placeholder="Connector types, enclosure requirements, BMS specs, certifications needed, etc."
            />

            {error && (
              <p className="text-sm text-[#ba1a1a] bg-[#ffdad6] px-4 py-3 rounded-lg">{error}</p>
            )}

            <Button
              type="submit"
              isLoading={isLoading}
              size="lg"
              className="w-full"
              rightIcon={<Send className="w-4 h-4" />}
            >
              Submit Specification
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

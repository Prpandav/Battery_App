import { Zap } from 'lucide-react';
import { APP_YEAR } from '../constants';

const MILESTONES = [
  { year: '2019', event: 'Founded in a small Bengaluru workshop with 2 engineers.' },
  { year: '2020', event: 'First batch of 50 agricultural sprayer packs shipped.' },
  { year: '2021', event: 'Expanded to e-bike and inverter product lines.' },
  { year: '2023', event: 'Launched OEM partnership programme for volume orders.' },
  { year: `${APP_YEAR}`, event: 'Operating across 8 states with a network of certified partners.' },
];

const TEAM = [
  { name: 'Arjun Dev', role: 'Founder & Lead Engineer', expertise: 'Cell chemistry & BMS design' },
  { name: 'Priya Suresh', role: 'Head of Quality Control', expertise: 'ISO testing protocols' },
  { name: 'Ravi Kumar', role: 'Manufacturing Lead', expertise: 'Pack assembly & wiring' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-3">
              Our Story
            </p>
            <h1 className="text-4xl font-bold text-[#151e16] mb-6">
              Built from the Ground Up,{' '}
              <span className="text-[#006d34]">Cell by Cell</span>
            </h1>
            <p className="text-lg text-[#3c4a3d] leading-relaxed">
              Dev Lithium Battery was founded by engineers who were frustrated with the gap between
              industrial-grade lithium technology and the needs of small businesses and independent
              operators. We set out to bridge that gap with precision-built packs and honest, direct
              support.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-[#006d34] py-14">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
          <Zap className="w-10 h-10 text-[#00d26a] mx-auto mb-4" />
          <blockquote className="text-xl lg:text-2xl font-semibold text-white max-w-2xl mx-auto leading-relaxed">
            "Every battery that leaves our lab is one we'd put in our own equipment — tested,
            verified, and guaranteed."
          </blockquote>
          <p className="text-[#a7f3d0] mt-4 text-sm">— Arjun Dev, Founder</p>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#f3fcef] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <h2 className="text-2xl font-bold text-[#151e16] mb-10">Our Journey</h2>
          <div className="relative border-l-2 border-[#dce5d9] ml-4 space-y-8">
            {MILESTONES.map(({ year, event }) => (
              <div key={year} className="flex gap-6 pl-8 relative">
                <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-[#006d34] border-4 border-[#f3fcef]" />
                <span className="text-xs font-mono font-bold text-[#006d34] min-w-[40px] mt-0.5">
                  {year}
                </span>
                <p className="text-sm text-[#3c4a3d] leading-relaxed">{event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <h2 className="text-2xl font-bold text-[#151e16] mb-2">Meet the Engineers</h2>
          <p className="text-[#6c7b6c] mb-10">
            The people who design, build, and stand behind every product.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {TEAM.map(({ name, role, expertise }) => (
              <div
                key={name}
                className="p-6 rounded-xl bg-[#f3fcef] border border-[#dce5d9]"
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[#006d34] text-white text-xl font-bold mb-4">
                  {name[0]}
                </div>
                <h3 className="font-semibold text-[#151e16]">{name}</h3>
                <p className="text-sm text-[#006d34] font-medium mb-1">{role}</p>
                <p className="text-xs text-[#6c7b6c]">{expertise}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

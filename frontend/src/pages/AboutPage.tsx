import { Zap, Shield, Wrench, Users, Battery, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const WHAT_WE_DO = [
  {
    icon: Battery,
    title: 'LiFePO₄ Battery Packs',
    desc: 'We manufacture and assemble reliable LiFePO₄ battery packs for agricultural, solar, backup power, and custom applications.',
  },
  {
    icon: Wrench,
    title: 'Custom Battery Solutions',
    desc: 'Battery packs designed around customer voltage, capacity, load, and application requirements.',
  },
  {
    icon: Shield,
    title: 'BMS Integration',
    desc: 'Packs are assembled with appropriate Battery Management Systems for protection and performance.',
  },
  {
    icon: Users,
    title: 'Direct Customer Support',
    desc: 'Customers can directly discuss battery requirements, compatibility, and usage with us.',
  },
];

const APPLICATIONS = [
  'Agricultural Sprayer Pumps',
  'Solar Backup Systems',
  'UPS / Inverter Applications',
  'Custom Battery Packs',
  'LiFePO₄ Cell-Based Packs',
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-3">
              About Us
            </p>
            <h1 className="text-4xl font-bold text-[#151e16] mb-6">
              DEV Lithium Battery -{' '}
              <span className="text-[#006d34]">LiFePO₄ Solutions</span>
            </h1>
            <p className="text-lg text-[#3c4a3d] leading-relaxed mb-4">
              DEV Lithium Battery specializes in manufacturing and assembling reliable LiFePO₄
              battery packs for agricultural, solar, backup power, mobility, and customized
              applications.
            </p>
            <p className="text-[#6c7b6c] leading-relaxed mb-4">
              We focus on practical battery solutions designed around the customer's voltage,
              capacity, load, charging requirements, and intended application.
            </p>
            <p className="text-[#6c7b6c] leading-relaxed">
              Battery packs are assembled with appropriate cells, battery management systems,
              connections, insulation, and protection according to the required configuration. Our
              goal is to provide dependable lithium battery solutions with professional support
              before and after purchase.
            </p>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-[#f3fcef] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="mb-10">
            <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-3">
              What We Do
            </p>
            <h2 className="text-2xl font-bold text-[#151e16]">Our Products & Services</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHAT_WE_DO.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-4 p-5 bg-white rounded-xl border border-[#dce5d9]">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#e7f1e4] shrink-0">
                  <Icon className="w-5 h-5 text-[#006d34]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#151e16] mb-1">{title}</h3>
                  <p className="text-sm text-[#6c7b6c] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-3">
                Applications
              </p>
              <h2 className="text-2xl font-bold text-[#151e16] mb-4">
                Where Our Batteries Are Used
              </h2>
              <p className="text-[#6c7b6c] leading-relaxed mb-6">
                We supply battery solutions for a wide range of practical applications from farmers in the field to businesses requiring reliable backup power.
              </p>
              <ul className="space-y-3">
                {APPLICATIONS.map((app) => (
                  <li key={app} className="flex items-center gap-2 text-sm text-[#3c4a3d]">
                    <CheckCircle2 className="w-4 h-4 text-[#006d34] shrink-0" />
                    {app}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-center h-56 lg:h-72 rounded-2xl bg-gradient-to-br from-[#e7f1e4] to-[#dce5d9]">
              <Zap className="w-20 h-20 text-[#006d34]/30" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#006d34] py-14">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Have a Battery Requirement?</h2>
          <p className="text-[#a7f3d0] mb-6 max-w-md mx-auto text-sm">
            Contact us directly to discuss your voltage, capacity, application, and any specific
            requirements.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="https://wa.me/917229059071?text=Hello%20DEV%20Lithium%20Battery%2C%20I%20have%20a%20battery%20requirement."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#25D366] text-white font-medium text-sm hover:bg-[#20ba56] transition-colors"
            >
              WhatsApp Us
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/40 text-white font-medium text-sm hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

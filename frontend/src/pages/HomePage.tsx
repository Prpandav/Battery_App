import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Zap, Leaf, Shield, Headphones } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';

const FEATURES = [
  {
    icon: CheckCircle2,
    title: '100% Individually Tested',
    desc: 'Every unit undergoes rigorous load and capacity testing before leaving our lab.',
  },
  {
    icon: Leaf,
    title: 'Premium Grade Cells',
    desc: 'Sourced exclusively from top-tier manufacturers for maximum lifecycle and safety.',
  },
  {
    icon: Shield,
    title: 'Neat & Safe Wiring',
    desc: 'Precision routed internal connections with redundant safety measures standard.',
  },
  {
    icon: Headphones,
    title: 'Direct Local Support',
    desc: 'Speak directly with the engineers who built your battery. No call centers.',
  },
];

const SOLUTIONS = [
  {
    title: 'E-Bike Packs',
    desc: 'High-discharge packs designed for optimal range and acceleration in lightweight form factors.',
    category: 'ebike',
    icon: '⚡',
  },
  {
    title: 'Agricultural Pumps',
    desc: 'Ruggedized, weather-resistant power banks built to withstand harsh field conditions.',
    category: 'sprayer',
    icon: '🌾',
  },
  {
    title: 'Inverter Systems',
    desc: 'High-capacity stationary storage for reliable home and business backup power.',
    category: 'inverter',
    icon: '🏠',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
          <div className="max-w-2xl">
            {/* Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e7f1e4] text-[#006d34] text-xs font-mono font-medium tracking-wider mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00d26a] animate-pulse" />
              PRECISION TECH LAB
            </div>

            <h1 className="text-4xl lg:text-[52px] font-bold text-[#151e16] leading-tight tracking-tight mb-6">
              Precision-Built{' '}
              <span className="text-[#006d34]">Lithium Batteries</span>
            </h1>

            <p className="text-lg text-[#3c4a3d] leading-relaxed mb-8">
              Hand-assembled and individually tested for bikes, agricultural pumps, and inverters.
              Direct local support from the engineers who built your battery.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link to="/products">
                <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Browse Products
                </Button>
              </Link>
              <Link to="/custom-build">
                <Button variant="secondary" size="lg">
                  Custom Build
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative accent */}
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-[#f3fcef] to-transparent pointer-events-none hidden lg:block" />
        <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center w-64 h-64 rounded-full border-2 border-[#00d26a]/30">
          <div className="flex items-center justify-center w-48 h-48 rounded-full border-2 border-[#00d26a]/20">
            <Zap className="w-16 h-16 text-[#00d26a]" />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-[#f3fcef] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-3">
              Why Choose Us
            </p>
            <h2 className="text-3xl font-bold text-[#151e16]">Built Different. Built Better.</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <Card key={title}>
                <CardBody className="pt-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#e7f1e4] mb-4">
                    <Icon className="w-6 h-6 text-[#006d34]" />
                  </div>
                  <h3 className="font-semibold text-[#151e16] mb-2">{title}</h3>
                  <p className="text-sm text-[#6c7b6c] leading-relaxed">{desc}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-3">
              Engineered Solutions
            </p>
            <h2 className="text-3xl font-bold text-[#151e16]">Purpose-Built Power</h2>
            <p className="mt-3 text-[#6c7b6c] max-w-xl mx-auto">
              Specific power solutions for specific applications — no compromises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SOLUTIONS.map(({ title, desc, category, icon }) => (
              <Link
                to={`/products?category=${category}`}
                key={title}
                className="group block"
              >
                <Card hover>
                  <CardBody className="pt-6">
                    <span className="text-3xl mb-4 block">{icon}</span>
                    <h3 className="font-semibold text-[#151e16] mb-2 group-hover:text-[#006d34] transition-colors">
                      {title}
                    </h3>
                    <p className="text-sm text-[#6c7b6c] leading-relaxed mb-4">{desc}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#006d34]">
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#006d34] py-14">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Need a Custom Battery Solution?
          </h2>
          <p className="text-[#a7f3d0] mb-8 max-w-md mx-auto">
            Tell us your specifications and we'll engineer the perfect battery for your application.
          </p>
          <Link to="/custom-build">
            <Button
              size="lg"
              className="bg-[#00d26a] text-[#00210b] hover:bg-[#00b85e] focus:ring-[#00d26a]"
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              Start Custom Build
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}

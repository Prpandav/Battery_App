import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Zap, Leaf, Shield, Headphones } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';

const FEATURES = [
  {
    icon: CheckCircle2,
    title: 'LiFePO₄ Technology',
    desc: 'Designed for long cycle life, thermal stability, and dependable performance in real operating conditions.',
  },
  {
    icon: Shield,
    title: 'Smart BMS Protection',
    desc: 'Battery packs include suitable Battery Management Systems for overcharge, over-discharge, and short-circuit protection.',
  },
  {
    icon: Leaf,
    title: 'Quality Checked',
    desc: 'Battery packs are checked for voltage, charging, output, connections, and basic operational performance before dispatch.',
  },
  {
    icon: Headphones,
    title: 'Direct Support',
    desc: 'Customers can directly discuss battery requirements, compatibility, and usage with us no call centres.',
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
              LIFEPO₄ SPECIALISTS · SURAT, GUJARAT
            </div>

            <h1 className="text-4xl lg:text-[52px] font-bold text-[#151e16] leading-tight tracking-tight mb-6">
              Reliable LiFePO₄{' '}
              <span className="text-[#006d34]">Battery Solutions</span>
            </h1>

            <p className="text-lg text-[#3c4a3d] leading-relaxed mb-8">
              Professional LiFePO₄ battery packs for agriculture, solar, backup power, and
              custom applications. Built for real Indian operating conditions.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link to="/products">
                <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Explore Batteries
                </Button>
              </Link>
              <a
                href="https://wa.me/917229059071?text=Hello%20DEV%20Lithium%20Battery%2C%20I%20am%20interested%20in%20your%20battery%20products."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#25D366] text-sm font-medium text-[#20ba56] hover:bg-[#25D366]/5 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437.002 9.861-4.416 9.863-9.848.001-2.63-1.019-5.101-2.873-6.958C16.402 1.982 13.93 1.962 12.01 1.962c-5.435 0-9.859 4.418-9.863 9.852-.001 1.97.518 3.896 1.5 5.588L2.6 21.4l4.047-1.062zm10.743-6.732c-.302-.152-1.791-.883-2.068-.984-.278-.102-.48-.152-.68.152-.2.304-.775.984-.95 1.186-.176.203-.351.228-.653.076-1.554-.78-2.662-1.285-3.722-3.11-.28-.48.28-.447.801-1.488.088-.178.044-.33-.022-.482-.066-.152-.58-1.4-.795-1.92-.21-.508-.44-.438-.6-.446-.162-.008-.347-.01-.53-.01-.185 0-.486.07-.74.354-.254.283-.97.948-.97 2.31 0 1.361.99 2.68 1.1 2.83 1.11 1.49 2.502 2.62 4.462 3.41.468.19.833.303 1.119.395.47.15.897.129 1.235.078.376-.057 1.79-.733 2.043-1.44.253-.708.253-1.317.177-1.44-.076-.123-.278-.2-.58-.352z"/>
                </svg>
                WhatsApp Us
              </a>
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
              Specific power solutions for specific applications - no compromises.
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

import { useState } from 'react';
import { Shield, Wrench, Users, Battery, CheckCircle2, BatteryCharging } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { ROUTES } from '../constants';
import { getWhatsAppLink } from '../utils';

const WHAT_WE_DO = [
  {
    icon: Battery,
    title: 'LiFePO₄ Battery Packs',
    desc: 'We manufacture and assemble reliable LiFePO₄ battery packs for bikes, sprayers, solar, backup power, and custom applications.',
  },
  {
    icon: Wrench,
    title: 'Custom Battery Solutions',
    desc: 'Battery packs built around your exact voltage, capacity, box size, load, and application requirements.',
  },
  {
    icon: Shield,
    title: 'BMS Integration',
    desc: 'Packs are assembled with smart Battery Management Systems for overcharge, short-circuit, and thermal safety.',
  },
  {
    icon: Users,
    title: 'Direct Customer Support',
    desc: 'Customers can directly discuss battery requirements, compatibility, and usage with our Surat team.',
  },
];

const APPLICATIONS = [
  'Self-Start Bike Batteries',
  'Agricultural Sprayer Pumps',
  'Solar Backup Systems',
  'UPS / Inverter Applications',
  'Custom Battery Packs',
  'LiFePO₄ Cell-Based Packs',
];

const GALLERY_TAGS = [
  'Finished Battery Packs',
  'Cell Arrangement',
  'BMS Installation',
  'Wiring & Insulation',
  'Voltage Testing',
  'Capacity Testing',
  'Final Packaging',
  'Bulk Orders',
];

const GALLERY_IMAGES = [
  { url: '/images/gallery/pic1.jpg', alt: 'Finished Lithium Battery Pack' },
  { url: '/images/gallery/pic2.jpg', alt: 'Cell Sorting and Arrangement' },
  { url: '/images/gallery/pic3.jpg', alt: 'BMS Protection Board Installation' },
  { url: '/images/gallery/pic4.jpg', alt: 'Wiring, Spot Welding, and Insulation' },
  { url: '/images/gallery/pic5.jpg', alt: 'Voltage Testing Station' },
  { url: '/images/gallery/pic6.jpg', alt: 'Capacity Grading Test' },
  { url: '/images/gallery/pic7.jpg', alt: 'Final Shrink Wrap and Protective Packaging' },
  { url: '/images/gallery/pic8.jpg', alt: 'Bulk Battery Order Ready for Shipment' },
];

export default function AboutPage() {
  const [featureImgFailed, setFeatureImgFailed] = useState(false);
  const [failedGalleryIndices, setFailedGalleryIndices] = useState<Record<number, boolean>>({});

  return (
    <>
      {/* Hero */}
      <section className="bg-white py-10 sm:py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-semibold tracking-widest text-[#006d34] uppercase mb-2.5">
              About Us
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold text-[#151e16] mb-4 sm:mb-6 tracking-tight">
              DEV Lithium Battery —{' '}
              <span className="text-[#006d34]">LiFePO₄ Solutions</span>
            </h1>
            <p className="text-base sm:text-lg text-[#3c4a3d] leading-relaxed mb-3.5">
              DEV Lithium Battery specializes in manufacturing and assembling reliable LiFePO₄
              battery packs for mobility, agriculture, solar, backup power, and custom
              applications.
            </p>
            <p className="text-sm sm:text-base text-[#6c7b6c] leading-relaxed mb-3.5">
              We focus on practical battery solutions designed around the customer&apos;s voltage,
              capacity, load, charging requirements, and intended application.
            </p>
            <p className="text-sm sm:text-base text-[#6c7b6c] leading-relaxed">
              Battery packs are built with Grade-A cells, smart BMS protection, solid insulation, and
              proper load testing in Surat, Gujarat with direct customer support before and after
              purchase.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-[#f3fcef] py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-7 sm:mb-10">
            <p className="text-xs font-mono font-semibold tracking-widest text-[#006d34] uppercase mb-2">
              What We Do
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16]">Our Products &amp; Services</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {WHAT_WE_DO.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 bg-white rounded-2xl border border-[#dce5d9] shadow-sm"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#e7f1e4] shrink-0">
                  <Icon className="w-5 h-5 text-[#006d34]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#151e16] text-sm sm:text-base mb-1">{title}</h3>
                  <p className="text-xs sm:text-sm text-[#6c7b6c] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="bg-white py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <p className="text-xs font-mono font-semibold tracking-widest text-[#006d34] uppercase mb-2">
                Applications
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16] mb-3 sm:mb-4">
                Where Our Batteries Are Used
              </h2>
              <p className="text-sm sm:text-base text-[#6c7b6c] leading-relaxed mb-5">
                We supply dependable LiFePO₄ battery solutions for riders, farmers, solar setups, and businesses needing long-life power.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                {APPLICATIONS.map((app) => (
                  <li key={app} className="flex items-center gap-2 text-xs sm:text-sm text-[#3c4a3d] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#006d34] shrink-0" />
                    {app}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-center h-48 sm:h-64 lg:h-72 rounded-2xl bg-gradient-to-br from-[#f3fcef] to-[#dce5d9] border border-[#dce5d9] overflow-hidden">
              {!featureImgFailed ? (
                <img
                  src="/battery.jpg"
                  alt="DEV Lithium Battery Pack"
                  onError={() => setFeatureImgFailed(true)}
                  className="w-full h-full object-contain p-6"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-center px-6">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-[#bbcbba] flex items-center justify-center mb-3 shadow-sm">
                    <BatteryCharging className="w-8 h-8 text-[#006d34]" />
                  </div>
                  <p className="text-sm font-bold text-[#151e16]">DEV Lithium Battery</p>
                  <p className="text-xs font-mono text-[#006d34] mt-0.5">
                    Grade-A LiFePO₄ • Surat, India
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="bg-white py-10 sm:py-14 border-t border-[#dce5d9]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-6 sm:mb-9">
            <span className="inline-block px-3 py-1 rounded-full bg-[#e6f7ec] text-[#006d34] text-xs font-mono font-bold tracking-widest uppercase mb-2.5 border border-[#006d34]/10">
              Gallery
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#151e16] tracking-tight">
              Workshop &amp; Product Photos
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#6c7b6c] max-w-xl mx-auto leading-relaxed">
              Real photos of our battery packs, assembly setup, and testing procedures.
            </p>
          </div>

          {/* Tags Strip — swipeable on mobile, wrapped centered on desktop */}
          <div className="flex items-center sm:flex-wrap sm:justify-center gap-2 overflow-x-auto scrollbar-hide pb-2 mb-6 sm:mb-8">
            {GALLERY_TAGS.map((label) => (
              <span
                key={label}
                className="px-3 py-1.5 rounded-full bg-[#f3fcef] border border-[#dce5d9] text-[11px] sm:text-xs font-semibold text-[#3c4a3d] whitespace-nowrap shrink-0"
              >
                {label}
              </span>
            ))}
          </div>

          {/* Touch-Friendly Gallery Grid (Captions always visible on mobile!) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {GALLERY_IMAGES.map((img, i) => {
              const failed = Boolean(failedGalleryIndices[i]);
              return (
                <div
                  key={img.url}
                  className="group aspect-square rounded-xl bg-[#f3fcef] border border-[#dce5d9] hover:border-[#006d34] overflow-hidden relative shadow-sm hover:shadow-md transition-all duration-300"
                >
                  {!failed ? (
                    <img
                      src={img.url}
                      alt={img.alt}
                      onError={() =>
                        setFailedGalleryIndices((prev) => ({ ...prev, [i]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                      <Battery className="w-8 h-8 text-[#006d34]/50 mb-2" />
                      <span className="text-[11px] font-mono text-[#6c7b6c]">
                        Workshop Photo
                      </span>
                    </div>
                  )}

                  {/* Readable caption strip on mobile + smooth overlay on desktop hover */}
                  <div className="absolute inset-x-0 bottom-0 sm:inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent sm:bg-black/60 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2.5 sm:p-4">
                    <p className="text-white text-[11px] sm:text-sm font-semibold leading-snug">
                      {img.alt}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#006d34] py-10 sm:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-2.5">
            Have a Battery Requirement?
          </h2>
          <p className="text-[#a7f3d0] mb-6 max-w-md mx-auto text-xs sm:text-sm">
            Contact us directly to discuss your voltage, capacity, application, and box size.
          </p>
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3 justify-center max-w-md sm:max-w-none mx-auto">
            <a
              href={getWhatsAppLink('Hello DEV Lithium Battery, I have a battery requirement.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#25D366] text-white font-medium text-sm hover:bg-[#20ba56] transition-colors"
            >
              <WhatsAppIcon />
              WhatsApp Us
            </a>
            <Link
              to={ROUTES.CONTACT}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/40 text-white font-medium text-sm hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

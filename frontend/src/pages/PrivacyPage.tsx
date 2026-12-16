import { APP_NAME, APP_YEAR } from '../constants';

const SECTIONS = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide when you contact us, request a quote, or submit a partnership application. This includes your name, email address, phone number, and business information. We also automatically collect certain technical information when you visit our website, such as your IP address, browser type, and pages visited.`,
  },
  {
    title: '2. How We Use Your Information',
    content: `We use the information we collect to respond to your enquiries, process orders and applications, provide technical support, send relevant product updates (with your consent), and improve our website and services. We do not sell, trade, or rent your personal information to third parties.`,
  },
  {
    title: '3. Data Storage and Security',
    content: `Your data is stored on secure servers with industry-standard encryption. We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. We retain your data only as long as necessary to provide our services or as required by law.`,
  },
  {
    title: '4. Cookies',
    content: `Our website uses cookies to improve your browsing experience and analyse site traffic. Essential cookies are required for the site to function correctly. Analytics cookies help us understand how visitors interact with our website. You can disable cookies in your browser settings, though this may affect certain functionality.`,
  },
  {
    title: '5. Third-Party Services',
    content: `We may use trusted third-party services for analytics and hosting. These services have their own privacy policies and we encourage you to review them. We only share the minimum information necessary to provide our services.`,
  },
  {
    title: '6. Your Rights',
    content: `You have the right to access, correct, or delete your personal data at any time. You may also withdraw consent for marketing communications. To exercise these rights, please contact us via WhatsApp (+91 7229059071) and we will respond promptly.`,
  },
  {
    title: '7. Changes to This Policy',
    content: `We may update this privacy policy from time to time. We will notify you of significant changes by posting a notice on our website. We encourage you to review this policy periodically.`,
  },
  {
    title: '8. Contact',
    content: `If you have any questions about this privacy policy or how we handle your data, please contact us via WhatsApp (+91 7229059071).`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-10">
      <div className="mb-7 sm:mb-9">
        <p className="text-xs font-mono font-medium tracking-widest text-[#006d34] uppercase mb-2">
          Legal
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#151e16]">Privacy Policy</h1>
        <p className="text-xs sm:text-sm text-[#6c7b6c] mt-2">
          Last updated: {APP_YEAR} · {APP_NAME}
        </p>
      </div>

      <div className="space-y-6">
        {SECTIONS.map(({ title, content }) => (
          <section key={title}>
            <h2 className="text-lg font-semibold text-[#151e16] mb-3">{title}</h2>
            <p className="text-[#3c4a3d] leading-relaxed text-sm">{content}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

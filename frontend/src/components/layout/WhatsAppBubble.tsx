import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { getWhatsAppLink } from '../../utils';
import { COMPANY_INFO } from '../../constants';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export function WhatsAppBubble() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Check if the user has previously dismissed the tooltip
    const isDismissed = localStorage.getItem('wa_tooltip_dismissed') === 'true';
    if (isDismissed) return;

    // Show tooltip after 2.5 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const handleCloseTooltip = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setShowTooltip(false);
    localStorage.setItem('wa_tooltip_dismissed', 'true');
  };

  const handleClickBubble = () => {
    // If they click the bubble, we also dismiss the tooltip since they are interacting
    setShowTooltip(false);
    localStorage.setItem('wa_tooltip_dismissed', 'true');
    window.open(getWhatsAppLink(), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Tooltip Chat Invitation */}
      {showTooltip && (
        <div
          className="relative mb-3 sm:mb-4 w-[calc(100vw-2rem)] max-w-[288px] p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-2xl border border-[#dce5d9] text-[#151e16] animate-fade-slide-up"
          style={{ boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.05)' }}
        >
          {/* Close button */}
          <button
            onClick={handleCloseTooltip}
            className="absolute top-2.5 right-2.5 p-1 rounded-full text-[#6c7b6c] hover:text-[#151e16] hover:bg-[#f3fcef] transition-colors"
            aria-label="Close tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="pr-4">
            <p className="font-semibold text-sm text-[#006d34]">Chat with {COMPANY_INFO.name}</p>
            <p className="text-xs text-[#3c4a3d] mt-1 leading-relaxed">
              Questions about our batteries or need a custom pack? Chat with us directly on WhatsApp.
            </p>
            <button
              onClick={handleClickBubble}
              className="mt-2.5 inline-flex items-center text-xs font-semibold text-[#006d34] hover:underline"
            >
              Start Chat →
            </button>
          </div>

          {/* Speech bubble arrow */}
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white rotate-45 border-r border-b border-[#dce5d9]"></div>
        </div>
      )}

      {/* Floating Action Button (FAB) */}
      <button
        type="button"
        onClick={handleClickBubble}
        className="relative group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20ba56] text-white shadow-xl hover:shadow-[#25D366]/30 hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#25d366]/40"
        aria-label="Chat on WhatsApp"
      >
        {/* Pulsing ring micro-animation */}
        <span className="absolute -z-10 inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping group-hover:animate-none"></span>

        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-300 group-hover:rotate-6" />
      </button>
    </div>
  );
}

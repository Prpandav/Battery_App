import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { getWhatsAppLink } from '../../utils';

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
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Tooltip Chat Invitation */}
      {showTooltip && (
        <div 
          className="relative mb-4 w-72 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-2xl border border-[#dce5d9] text-[#151e16] animate-in fade-in slide-in-from-bottom-5 duration-300"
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
            <p className="font-semibold text-sm text-[#006d34]">Direct WhatsApp Support</p>
            <p className="text-xs text-[#3c4a3d] mt-1 leading-relaxed">
              👋 Questions about our Lithium Batteries or custom packs? Speak directly to our engineering team!
            </p>
            <button
              onClick={handleClickBubble}
              className="mt-2.5 inline-flex items-center text-xs font-semibold text-[#006d34] hover:underline"
            >
              Start Chat Now &rarr;
            </button>
          </div>

          {/* Speech bubble arrow */}
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white rotate-45 border-r border-b border-[#dce5d9]"></div>
        </div>
      )}

      {/* Floating Action Button (FAB) */}
      <button
        onClick={handleClickBubble}
        className="relative group flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba56] text-white shadow-xl hover:shadow-[#25D366]/30 hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#25d366]/40"
        aria-label="Chat on WhatsApp"
      >
        {/* Pulsing ring micro-animation */}
        <span className="absolute -z-10 inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping group-hover:animate-none"></span>

        {/* WhatsApp Vector Icon */}
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current transition-transform duration-300 group-hover:rotate-6">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.437.002 9.861-4.416 9.863-9.848.001-2.63-1.019-5.101-2.873-6.958C16.402 1.982 13.93 1.962 12.01 1.962c-5.435 0-9.859 4.418-9.863 9.852-.001 1.97.518 3.896 1.5 5.588L2.6 21.4l4.047-1.062zm10.743-6.732c-.302-.152-1.791-.883-2.068-.984-.278-.102-.48-.152-.68.152-.2.304-.775.984-.95 1.186-.176.203-.351.228-.653.076-1.554-.78-2.662-1.285-3.722-3.11-.28-.48.28-.447.801-1.488.088-.178.044-.33-.022-.482-.066-.152-.58-1.4-.795-1.92-.21-.508-.44-.438-.6-.446-.162-.008-.347-.01-.53-.01-.185 0-.486.07-.74.354-.254.283-.97.948-.97 2.31 0 1.361.99 2.68 1.1 2.83 1.11 1.49 2.502 2.62 4.462 3.41.468.19.833.303 1.119.395.47.15.897.129 1.235.078.376-.057 1.79-.733 2.043-1.44.253-.708.253-1.317.177-1.44-.076-.123-.278-.2-.58-.352z"/>
        </svg>
      </button>
    </div>
  );
}

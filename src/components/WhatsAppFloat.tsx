"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/config/site";

export function WhatsAppFloat() {
  const [showConfigNotice, setShowConfigNotice] = useState(false);

  const number = siteConfig.contact.whatsappNumberPlaceholder.trim();
  const isConfigured = /^\d{8,15}$/.test(number);
  const encodedText = encodeURIComponent(
    "Hello Sangeetha Safety Nets, I would like to request a quote for safety net installation."
  );

  const handleClick = () => {
    if (isConfigured) {
      window.open(`https://wa.me/${number}?text=${encodedText}`, "_blank", "noopener,noreferrer");
    } else {
      setShowConfigNotice(true);
    }
  };

  return (
    <>
      <div className="fixed right-5 bottom-5 z-50 sm:right-8 sm:bottom-8">
        <button
          type="button"
          onClick={handleClick}
          aria-label="WhatsApp Enquiry"
          className="group flex items-center gap-3 rounded-full border border-[#00A878]/55 bg-[#07111F]/88 px-4 py-3 text-[#F7F7F3] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-all duration-300 hover:border-[#00A878] hover:bg-[#00A878] hover:text-[#07111F]"
        >
          <MessageCircle className="h-5 w-5 text-[#00A878] transition-colors group-hover:text-[#07111F]" strokeWidth={1.8} />
          <span className="hidden font-sans text-[10px] font-semibold uppercase tracking-[0.22em] sm:inline">
            WhatsApp
          </span>
        </button>
      </div>

      {showConfigNotice && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#07111F]/82 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="WhatsApp number placeholder notice"
          onClick={() => setShowConfigNotice(false)}
        >
          <div
            className="relative w-full max-w-md border border-[#C6C9CC]/22 bg-[#101820] p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowConfigNotice(false)}
              className="absolute top-4 right-4 text-[#C6C9CC]/65 transition hover:text-[#F7F7F3]"
              aria-label="Close notice"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#00A878]">
              WhatsApp Configuration
            </p>
            <h3 className="mt-2 font-serif text-2xl font-light text-[#F7F7F3]">
              Placeholder Number Active
            </h3>
            <p className="mt-3 font-sans text-xs leading-relaxed text-[#C6C9CC]/82">
              No real WhatsApp number has been invented. To activate direct WhatsApp
              enquiries, add your verified international-format number to{" "}
              <code className="text-[#00A878]">
                whatsappNumberPlaceholder
              </code>{" "}
              in <code className="text-[#00A878]">src/config/site.ts</code>.
            </p>
            <button
              type="button"
              onClick={() => setShowConfigNotice(false)}
              className="btn-emerald mt-6 rounded-full px-6 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.24em]"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </>
  );
}

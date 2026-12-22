"use client";

import * as React from "react";
import { Mail, Phone } from "lucide-react";
import { SHOWROOM_INFO } from "@/data/lighting";
import { useShortlist } from "@/components/shortlist-provider";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export function FloatingContactDock() {
  const { isOpen } = useShortlist();

  if (isOpen) return null;

  const whatsappHref = `https://wa.me/${SHOWROOM_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Final Touch (Dharga Town), I would like to inquire about lighting fixtures.",
  )}`;
  const telHref = `tel:+${SHOWROOM_INFO.whatsappNumber}`;
  const mailHref = `mailto:${SHOWROOM_INFO.email}?subject=${encodeURIComponent(
    "Lighting Inquiry — Final Touch Dharga Town",
  )}`;

  return (
    <aside
      aria-label="Quick contact options"
      className="fixed right-3 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-5 sm:bottom-6 sm:gap-2.5"
    >
      {/* Call Showroom */}
      <a
        href={telHref}
        aria-label={`Call Final Touch at ${SHOWROOM_INFO.phoneDisplay}`}
        className="group flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="pointer-events-none hidden rounded-full border border-border bg-card/95 px-3 py-1.5 text-xs font-medium text-foreground opacity-0 shadow-md backdrop-blur-md transition-opacity duration-200 sm:inline-block sm:group-hover:opacity-100">
          Call {SHOWROOM_INFO.phoneDisplay}
        </span>
        <span className="flex size-10 items-center justify-center rounded-full border border-border bg-card/95 text-foreground shadow-md backdrop-blur-md transition-all duration-200 group-hover:scale-105 group-hover:border-primary/60 group-hover:text-primary sm:size-11">
          <Phone className="size-4 sm:size-[18px]" />
        </span>
      </a>

      {/* Email Showroom */}
      <a
        href={mailHref}
        aria-label={`Email Final Touch at ${SHOWROOM_INFO.email}`}
        className="group flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="pointer-events-none hidden rounded-full border border-border bg-card/95 px-3 py-1.5 text-xs font-medium text-foreground opacity-0 shadow-md backdrop-blur-md transition-opacity duration-200 sm:inline-block sm:group-hover:opacity-100">
          Email Showroom
        </span>
        <span className="flex size-10 items-center justify-center rounded-full border border-border bg-card/95 text-foreground shadow-md backdrop-blur-md transition-all duration-200 group-hover:scale-105 group-hover:border-primary/60 group-hover:text-primary sm:size-11">
          <Mail className="size-4 sm:size-[18px]" />
        </span>
      </a>

      {/* WhatsApp Chat */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Final Touch on WhatsApp"
        className="group flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="pointer-events-none hidden rounded-full border border-border bg-card/95 px-3 py-1.5 text-xs font-medium text-foreground opacity-0 shadow-md backdrop-blur-md transition-opacity duration-200 sm:inline-block sm:group-hover:opacity-100">
          WhatsApp Us
        </span>
        <span className="flex size-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-200 group-hover:scale-105 group-hover:bg-[#1FB857] sm:size-12">
          <WhatsAppIcon className="size-5 sm:size-[22px]" />
        </span>
      </a>
    </aside>
  );
}

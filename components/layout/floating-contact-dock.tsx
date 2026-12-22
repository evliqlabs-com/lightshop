"use client";

import * as React from "react";
import { Mail, Phone } from "lucide-react";
import { SHOWROOM_INFO } from "@/data/lighting";
import { useShortlist } from "@/components/shortlist-provider";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.797 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.312-5.016-4.375-5.172-4.578-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.297 1.688 2.094 1.156 1.031 2.125 1.359 2.422 1.5.297.141.469.125.641-.078.172-.203.734-.859.938-1.156.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.734-.172 1.438Z" />
    </svg>
  );
}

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

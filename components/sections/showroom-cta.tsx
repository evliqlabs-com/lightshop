import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SHOWROOM_INFO, type ShowroomInfo } from "@/data/lighting";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export function ShowroomCta({
  showroom = SHOWROOM_INFO,
}: {
  showroom?: ShowroomInfo;
}) {
  const whatsappHref = `https://wa.me/${showroom.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${showroom.brandName} (${showroom.town}), I would like to schedule a showroom visit or request lighting guidance for my home.`,
  )}`;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10 lg:p-14">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <p className="text-sm font-medium text-primary">
              {showroom.brandName} · {showroom.town}, {showroom.country}
            </p>
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[40px]">
              Bring your house plan. Leave with every room lit right.
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Building or renovating in Dharga Town, Aluthgama, Beruwala,
              Bentota, or Kalutara? Walk into Final Touch to compare genuine
              Orange Electric, Philips, OSRAM, and EGLO fixtures switched on live—and
              receive practical room-by-room wattage and colour warmth advice.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Plan Your Visit</span>
                <ArrowRight className="size-4" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#188C43] px-5 py-3 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#147638]"
              >
                <WhatsAppIcon className="size-4 shrink-0" />
                <span>WhatsApp Showroom</span>
              </a>
            </div>
          </div>

          <div className="min-w-0 grid gap-4 border-t border-border/80 pt-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-foreground">
                Whole-House Lighting Schedules
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Fixture recommendations for living rooms, kitchens, vanities,
                stairwells, and monsoon-rated exteriors.
              </p>
            </div>
            <div className="space-y-1 border-t border-border/70 pt-4">
              <h3 className="text-sm font-semibold text-foreground">
                Authorized Brand Warranties
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Surge-resilient LED drivers and manufacturer-backed replacements
                from Orange Electric, Philips, OSRAM &amp; Kevilton.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { getSiteStore } from "@/lib/site-store";

export const metadata: Metadata = {
  title: "Contact & Visit",
  description:
    "Visit the Final Touch lighting showroom in Dharga Town, Sri Lanka or message our lighting consultants for chandeliers, house LEDs, kitchen, mirror, and garden lighting.",
};

export default async function ContactPage() {
  const store = await getSiteStore();
  const { showroom, categories } = store;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${showroom.brandName}, ${showroom.town}, ${showroom.country}`,
  )}`;

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pt-16">
      <header className="mb-12 max-w-2xl space-y-2.5">
        <p className="text-sm font-medium text-primary">
          {showroom.town}, {showroom.country}
        </p>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Visit or message our showroom.
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          Drop into {showroom.brandName} in {showroom.town} to compare fixtures
          switched on live, or send your room details below for recommendations
          on chandeliers, house LEDs, kitchen bars, mirror lights, and garden
          bollards.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Showroom Info Column */}
        <div className="min-w-0 space-y-6 lg:col-span-5">
          <div className="space-y-5 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div>
              <p className="text-xs font-medium text-primary">Showroom</p>
              <h2 className="mt-0.5 font-heading text-xl font-semibold text-foreground sm:text-2xl">
                {showroom.brandName} Lighting
              </h2>
            </div>

            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="font-medium text-foreground">
                    {showroom.addressLine1}
                  </p>
                  <p className="text-xs">{showroom.addressLine2}</p>
                  <p className="text-xs">{showroom.district}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                <div className="space-y-1">
                  {showroom.hours.map((slot) => (
                    <p key={slot.days} className="text-xs">
                      <span className="font-medium text-foreground">
                        {slot.days}:
                      </span>{" "}
                      {slot.time}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-primary" />
                <a
                  href={`tel:+${showroom.whatsappNumber}`}
                  className="font-mono text-sm font-medium text-foreground hover:text-primary"
                >
                  {showroom.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-primary" />
                <a
                  href={`mailto:${showroom.email}`}
                  className="text-sm text-foreground hover:text-primary"
                >
                  {showroom.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 border-t border-border/70 pt-5">
              <a
                href={`https://wa.me/${showroom.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#188C43] px-4 py-2.5 text-xs font-medium text-white shadow-xs transition-colors hover:bg-[#147638]"
              >
                <WhatsAppIcon className="size-4 shrink-0" />
                WhatsApp Showroom
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
              >
                <span>Google Maps</span>
                <ExternalLink className="size-3.5 text-primary" />
              </a>
            </div>
          </div>

          {/* Delivery Radius */}
          <div className="space-y-3 rounded-2xl border border-border bg-card p-6">
            <h3 className="font-heading text-lg font-semibold text-foreground sm:text-xl">
              Delivery &amp; Service Areas
            </h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Same-day dispatch along the coastal belt and protective crating
              for chandeliers islandwide:
            </p>
            <p className="text-xs font-medium leading-relaxed text-foreground">
              {showroom.serviceAreas.join(" · ")}
            </p>
          </div>
        </div>

        {/* Right Interactive Form */}
        <div className="min-w-0 lg:col-span-7">
          <ContactForm categories={categories} showroom={showroom} />
        </div>
      </div>
    </section>
  );
}

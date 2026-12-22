"use client";

import * as React from "react";
import { CheckCircle2, Send } from "lucide-react";
import {
  LIGHTING_CATEGORIES,
  SHOWROOM_INFO,
  type LightingCategory,
  type ShowroomInfo,
} from "@/data/lighting";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { cn } from "@/lib/utils";

const PROJECT_TYPES = [
  "New Home Build",
  "Renovation / Upgrade",
  "Kitchen & Bathroom Lights",
  "Villa / Boutique Hospitality",
  "Garden & Outdoor Lighting",
];

export function ContactForm({
  categories = LIGHTING_CATEGORIES,
  showroom = SHOWROOM_INFO,
}: {
  categories?: LightingCategory[];
  showroom?: ShowroomInfo;
}) {
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [town, setTown] = React.useState(showroom.town);
  const [projectType, setProjectType] = React.useState(PROJECT_TYPES[0]);
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([
    "Chandeliers",
    "House & Ceiling LEDs",
  ]);
  const [message, setMessage] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const toggleCategory = (categoryName: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryName)
        ? prev.filter((item) => item !== categoryName)
        : [...prev, categoryName],
    );
  };

  const whatsappPreviewText = encodeURIComponent(
    `Hello ${showroom.brandName} (${showroom.town}),\nName: ${name || "Customer"}\nPhone: ${phone || "N/A"}\nLocation: ${town}\nProject: ${projectType}\nInterests: ${selectedCategories.join(", ") || "General Lighting"}\nNotes: ${message || "Would like to visit the showroom or request a lighting quote."}`,
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start justify-center gap-4 rounded-2xl border border-primary/40 bg-card p-8 shadow-sm">
        <div className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="size-6" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-primary">Inquiry Prepared</p>
          <h3 className="font-serif text-3xl font-semibold text-foreground">
            Thank you, {name || "valued guest"}.
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Your lighting summary for{" "}
            <span className="font-medium text-foreground">{projectType}</span> in{" "}
            <span className="font-medium text-foreground">{town}</span> is ready.
            You can forward this brief straight to our Dharga Town desk on
            WhatsApp or edit your details below.
          </p>
        </div>

        <div className="w-full rounded-xl border border-border bg-background/70 p-4 text-xs text-muted-foreground">
          <p>
            <strong className="text-foreground">Selected ranges:</strong>{" "}
            {selectedCategories.join(", ") || "General Consultation"}
          </p>
          {message && (
            <p className="mt-1">
              <strong className="text-foreground">Notes:</strong> {message}
            </p>
          )}
        </div>

        <div className="grid w-full grid-cols-1 gap-3 pt-1 sm:w-auto sm:grid-cols-2">
          <a
            href={`https://wa.me/${showroom.whatsappNumber}?text=${whatsappPreviewText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#188C43] px-5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#147638]"
          >
            <WhatsAppIcon className="size-4 shrink-0" />
            <span>Send via WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <div className="space-y-1">
        <p className="text-xs font-medium text-primary">
          Consultation &amp; Quote Request
        </p>
        <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground">
          Tell us about your space.
        </h2>
        <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
          Share your room count, ceiling height, or house plans
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="text-xs font-medium text-foreground"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Rifaz Ahamed"
            className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-phone"
            className="text-xs font-medium text-foreground"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+94 77 123 4567"
            className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-town"
            className="text-xs font-medium text-foreground"
          >
            Town / Area
          </label>
          <input
            id="contact-town"
            type="text"
            value={town}
            onChange={(e) => setTown(e.target.value)}
            placeholder="Dharga Town / Aluthgama / Beruwala"
            className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-project"
            className="text-xs font-medium text-foreground"
          >
            Project Type
          </label>
          <select
            id="contact-project"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none focus:border-primary"
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-xs font-medium text-foreground">
          Lighting Categories Needed
        </span>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = selectedCategories.includes(category.name);
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => toggleCategory(category.name)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-background text-muted-foreground hover:text-foreground",
                )}
              >
                {category.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-notes"
          className="text-xs font-medium text-foreground"
        >
          Lighting Notes or Fixture Requirements
        </label>
        <textarea
          id="contact-notes"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your rooms—for example: double-height living chandelier, 18 warm LED downlights, kitchen island bar, and 6 garden pathway bollards."
          className="w-full rounded-xl border border-input bg-background p-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow-xs transition-opacity hover:opacity-90"
        >
          <Send className="size-4 shrink-0" />
          <span>Request Consultation</span>
        </button>

        <a
          href={`https://wa.me/${showroom.whatsappNumber}?text=${whatsappPreviewText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#188C43] px-5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#147638]"
        >
          <WhatsAppIcon className="size-4 shrink-0" />
          <span>WhatsApp Inquiry</span>
        </a>
      </div>
    </form>
  );
}

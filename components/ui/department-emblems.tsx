"use client";

import * as React from "react";
import {
  Lamp,
  LampCeiling,
  LampFloor,
  LampWallDown,
  Lightbulb,
  Sun,
} from "lucide-react";
import { LogoCarousel, type Logo } from "@/components/ui/logo-carousel";

function createDepartmentEmblem(
  label: string,
  sublabel: string,
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement> & { strokeWidth?: number }>,
) {
  const Emblem: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 160 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Icon
        x={64}
        y={6}
        width={32}
        height={32}
        strokeWidth={1.6}
        className="text-primary"
      />
      <text
        x="80"
        y="58"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="var(--font-cormorant), Georgia, serif"
        fontWeight="600"
        fontSize="16"
        className="text-foreground"
      >
        {label}
      </text>
      <text
        x="80"
        y="74"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="var(--font-jakarta), system-ui, sans-serif"
        fontWeight="500"
        fontSize="9.5"
        className="text-muted-foreground"
      >
        {sublabel}
      </text>
    </svg>
  );
  Emblem.displayName = `${label.replace(/\s+/g, "")}Emblem`;
  return Emblem;
}

export const DEPARTMENT_CAROUSEL_LOGOS: Logo[] = [
  {
    id: 1,
    name: "Chandeliers",
    img: createDepartmentEmblem("Chandeliers", "Foyers & Stairwells", LampCeiling),
  },
  {
    id: 2,
    name: "House LEDs",
    img: createDepartmentEmblem("House LEDs", "Downlights & Coves", Lightbulb),
  },
  {
    id: 3,
    name: "Light Shades",
    img: createDepartmentEmblem("Light Shades", "Rattan, Glass & Brass", Lamp),
  },
  {
    id: 4,
    name: "Kitchen Lights",
    img: createDepartmentEmblem("Kitchen Lights", "Islands & Pantry Bars", LampWallDown),
  },
  {
    id: 5,
    name: "Mirror Lights",
    img: createDepartmentEmblem("Mirror Lights", "Vanity & Bath Halos", Sun),
  },
  {
    id: 6,
    name: "Garden Lights",
    img: createDepartmentEmblem("Garden Lights", "IP65 Bollards & Walls", LampFloor),
  },
];

export function DepartmentLogoCarousel() {
  return (
    <LogoCarousel
      columnCount={3}
      mobileColumnCount={2}
      logos={DEPARTMENT_CAROUSEL_LOGOS}
    />
  );
}
